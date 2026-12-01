/* Native-pixel map viewport. Coordinates locate the character's feet in map space. */
(() => {
  'use strict';

  const directions = new Map([
    ['ArrowLeft', [-1, 0]], ['KeyA', [-1, 0]], ['ArrowRight', [1, 0]], ['KeyD', [1, 0]],
    ['ArrowUp', [0, -1]], ['KeyW', [0, -1]], ['ArrowDown', [0, 1]], ['KeyS', [0, 1]],
  ]);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const widthOf = image => image.naturalWidth ?? image.width;
  const heightOf = image => image.naturalHeight ?? image.height;
  const speed = 144; // map pixels per second

  function normalizeFrames(collection) {
    const frames = {};
    for (const [key, strip] of Object.entries(collection || {})) {
      if (!strip?.image || !Number.isInteger(strip.width) || strip.width <= 0 ||
          !Number.isInteger(strip.height) || strip.height <= 0 ||
          !Number.isFinite(strip.anchorX) || !Number.isFinite(strip.anchorY) ||
          !Array.isArray(strip.durations) || !strip.durations.length ||
          !strip.durations.every(ms => Number.isFinite(ms) && ms > 0) ||
          widthOf(strip.image) < strip.width * strip.durations.length || heightOf(strip.image) < strip.height) continue;
      frames[key] = {...strip, period: strip.durations.reduce((sum, ms) => sum + ms, 0)};
    }
    return frames;
  }

  function chooseClip(frames, motion, back) {
    return (back && frames[motion + 'Back']) || frames[motion] || frames.stand;
  }

  function frameAt(strip, elapsed) {
    let phase = elapsed % strip.period, index = 0;
    while (index < strip.durations.length - 1 && phase >= strip.durations[index]) {
      phase -= strip.durations[index++];
    }
    return { index, delay: strip.durations.length > 1 ? strip.durations[index] - phase : Infinity };
  }

  function createFootShadow() {
    const stamp = document.createElement('canvas');
    stamp.width = 48;
    stamp.height = 14;
    const ctx = stamp.getContext('2d');
    ctx.scale(stamp.width / 2, stamp.height / 2);
    const shade = ctx.createRadialGradient(1, 1, 0, 1, 1, 1);
    shade.addColorStop(0, 'rgba(0, 0, 0, 0.42)');
    shade.addColorStop(0.55, 'rgba(0, 0, 0, 0.27)');
    shade.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 2, 2);
    return stamp;
  }

  class PhotoWalk {
    constructor(canvas, onPosition = () => {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.footShadow = createFootShadow();
      this.onPosition = onPosition;
      this.keys = new Set();
      this.frames = {};
      this.guests = [];
      this.pose = 'stand';
      this.x = this.y = this.left = this.top = 0;
      this.active = true;
      this.destroyed = false;
      this.events = new AbortController();
      const options = {signal: this.events.signal};
      this.tick = this.tick.bind(this);

      if (canvas.tabIndex < 0) canvas.tabIndex = 0;
      canvas.addEventListener('keydown', event => this.keyDown(event), options);
      canvas.addEventListener('keyup', event => {
        if (this.keys.delete(event.code)) {
          event.preventDefault();
          this.wake();
        }
      }, options);
      canvas.addEventListener('pointerdown', event => {
        if (!this.active || !this.scene || !event.isPrimary || event.button !== 0) return;
        canvas.focus({preventScroll: true});
        this.pointer = {id: event.pointerId, x: event.clientX, y: event.clientY};
      }, options);
      canvas.addEventListener('pointerup', event => {
        const press = this.pointer;
        this.pointer = null;
        if (!this.active || !this.scene || press?.id !== event.pointerId) return;
        if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 12) return;
        const box = canvas.getBoundingClientRect();
        if (!box.width || !box.height) return;
        this.keys.clear();
        this.target = this.boundPoint(
          this.left + (event.clientX - box.left) * canvas.width / box.width,
          this.top + (event.clientY - box.top) * canvas.height / box.height,
        );
        this.wake();
      }, options);
      canvas.addEventListener('pointercancel', () => { this.pointer = null; }, options);
      canvas.addEventListener('blur', () => this.release(), options);
      window.addEventListener('blur', () => this.release(), options);
      document.addEventListener('visibilitychange', () => this.release(), options);
      this.observer = new ResizeObserver(() => this.resize());
      this.observer.observe(canvas.parentElement);
    }

    setScene(image, point = {}) {
      if (this.destroyed) return;
      this.scene = image && widthOf(image) > 0 && heightOf(image) > 0 ? image : null;
      this.active = true;
      this.clearInput();
      this.lastPosition = null;
      this.clip = null;
      if (this.scene) {
        const start = this.boundPoint(
          Number.isFinite(point?.x) ? point.x : widthOf(image) / 2,
          Number.isFinite(point?.y) ? point.y : heightOf(image) / 2,
        );
        this.x = start.x;
        this.y = start.y;
        this.reportPosition();
      } else {
        this.guests = [];
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }
      this.resize();
    }

    setFrames(collection) {
      this.frames = normalizeFrames(collection);
      this.clip = null;
      this.wake();
    }

    setGuests(players = []) {
      if (this.destroyed) return;
      const previous = new Map(this.guests.map(guest => [guest.id, guest]));
      const now = performance.now();
      this.guests = players
        .filter(player => Number.isFinite(player.x) && Number.isFinite(player.y))
        .map(player => {
          const old = previous.get(player.id);
          const frames = old && old.source === player.frames ? old.frames : normalizeFrames(player.frames);
          const clip = chooseClip(frames, player.motion, player.facing === 'back');
          return {
            id: player.id, name: player.name, x: player.x, y: player.y, flipped: player.flipped,
            source: player.frames, frames, clip, frame: 0, seated: clip && clip === frames.sit,
            clipStarted: old && old.clip === clip ? old.clipStarted : now,
          };
        });
      this.wake();
    }

    getPlayerState() {
      return {
        x: Math.round(this.x),
        y: Math.round(this.y),
        motion: this.moving ? 'walk' : this.pose,
        facing: this.back ? 'back' : 'front',
        flipped: Boolean(this.flipped),
      };
    }

    setPose(pose) {
      if (!['stand', 'sit', 'attack'].includes(pose)) return;
      this.pose = pose;
      this.release();
    }

    boundPoint(x, y) {
      return {
        x: clamp(Math.round(x), 0, widthOf(this.scene) - 1),
        y: clamp(Math.round(y), 0, heightOf(this.scene) - 1),
      };
    }

    moveTo(x, y) {
      if (!this.scene || !Number.isFinite(x) || !Number.isFinite(y)) return;
      const point = this.boundPoint(x, y);
      this.x = point.x;
      this.y = point.y;
      this.reportPosition();
      this.release();
    }

    reportPosition() {
      const x = Math.round(this.x), y = Math.round(this.y);
      if (x === this.lastPosition?.x && y === this.lastPosition.y) return;
      this.lastPosition = {x, y};
      this.onPosition({x, y});
    }

    resize() {
      const wrapper = this.canvas.parentElement;
      const style = getComputedStyle(wrapper);
      const width = Math.floor(wrapper.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
      const height = Math.floor(wrapper.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom));
      this.visible = width > 0 && height > 0;
      if (this.scene && this.visible) {
        const w = Math.min(width, widthOf(this.scene)), h = Math.min(height, heightOf(this.scene));
        if (this.canvas.width !== w) this.canvas.width = w;
        if (this.canvas.height !== h) this.canvas.height = h;
        this.canvas.style.width = w + 'px';
        this.canvas.style.height = h + 'px';
      }
      this.wake();
    }

    keyDown(event) {
      if (!this.scene || !this.active || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Escape') {
        this.release();
        return;
      }
      if (!directions.has(event.code)) return;
      event.preventDefault();
      if (!this.keys.has(event.code)) {
        this.keys.add(event.code);
        this.target = null;
        this.wake();
      }
    }

    clearInput() {
      this.keys.clear();
      this.pointer = null;
      this.target = null;
      this.moving = false;
    }

    release() {
      this.clearInput();
      this.wake();
    }

    advance(seconds) {
      let dx = 0, dy = 0;
      if (this.target) {
        dx = this.target.x - this.x;
        dy = this.target.y - this.y;
      } else {
        for (const code of this.keys) {
          const [horizontal, vertical] = directions.get(code);
          dx += horizontal;
          dy += vertical;
        }
        dx = Math.sign(dx);
        dy = Math.sign(dy);
      }
      const distance = Math.hypot(dx, dy);
      const step = speed * seconds;
      const maxX = widthOf(this.scene) - 1, maxY = heightOf(this.scene) - 1;
      const xDirection = dx < 0 ? this.x > 0 : dx > 0 && this.x < maxX;
      const yDirection = dy < 0 ? this.y > 0 : dy > 0 && this.y < maxY;
      this.moving = xDirection || yDirection;
      if (this.moving) {
        if (xDirection) this.flipped = dx > 0;
        if (yDirection) this.back = dy < 0;
        if (this.target && distance <= step) {
          this.x = this.target.x;
          this.y = this.target.y;
          this.target = null;
          this.moving = false;
        } else {
          this.x = clamp(this.x + step * dx / distance, 0, maxX);
          this.y = clamp(this.y + step * dy / distance, 0, maxY);
        }
        this.reportPosition();
      } else {
        this.target = null;
      }
    }

    chooseFrame(now) {
      const pose = this.moving ? 'walk' : this.pose;
      const strip = chooseClip(this.frames, pose, this.back);
      if (strip !== this.clip) {
        this.clip = strip;
        this.clipStarted = now;
      }
      if (!strip) return;
      const frame = frameAt(strip, now - this.clipStarted);
      this.frame = frame.index;
      return frame.delay;
    }

    drawPlayer(ctx, player) {
      ctx.save();
      ctx.translate(Math.round(player.x) - this.left, Math.round(player.y) - this.top);
      const strip = player.clip;
      const shadowWidth = player.seated ? 48 : 40;
      const shadowHeight = player.seated ? 14 : 12;
      ctx.drawImage(this.footShadow, -shadowWidth / 2, -2 - shadowHeight / 2, shadowWidth, shadowHeight);
      if (strip && widthOf(strip.image) >= strip.width && heightOf(strip.image) >= strip.height) {
        const elapsed = Math.max(0, this.lastTick - player.clipStarted);
        strip.effects?.draw(ctx, elapsed, false);
        ctx.save();
        if (player.flipped) ctx.scale(-1, 1);
        ctx.drawImage(strip.image, player.frame * strip.width, 0, strip.width, strip.height,
          -strip.anchorX, -strip.anchorY, strip.width, strip.height);
        ctx.restore();
        strip.effects?.draw(ctx, elapsed, true);
      } else {
        // Show the participant while the locally rendered outfit is still loading.
        ctx.fillStyle = '#fff4cd';
        ctx.strokeStyle = '#312116';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -10, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    drawGuestName(ctx, guest) {
      if (!guest.name) return;
      ctx.save();
      const x = Math.round(guest.x) - this.left;
      const y = Math.round(guest.y) - this.top + 16;
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#312116';
      ctx.strokeText(guest.name, x, y);
      ctx.fillStyle = '#fff4cd';
      ctx.fillText(guest.name, x, y);
      ctx.restore();
    }

    draw(ctx, marker) {
      const {width, height} = this.canvas;
      this.left = clamp(Math.round(this.x - width / 2), 0, widthOf(this.scene) - width);
      this.top = clamp(Math.round(this.y - height / 2), 0, heightOf(this.scene) - height);
      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.scene, this.left, this.top, width, height, 0, 0, width, height);
      if (marker && this.target) {
        const x = this.target.x - this.left, y = this.target.y - this.top;
        ctx.beginPath();
        ctx.ellipse(x, y, 7, 4, 0, 0, Math.PI * 2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#312116';
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#fff4cd';
        ctx.stroke();
      }
      const players = [...this.guests];
      if (this.clip) players.push({
        x: this.x, y: this.y, clip: this.clip, frame: this.frame,
        flipped: this.flipped, seated: this.clip === this.frames.sit, clipStarted: this.clipStarted,
      });
      players.sort((a, b) => a.y - b.y);
      for (const player of players) this.drawPlayer(ctx, player);
      if (marker) {
        for (const guest of this.guests) this.drawGuestName(ctx, guest);
      }
    }

    cancelTick() {
      cancelAnimationFrame(this.raf);
      clearTimeout(this.timer);
    }

    wake() {
      this.cancelTick();
      this.lastTick = performance.now();
      this.tick(this.lastTick);
    }

    tick(now) {
      if (!this.active || !this.scene || !this.visible || document.hidden) return;
      this.advance(clamp((now - this.lastTick) / 1000, 0, 0.1));
      this.lastTick = now;
      let delay = this.chooseFrame(now) ?? Infinity;
      for (const guest of this.guests) {
        if (!guest.clip) continue;
        const frame = frameAt(guest.clip, now - guest.clipStarted);
        guest.frame = frame.index;
        delay = Math.min(delay, frame.delay);
      }
      this.draw(this.ctx, true);
      if (this.moving || this.clip?.effects || this.guests.some(guest => guest.clip?.effects)) {
        this.raf = requestAnimationFrame(this.tick);
      }
      else if (delay < Infinity) {
        this.timer = setTimeout(() => { this.raf = requestAnimationFrame(this.tick); }, Math.ceil(delay));
      }
    }

    capture() {
      if (!this.active || !this.scene || !this.visible || !this.clip || !this.frames.stand) return null;
      const photo = document.createElement('canvas');
      photo.width = this.canvas.width;
      photo.height = this.canvas.height;
      this.draw(photo.getContext('2d'), false);
      return photo;
    }

    stop() {
      this.active = false;
      this.clearInput();
      this.cancelTick();
    }

    start() {
      if (this.destroyed) return;
      this.active = true;
      this.resize();
    }

    destroy() {
      this.stop();
      this.destroyed = true;
      this.observer.disconnect();
      this.events.abort();
      this.frames = {};
      this.guests = [];
      this.scene = this.clip = null;
    }
  }

  window.PhotoWalk = PhotoWalk;
})();
