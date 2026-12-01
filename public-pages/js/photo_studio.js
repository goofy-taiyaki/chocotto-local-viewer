/* Native-size map photography using the current outfit and the local avatar renderer. */
(() => {
  'use strict';

  async function loadFrames(appearance, motion, facing, signal) {
    const query = new URLSearchParams(appearance);
    query.set('motion', motion);
    query.set('facing', facing);
    const response = await fetch('api/avatar-frames.png?' + query, {signal});
    if (!response.ok || !response.headers.get('Content-Type')?.startsWith('image/png')) {
      throw new Error('Character frames unavailable');
    }
    const frame = JSON.parse(response.headers.get('X-Avatar-Frames'));
    const image = new Image();
    const url = URL.createObjectURL(await response.blob());
    try {
      image.src = url;
      await image.decode();
      if (!(frame.width > 0 && frame.height > 0 && frame.durations.every(ms => ms > 0)) ||
          image.naturalWidth !== frame.width * frame.durations.length || image.naturalHeight !== frame.height) {
        throw new Error('Invalid frame dimensions');
      }
      return {...frame, image};
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function loadMap(map, signal) {
    const image = new Image();
    image.src = map.image;
    await image.decode();
    signal?.throwIfAborted();
    if (image.naturalWidth !== map.width || image.naturalHeight !== map.height) throw new Error('Map size mismatch');
    return image;
  }

  function bindMapMusic(audio, toggle, volume, status, getMusicFile, getMusicTitle) {
    let track = null;
    let enabled = true;
    let failure = '';
    let request = 0;
    let objectUrl = '';

    function render(note = '') {
      const on = Boolean(track && enabled && !failure);
      toggle.disabled = !track;
      toggle.setAttribute('aria-pressed', String(on));
      toggle.textContent = failure ? 'BGMを再生' : on ? 'BGM オン' : 'BGM オフ';
      const label = track && (getMusicTitle
        ? getMusicTitle(track.filename) || track.filename
        : track.filename.replace(/^rpg_ga_bgm/i, 'BGM ').replace(/\.[^.]+$/, ''));
      status.textContent = [label, failure || note].filter(Boolean).join(' · ');
    }

    async function play() {
      const version = ++request;
      const retryFile = Boolean(audio.error);
      failure = '';
      render();
      if (!audio.hasAttribute('src') || retryFile) {
        if (getMusicFile) {
          const file = getMusicFile(track.filename);
          releaseSource();
          if (!file) {
            failure = '音源が見つかりません。BGMフォルダを追加してください';
            render();
            return;
          }
          const type = /\.m4a$/i.test(file.name) ? 'audio/mp4' : 'audio/ogg';
          objectUrl = URL.createObjectURL(file.slice(0, file.size, type));
          audio.src = objectUrl;
        } else {
          audio.src = 'game/sound/music/' + encodeURIComponent(track.filename);
        }
      }
      try {
        await audio.play();
      } catch (error) {
        if (version !== request) return;
        failure = error.name === 'NotAllowedError' ? '「BGMを再生」を押して開始してください' : '音源を再生できません';
        render();
      }
    }

    function releaseSource() {
      if (audio.hasAttribute('src')) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      }
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = '';
    }

    function release() {
      ++request;
      failure = '';
      releaseSource();
      track = null;
    }

    audio.volume = Number(volume.value);
    volume.addEventListener('input', () => { audio.volume = Number(volume.value); });
    audio.addEventListener('error', () => {
      if (!track || !enabled || !audio.error) return;
      failure = '音源を再生できません';
      render();
    });
    toggle.addEventListener('click', () => {
      if (!track) return;
      if (!enabled || failure) {
        enabled = true;
        play();
      } else {
        enabled = false;
        ++request;
        audio.pause();
        render();
      }
    });

    return {
      select(map, filename) {
        const catalog = window.ChocPhotoMapBgm;
        const next = filename ? {filename} : map && catalog?.get(map.id);
        if (next && next.filename === track?.filename) {
          if (enabled && failure) play();
          return;
        }
        release();
        track = next;
        if (track && enabled) play();
        else if (map && !catalog) render('BGM台帳を読み込めません');
        else if (map && !track) render(catalog.isSilent(map.id) ? 'BGMなし' : 'BGM未確認');
        else render();
      },
      stop() { release(); render(); },
    };
  }

  function bind(outfit, options = {}) {
    const byId = id => document.getElementById(id);
    const dialog = byId('photoStudio');
    const canvas = byId('photoCanvas');
    const save = byId('photoSave');
    const pose = byId('photoPose');
    const jump = byId('photoJump');
    const xInput = byId('photoX');
    const yInput = byId('photoY');
    const overview = byId('photoOverviewMap');
    const stageStatus = byId('photoStageStatus');
    const message = byId('photoMessage');
    const { readMap = loadMap, readFrames = loadFrames, getMusicFiles, getMusicTitle,
      onSourceChange, previewOnly = false, bindRoom } = options;
    const trackSelect = getMusicFiles && byId('photoMusicTrack');
    const musicFolder = getMusicFiles && byId('photoMusicFolder');
    const filesByName = new Map();
    const getMusicFile = getMusicFiles && (name => filesByName.get(name.toLowerCase()));
    const music = bindMapMusic(byId('photoBgmAudio'), byId('photoBgmToggle'), byId('photoBgmVolume'),
      byId('photoBgmStatus'), getMusicFile, getMusicTitle);
    if (trackSelect) {
      byId('photoMusicOptions').hidden = false;
      trackSelect.addEventListener('change', () => music.select(session?.map, trackSelect.value));
      musicFolder.addEventListener('change', () => {
        const files = Array.from(musicFolder.files);
        musicFolder.value = '';
        if (!files.length) return;
        listMusic(files);
        music.stop();
        music.select(session?.map, trackSelect.value);
      });
    }

    function listMusic(files = []) {
      const selected = trackSelect.value;
      for (const file of files) {
        if (/\.(ogg|m4a)$/i.test(file.name)) filesByName.set(file.name.toLowerCase(), file);
      }
      const ordered = [...filesByName.values()].sort((a, b) =>
        a.name.localeCompare(b.name, 'ja', {numeric: true}));
      trackSelect.replaceChildren(new Option('マップ連動', ''), ...ordered.map(file =>
        new Option(getMusicTitle?.(file.name) || file.name, file.name.toLowerCase())));
      trackSelect.value = filesByName.has(selected) ? selected : '';
    }
    const preview = previewOnly ? document.createElement('div') : null;
    const previewBody = preview && document.createElement('div');
    if (preview) {
      preview.id = 'photoCapturePreview';
      preview.hidden = true;
      const actions = document.createElement('div');
      actions.className = 'photo-preview-actions';
      const saveHint = document.createElement('span');
      saveHint.id = 'photoPreviewSaveHint';
      saveHint.textContent = '右クリックで保存';
      const closePreview = document.createElement('button');
      closePreview.type = 'button';
      closePreview.textContent = '閉じる';
      closePreview.setAttribute('aria-label', '撮影プレビューを閉じる');
      closePreview.addEventListener('click', () => {
        clearPreview();
        message.textContent = '';
        save.focus();
      });
      actions.append(saveHint, closePreview);
      preview.append(actions, previewBody);
      message.before(preview);
      save.textContent = '撮影してプレビュー';
      save.setAttribute('aria-controls', preview.id);
      save.setAttribute('aria-expanded', 'false');
    }
    let session;

    function resetCanvas(image) {
      if (image instanceof HTMLCanvasElement) image.width = image.height = 0;
    }

    function clearPreview() {
      if (!preview) return;
      resetCanvas(previewBody.firstElementChild);
      previewBody.replaceChildren();
      preview.hidden = true;
      save.setAttribute('aria-expanded', 'false');
    }

    function resetMap(current) {
      current?.mapController?.abort();
      resetCanvas(current?.mapImage);
      if (current) current.mapImage = null;
      resetCanvas(overview);
      overview.removeAttribute('src');
      overview.parentElement.hidden = true;
    }

    function showOverview(image) {
      if (overview instanceof HTMLCanvasElement) {
        const scale = Math.min(1, 330 / image.width, 160 / image.height);
        overview.width = Math.max(1, Math.round(image.width * scale));
        overview.height = Math.max(1, Math.round(image.height * scale));
        overview.getContext('2d').drawImage(image, 0, 0, overview.width, overview.height);
      } else {
        overview.src = image.src;
      }
      overview.parentElement.hidden = false;
    }

    function showPosition(point) {
      if (!session?.map) return;
      session.position = point;
      byId('photoPosition').textContent = '(' + point.x + ', ' + point.y + ')';
      if (!jump.contains(document.activeElement)) {
        xInput.value = point.x;
        yInput.value = point.y;
      }
      const style = overview.parentElement.style;
      style.setProperty('--photo-x', (100 * point.x / session.map.width) + '%');
      style.setProperty('--photo-y', (100 * point.y / session.map.height) + '%');
    }

    function updateControls() {
      if (!session) return;
      const ready = session.mapReady && session.outfitReady;
      save.disabled = !ready || session.saving;
      pose.disabled = !ready;
      byId('photoMove').disabled = !session.mapReady;
      stageStatus.textContent = [session.mapError, session.outfitError].filter(Boolean).join(' ') ||
        (!session.mapReady ? (session.map ? 'マップを読み込み中…' : '撮影マップを選んでください。') :
          !session.outfitReady ? 'コーデを読み込み中…' : '');
      room?.onStateChange();
    }

    async function changeMap(map) {
      const current = session;
      if (!current) return;
      current.map = map;
      current.position = null;
      const revision = ++current.revision;
      current.mapError = '';
      current.mapReady = false;
      current.walk.setScene(null);
      resetMap(current);
      current.mapController = new AbortController();
      music.select(map, trackSelect?.value);
      clearPreview();
      byId('photoPosition').textContent = '';
      xInput.value = yInput.value = '';
      message.textContent = '';
      updateControls();
      if (!map) return;
      try {
        const image = await readMap(map, current.mapController.signal);
        if (session !== current || current.revision !== revision) {
          resetCanvas(image);
          return;
        }
        current.mapImage = image;
        map.width = image.naturalWidth ?? image.width;
        map.height = image.naturalHeight ?? image.height;
        xInput.max = map.width - 1;
        yInput.max = map.height - 1;
        const point = window.CharacterBackdrops.getFocalPoint(map, image);
        current.walk.setScene(image, point);
        current.mapReady = true;
        showOverview(image);
      } catch (error) {
        if (session !== current || current.revision !== revision) return;
        current.mapError = previewOnly ? error.message : 'このマップの原寸画像を読み込めません。別のマップを選んでください。';
        if (!getMusicFiles) music.stop();
      }
      updateControls();
    }

    const picker = window.CharacterBackdrops.bindPhotoPicker(byId('photoMap'),
      byId('photoSearch'), byId('photoSearchNotice'), changeMap);
    const room = bindRoom?.({
      dialog,
      openStudio: open,
      readFrames,
      selectMap: id => picker.selectMap(id),
      setMapLocked: locked => picker.setMapLocked(locked),
      setGuests: guests => session?.walk.setGuests(guests),
      getState() {
        if (!session) return null;
        const appearance = Object.fromEntries(outfit());
        delete appearance.motion;
        return {
          mapId: session.map?.id,
          ready: session.mapReady && session.outfitReady,
          appearance,
          position: session.mapReady ? session.walk.getPlayerState() : null,
        };
      },
    });

    async function open() {
      if (dialog.open) return;
      dialog.showModal();
      byId('photoLocation').open = false;
      pose.value = 'stand';
      message.textContent = '';
      if (trackSelect) listMusic(getMusicFiles());
      const current = {
        walk: new window.PhotoWalk(canvas, showPosition), controller: new AbortController(),
        mapReady: false, outfitReady: false, saving: false, revision: 0, frames: [],
      };
      session = current;
      room?.onStateChange();
      picker.open(byId('avatarBackdrop').value);
      canvas.focus({preventScroll: true});
      try {
        const appearance = outfit();
        const poses = [['stand', 'front'], ['walk', 'front'], ['sit', 'front'], ['attack', 'front'],
          ['stand', 'back'], ['walk', 'back'], ['attack', 'back']];
        const entries = await Promise.all(poses.map(async ([motion, facing]) => {
          const name = facing === 'back' ? motion + 'Back' : motion;
          const frame = await readFrames(appearance, motion, facing, current.controller.signal);
          if (current.controller.signal.aborted || session !== current) {
            resetCanvas(frame.image);
            current.controller.signal.throwIfAborted();
            throw new Error('Photo studio was closed');
          }
          current.frames.push(frame);
          return [name, frame];
        }));
        if (session !== current) return;
        current.walk.setFrames(Object.fromEntries(entries));
        current.outfitReady = true;
      } catch (error) {
        if (session !== current) return;
        current.controller.abort();
        current.frames.forEach(frame => resetCanvas(frame.image));
        current.frames = [];
        current.outfitError = previewOnly ? error.message :
          'コーデを読み込めません。ゲーム原本とPillowを用意し、「起動.bat」から開いてください。';
      }
      updateControls();
    }

    function stop() {
      room?.close();
      music.stop();
      if (trackSelect) {
        filesByName.clear();
        musicFolder.value = '';
        listMusic();
      }
      picker.close();
      session?.controller.abort();
      session?.walk.destroy();
      resetMap(session);
      session?.frames.forEach(frame => resetCanvas(frame.image));
      if (previewOnly) resetCanvas(canvas);
      session = null;
      clearPreview();
    }

    document.querySelectorAll('[data-photo-open]').forEach(button => button.addEventListener('click', open));
    byId('photoClose').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', stop);
    onSourceChange?.(() => {
      stop();
      if (dialog.open) dialog.close();
    });
    if (previewOnly) window.addEventListener('pagehide', stop);
    pose.addEventListener('change', () => {
      session.walk.setPose(pose.value);
      canvas.focus({preventScroll: true});
    });
    jump.addEventListener('submit', event => {
      event.preventDefault();
      if (!session?.mapReady) return;
      session.walk.moveTo(xInput.valueAsNumber, yInput.valueAsNumber);
      canvas.focus({preventScroll: true});
      showPosition(session.position);
    });
    overview.addEventListener('click', event => {
      if (!session?.mapReady) return;
      const box = overview.getBoundingClientRect();
      session.walk.moveTo(Math.floor((event.clientX - box.left) * session.map.width / box.width),
        Math.floor((event.clientY - box.top) * session.map.height / box.height));
      canvas.focus({preventScroll: true});
    });

    // Keep the walking frame when the photographer presses the shutter.
    save.addEventListener('pointerdown', event => {
      if (event.button === 0 && document.activeElement === canvas) event.preventDefault();
    });
    save.addEventListener('click', async () => {
      const current = session;
      if (!current?.mapReady || !current.outfitReady || current.saving) return;
      const shot = current.walk.capture();
      if (!shot) return;
      const {map, position, revision} = current;
      if (preview) {
        clearPreview();
        shot.setAttribute('role', 'img');
        shot.setAttribute('aria-label', map.name + 'の撮影プレビュー');
        shot.setAttribute('aria-describedby', 'photoPreviewSaveHint');
        shot.style.display = 'block';
        shot.style.maxWidth = '100%';
        shot.style.height = 'auto';
        shot.style.margin = '0 auto';
        previewBody.replaceChildren(shot);
        preview.hidden = false;
        save.setAttribute('aria-expanded', 'true');
        message.textContent = map.name + 'の撮影プレビュー（' + shot.width + ' × ' + shot.height + ' px）';
        return;
      }
      current.saving = true;
      updateControls();
      try {
        const blob = await new Promise(resolve => shot.toBlob(resolve, 'image/png'));
        if (session !== current || current.revision !== revision) return;
        if (!blob) throw new Error('PNG export failed');
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.download = map.id + '_' + position.x + '-' + position.y + '.png';
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
        message.textContent = map.name + 'の記念写真（' + shot.width + ' × ' + shot.height + ' px）を撮影しました。';
      } catch {
        if (session === current) message.textContent = 'PNGを保存できません。ローカルサーバーから撮影画面を開いてください。';
      } finally {
        current.saving = false;
        if (session === current) updateControls();
      }
    });
  }

  window.PhotoStudio = Object.freeze({bind});
})();
