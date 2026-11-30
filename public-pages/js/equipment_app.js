/**
 * チョコットランド 装備情報＆装備シミュレーター アプリケーション
 * Item ── Pop-up ── Character 3画面連動（未検証の計算式を含む）
 * ゲームマスター原本データ (JobList.XML, ReinforceItem.XML, ItemList.XML) 連動
 */

(function () {
  'use strict';

  // Slot mappings: key in state.currentEquip -> slot DOM element & item type
  const SLOTS = {
    weapon:  { type: 1, name: 'Arms (武器)',  emptyIcon: 'Equip_Arms.png',   tag: 'Arms',   reinforceType: 101 },
    head:    { type: 3, name: 'Head (頭)',   emptyIcon: 'Equip_Head.png',   tag: 'Head',   reinforceType: 102 },
    back:    { type: 4, name: 'Back (背中)', emptyIcon: 'Equip_Back.png',   tag: 'Back',   reinforceType: 102 },
    neck:    { type: 8, name: 'Neck (首)',   emptyIcon: 'Equip_Neck.png',   tag: 'Neck',   reinforceType: 102 },
    arms:    { type: 6, name: 'Hand (手)',   emptyIcon: 'Equip_Hand.png',   tag: 'Hand',   reinforceType: 102 },
    shield:  { type: 2, name: 'Shield (盾)', emptyIcon: 'Equip_Shield.png', tag: 'Shield', reinforceType: 102 },
    clothes: { type: 9, name: 'Clothes (服)',emptyIcon: 'Equip_Clothes.png',tag: 'Clothes',reinforceType: 102 },
    boots:   { type: 5, name: 'Boots (靴)',  emptyIcon: 'Equip_Boots.png',  tag: 'Boots',  reinforceType: 102 },
  };

  // ItemList sprite identifiers without a corresponding image_avatar.pak entry, 2026-11-22 JST.
  const UNAVAILABLE_COORD_SPRITES = new Set([
    'pc_m223', 'pc_m271', 'pc_w223', 'pc_w271', 'arms_425', 'back_261',
    'back_262', 'cap_523', 'cap_524', 'shield_319', 'transform_070',
  ]);
  const COORD_STORAGE = 'choc_appearance_coord_v1';
  const coord = {equips: {}, applied: false};
  let pickerBeforeCoord = null;

  function isCoordItem(item) {
    const sprite = item?.sprite?.toLowerCase();
    return Boolean(sprite && /^(?:arms|back|cap|pc|shield|transform)_/.test(sprite) && !UNAVAILABLE_COORD_SPRITES.has(sprite));
  }

  function getAvatarEquipment() {
    const preview = state.activeCharTab === 'coord';
    const applyToStatus = coord.applied && state.activeCharTab === 'status' && !window.ChocDopingUI?.active();
    return preview || applyToStatus ? {...state.currentEquip, ...coord.equips} : state.currentEquip;
  }

  function avatarParams(equipment, motion) {
    const gender = state.charGender === '♀' ? 'W' : 'M';
    const params = new URLSearchParams({motion, gender, hair: state.charHair || '001', face: state.charFace || '001'});
    for (const slot of ['weapon', 'clothes', 'back', 'head', 'shield', 'neck']) {
      const sprite = equipment[slot]?.sprite;
      if (sprite) params.set(slot, sprite);
    }
    return params;
  }

  function restoreCoord() {
    try {
      const saved = JSON.parse(localStorage.getItem(COORD_STORAGE));
      coord.applied = saved?.applied === true;
      for (const [slot, id] of Object.entries(saved?.equips || {})) {
        const item = state.itemMap.get(id);
        if (isCoordItem(item) && item.slot === slot) coord.equips[slot] = item;
      }
    } catch (_) { /* An unavailable store or an old draft leaves the default outfit. */ }
  }

  function saveCoord() {
    const equips = Object.fromEntries(Object.entries(coord.equips).map(([slot, item]) => [slot, item.id]));
    try {
      localStorage.setItem(COORD_STORAGE, JSON.stringify({equips, applied: coord.applied}));
    } catch (_) {
      document.getElementById('coordSaveNotice').textContent = 'このブラウザではコーデを保存できません。';
    }
  }

  // 公式特殊コア定義 (代表的なコア＆ステータス補正)
  const SPECIAL_CORES = [
    { id: '', name: 'なし (未付与)', stats: {} },
    { id: '0298 VI', name: '0298 VI (LUK+18 / 背中定番)', stats: { luk: 18 } },
    { id: '0470 VI', name: '0470 VI (POW+18 / 手・腕定番)', stats: { pow: 18 } },
    { id: '0142 I',  name: '0142 I (HP+1000 / 首定番)', stats: { hp: 1000 } },
    { id: '0343 IV', name: '0343 IV (ATK+40 / 武器定番)', stats: { atk: 40 } },
    { id: '0155 V',  name: '0155 V (POW+15)', stats: { pow: 15 } },
    { id: '0072 V',  name: '0072 V (SPD+15)', stats: { spd: 15 } },
    { id: '0378 VI', name: '0378 VI (SPD+18 / 靴定番)', stats: { spd: 18 } },
    { id: '0340 V',  name: '0340 V (DEF+30)', stats: { def: 30 } },
    { id: '0256 IV', name: '0256 IV (MAT+30)', stats: { mat: 30 } },
  ];

  // チョコットランド公式 職業別初期ステータス辞書 (Lv1素値)
  const OFFICIAL_JOB_INITIAL_STATS = {
    // 0次職
    1:   { pow: 1, int: 1, spd: 1, vit: 1, luk: 1 }, // 冒険者
    // 1次職
    101: { pow: 3, int: 1, spd: 1, vit: 2, luk: 1 }, // ファイター
    102: { pow: 1, int: 3, spd: 2, vit: 1, luk: 1 }, // メイジ
    103: { pow: 1, int: 3, spd: 1, vit: 2, luk: 1 }, // プリースト
    104: { pow: 1, int: 1, spd: 3, vit: 1, luk: 2 }, // シーフ
    105: { pow: 1, int: 2, spd: 3, vit: 1, luk: 1 }, // ペットライザー
    // 2次職
    201: { pow: 4, int: 1, spd: 2, vit: 2, luk: 1 }, // サムライ
    202: { pow: 2, int: 1, spd: 4, vit: 2, luk: 1 }, // ニンジャ
    203: { pow: 2, int: 2, spd: 1, vit: 4, luk: 1 }, // ホーリーナイト
    204: { pow: 1, int: 4, spd: 2, vit: 1, luk: 2 }, // ソーサラー
    205: { pow: 2, int: 2, spd: 4, vit: 1, luk: 1 }, // レンジャー
    // 3次職
    301: { pow: 6, int: 1, spd: 2, vit: 2, luk: 1 }, // ソードカイザー
    302: { pow: 1, int: 6, spd: 2, vit: 1, luk: 2 }, // グランマギアー
    303: { pow: 2, int: 1, spd: 6, vit: 2, luk: 1 }, // アベンジスタ
    304: { pow: 2, int: 2, spd: 1, vit: 6, luk: 1 }, // シルドセイバー
    305: { pow: 2, int: 2, spd: 5, vit: 2, luk: 1 }, // デュアルスター
    // 4次職
    401: { pow: 8, int: 1, spd: 2, vit: 2, luk: 1 }, // アラミカグラ
    402: { pow: 1, int: 6, spd: 2, vit: 1, luk: 2 }, // アルヴライド
    403: { pow: 2, int: 1, spd: 6, vit: 2, luk: 1 }, // ノクスティア
    404: { pow: 2, int: 2, spd: 1, vit: 6, luk: 1 }, // ニルバディオ
    405: { pow: 2, int: 2, spd: 5, vit: 2, luk: 1 }, // オルタリエ
  };

  // 1ステータスあたりの振り分け上限追加値 (公式仕様: 初期値 + 149)
  const STAT_ADD_LIMIT = 149;

  // レベルに応じた総振り分けポイント計算 (Lv1: 0pt, Lv2〜80: +3pt/Lv, Lv81〜99: +1pt/Lv)
  function getTotalFuriwakePoints(level) {
    const lv = Math.max(1, Math.min(99, Number(level) || 1));
    if (lv <= 1) return 0;
    if (lv <= 80) return (lv - 1) * 3;
    return 79 * 3 + (lv - 80) * 1; // 237 + (lv - 80) -> Lv99で256
  }

  // 職業IDまたは職業名から初期ステータスを取得
  function getJobInitialStats(jobId, jobName) {
    const original = window.CHOC_BOOST_OPTIMIZER_CONSTRAINTS?.jobInitialStats?.[jobId];
    if (original) return {pow: original.pow, int: original.int, spd: original.spd, vit: original.vit, luk: original.luk};
    if (jobId && OFFICIAL_JOB_INITIAL_STATS[jobId]) {
      return OFFICIAL_JOB_INITIAL_STATS[jobId];
    }
    const nameMap = {
      '冒険者': 1, 'ファイター': 101, 'メイジ': 102, 'プリースト': 103, 'シーフ': 104, 'ペットライザー': 105, 'ﾍﾟｯﾄﾗｲｻﾞｰ': 105,
      'サムライ': 201, 'ニンジャ': 202, 'ホーリーナイト': 203, 'ﾎｰﾘｰﾅｲﾄ': 203, 'ソーサラー': 204, 'レンジャー': 205,
      'ソードカイザー': 301, 'ｿｰﾄﾞｶｲｻﾞｰ': 301, 'グランマギアー': 302, 'ｸﾞﾗﾝﾏｷﾞｱｰ': 302, 'アベンジスタ': 303, 'シルドセイバー': 304, 'ｼﾙﾄﾞｾｲﾊﾞｰ': 304, 'デュアルスター': 305, 'ﾃﾞｭｱﾙｽﾀｰ': 305,
      'アラミカグラ': 401, 'アルヴライド': 402, 'ノクスティア': 403, 'ニルバディオ': 404, 'オルタリエ': 405
    };
    const mapped = nameMap[jobName];
    if (mapped && OFFICIAL_JOB_INITIAL_STATS[mapped]) {
      return OFFICIAL_JOB_INITIAL_STATS[mapped];
    }
    return { pow: 1, int: 1, spd: 1, vit: 1, luk: 1 };
  }

  // State
  const state = {
    allEquipment: [],
    itemMap: new Map(),
    mannequinSets: [null, null, null, null, null], // マネキンマイセット (最大5枠)
    currentEquip: {
      weapon: null,
      head: null,
      back: null,
      neck: null,
      arms: null,
      shield: null,
      clothes: null,
      boots: null,
    },
    // 錬成レベル (0〜20) - 未装備時は初期0
    reinforce: {
      weapon: 0,
      head: 0,
      back: 0,
      neck: 0,
      arms: 0,
      clothes: 0,
      shield: 0,
      boots: 0,
    },
    // 特殊コア (スロットごと)
    specialCore: {
      weapon: '',
      head: '',
      back: '',
      neck: '',
      arms: '',
      clothes: '',
      shield: '',
      boots: '',
    },
    // キャラクター基本ステータス (初期値＋ふりわけポイント: オルタリエLv99 総256pt 配分)
    charStats: {
      pow: 2,
      int: 2,
      spd: 154, // 初期値5 + 149 (上限極振り)
      vit: 2,
      luk: 108, // 初期値1 + 107
    },
    charLevel: 99,
    slate: { boardId: null, gems: {} },
    boostPlan: [],
    boostSettings: {mode: 'equipment', manual: null},
    charGender: '♂',
    charHair: '001',
    charFace: '001',
    job: {
      id: 405,
      name: 'オルタリエ',
      rank: 4,
    },
    currentAvatar: {
      name: '冒険者 (着せ替えアバター)',
      src: 'assets/images/ui/chocotto_avatar_hero_stand.gif',
    },
    // Item window state
    activePart: 0, // 0 = all, 1=weapon, 2=shield, 3=head, 4=back, 5=boots, 6=arms, 8=neck, 9=clothes
    searchQuery: '',
    sortBy: 'atk',
    sortDesc: true,
    currentPage: 1,
    pageSize: 20, // 5 columns x 4 rows = 20 slots per inventory page
    filteredItems: [],
    selectedItem: null, // item displayed in Pop-up window
    // サブ装備 (4次職専用: スキルLv10固定 50%固定反映)
    subEquip: {
      weapon: null,
      head: null,
      back: null,
      neck: null,
      arms: null,
      shield: null,
      clothes: null,
      boots: null,
    },
    subReinforce: {},
    // Characterウィンドウの現在のアクティブタブ ('status' | 'sub' | 'coord' | 'slate')
    activeCharTab: 'status',
    // アバターPure (全22部位) 実在ステータス設定 (部位名 -> 選択ID)
    avatarEquip: {},
  };

  // 4次職判定ヘルパー (アラミカグラ, アルヴライド, ノクスティア, ニルバディオ, オルタリエ)
  function is4thJob(simState = state) {
    return simState.job && (simState.job.rank === 4 || [401, 402, 403, 404, 405].includes(simState.job.id));
  }

  // Available Avatar Sprites
  const AVATAR_OPTIONS = [
    { id: 'olta', name: 'オルタリエ ♂ (待機GIF)', src: 'assets/images/ui/chocotto_avatar_hero_stand.gif', desc: '公式立ち（呼吸）モーション' },
    { id: 'ares', name: '近衛騎士団長 アレス', src: 'assets/images/bosses/game_extracted/ares_game_sprite.gif', desc: '王宮近衛騎士団 団長' },
    { id: 'sole', name: 'アベンジマスター ソール', src: 'assets/images/bosses/game_extracted/sole_official_game_sprite.gif', desc: 'アベンジスタ師範' },
    { id: 'belfa', name: '魔界の少女 ベルファ', src: 'assets/images/bosses/game_extracted/belfa_game_sprite.gif', desc: '黒猫耳の悪魔' },
    { id: 'bibiri', name: 'ビビリ帝国 ビビリキング', src: 'assets/images/bosses/game_extracted/bibiri_king_official_game_sprite.gif', desc: '王冠を戴くビビリ王' },
    { id: 'caesar', name: '冥王 シーザー', src: 'assets/images/bosses/game_extracted/caesar_official_game_sprite.gif', desc: '王宮筆頭騎士' },
    { id: 'zereid', name: '狂戦士 ゼレイド', src: 'assets/images/bosses/game_extracted/zereid_official_game_sprite.gif', desc: '吹雪の氷晶二刀流騎士' },
    { id: 'apophis', name: '太陽神 アポフィス', src: 'assets/images/bosses/game_extracted/apophis_game_sprite.gif', desc: '黄金の翼を持つ太陽神' },
  ];

  // Full-width Kana / Half-width Kana / Hiragana normalization
  function normalizeText(str) {
    if (!str) return '';
    return str
      .replace(/[\u30a1-\u30f6]/g, m => String.fromCharCode(m.charCodeAt(0) - 0x60)) // katakana to hiragana
      .replace(/[Ａ-Ｚａ-ｚ０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xfee0)) // full-width to half-width
      .toLowerCase();
  }

  // Get reinforce stat increase from master database
  function getReinforceValue(typeId, level) {
    if (!level || level <= 0) return 0;
    const master = window.CHOC_JOB_REINFORCE_DATA;
    if (master && master.reinforce && master.reinforce[String(typeId)]) {
      const lvMap = master.reinforce[String(typeId)].levels;
      if (lvMap && lvMap[String(level)] !== undefined) {
        return lvMap[String(level)];
      }
    }
    if (typeId === 101) {
      if (level <= 10) return [0, 3, 7, 12, 18, 25, 33, 42, 52, 63, 75][level] || 0;
      return 75 + (level - 10) * 14;
    } else {
      if (level <= 10) return [0, 1, 3, 6, 10, 15, 21, 28, 36, 45, 55][level] || 0;
      return 55 + (level - 10) * 11.5;
    }
  }

  // =========================================================================
  // CHOCOTTO REAL-TIME DYNAMIC AVATAR DRESS-UP RENDERER
  // ローカル原本のモーションGIF。静的配信では既存の待機用Canvasを使用。
  // =========================================================================
  class AvatarRenderer {
    constructor() {
      this.canvas = document.getElementById('avatarCanvas');
      this.heroImg = document.getElementById('avatarHeroImg');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.cw = 144;
      this.ch = 120;
      // 公式Stand_F待機呼吸＆瞬きシーケンス (0, 1, 2, 0, 1, 2, 0, 1, 3: 200ms周期)
      this.seq = [0, 1, 2, 0, 1, 2, 0, 1, 3];
      this.frameIdx = 0;
      this.imgCache = new Map();
      this.timer = null;
      this.motion = 'stand';
      this.requestUrl = null;
      this.objectUrl = null;
      this.pending = null;
      this.staticOnly = location.protocol === 'file:';
      this.notice = document.getElementById('avatarMotionNotice');

      // 初期状態ではGIFを表示し、Canvas描画が成功したらCanvasに切り替え
      this.canvas.style.display = 'none';
      if (this.heroImg) this.heroImg.style.display = 'block';

      this.update();
    }

    getImage(src) {
      if (!src) return null;
      if (this.imgCache.has(src)) {
        const cached = this.imgCache.get(src);
        return cached.loaded ? cached.img : null;
      }
      const img = new Image();
      const rec = { img, loaded: false };
      img.onload = () => {
        rec.loaded = true;
        this.renderCurrentFrame();
      };
      img.onerror = () => {
        rec.loaded = false;
      };
      img.src = src;
      if (this.imgCache.size >= 64) this.imgCache.delete(this.imgCache.keys().next().value);
      this.imgCache.set(src, rec);
      return null;
    }

    setMotion(motion) {
      if (!['stand', 'walk', 'sit', 'attack'].includes(motion)) return;
      this.motion = motion;
      this.update();
    }

    update() {
      const tab = document.getElementById('characterWindow')?.dataset.activeTab || state.activeCharTab;
      const motion = tab === 'status' ? this.motion : 'stand';
      const gender = state.charGender === '♀' ? 'W' : 'M';
      const equipment = getAvatarEquipment();
      const params = avatarParams(equipment, motion);
      const previewTab = tab === 'status' || tab === 'coord';
      const url = previewTab ? 'api/avatar-preview.gif?' + params : '';
      const switchedTab = this.displayTab !== tab;
      this.displayTab = tab;
      if (url === this.requestUrl) {
        if (this.objectUrl && this.heroImg.src !== this.objectUrl) this.heroImg.src = this.objectUrl;
        else if (this.timer) this.renderCurrentFrame();
        return;
      }
      this.pending?.abort();
      this.requestUrl = url;
      if (this.notice) this.notice.textContent = '';
      delete this.heroImg.dataset.motion;
      delete this.heroImg.dataset.previewUrl;
      if (url && !this.staticOnly) {
        if (switchedTab && this.objectUrl) this.heroImg.style.display = 'none';
        this.loadMotion(url, motion, gender);
      } else {
        this.useStandFallback(gender);
        if (previewTab) this.reportFallback(motion, equipment);
      }
    }

    async loadMotion(url, motion, gender) {
      this.pending = new AbortController();
      const signal = this.pending.signal;
      let nextObjectUrl;
      try {
        const response = await fetch(url, {signal});
        if (response.status === 404) this.staticOnly = true;
        if (!response.ok || !response.headers.get('content-type')?.startsWith('image/gif')) {
          throw new Error('Avatar GIF unavailable');
        }
        nextObjectUrl = URL.createObjectURL(await response.blob());
        const decoded = new Image();
        decoded.src = nextObjectUrl;
        await decoded.decode();
        if (signal.aborted) return;
        clearInterval(this.timer);
        this.timer = null;
        if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
        this.objectUrl = nextObjectUrl;
        this.heroImg.src = this.objectUrl;
        this.heroImg.alt = {stand: '立ち姿', walk: '歩く姿', sit: '座る姿', attack: '攻撃する姿'}[motion];
        this.heroImg.dataset.motion = motion;
        this.heroImg.dataset.previewUrl = url;
        this.heroImg.style.display = 'block';
        this.canvas.style.display = 'none';
      } catch {
        if (!signal.aborted) {
          this.useStandFallback(gender);
          this.reportFallback(motion, getAvatarEquipment());
        }
      } finally {
        if (nextObjectUrl && nextObjectUrl !== this.objectUrl) URL.revokeObjectURL(nextObjectUrl);
      }
    }

    reportFallback(motion, equipment) {
      const transform = [equipment.neck, equipment.weapon].some(item => item?.sprite?.startsWith('transform_'));
      if (this.notice && (motion !== 'stand' || transform)) {
        this.notice.textContent = '立ち姿を表示しています。全モーションと変身の表示にはゲーム原本と「起動.bat」のサーバーが必要です。';
      }
    }

    useStandFallback(gender) {
      this.heroImg.src = gender === 'W'
        ? 'assets/images/ui/chocotto_avatar_hero_stand_female.gif'
        : 'assets/images/ui/chocotto_avatar_hero_stand.gif';
      this.heroImg.alt = 'キャラクターの立ち姿';
      if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
      this.start();
    }

    start() {
      // 公式Stand_F待機呼吸＆瞬きアニメーションループ（200ms周期）
      if (!this.timer) {
        this.timer = setInterval(() => {
          this.frameIdx = (this.frameIdx + 1) % this.seq.length;
          this.renderCurrentFrame();
        }, 200);
      }
      this.renderCurrentFrame();
    }

    renderCurrentFrame() {
      if (!this.ctx || !this.timer) return;
      const equipment = getAvatarEquipment();
      const cellIdx = this.seq[this.frameIdx];
      this.ctx.clearRect(0, 0, this.cw, this.ch);

      const gender = state.charGender === '♀' ? 'W' : 'M';
      const hairId = state.charHair || '001';
      const faceId = state.charFace || '001';

      const drawPart = (img) => {
        if (!img) return;
        const sx = (img.width >= this.cw * 4) ? cellIdx * this.cw : 0;
        this.ctx.drawImage(img, sx, 0, this.cw, this.ch, 0, 0, this.cw, this.ch);
      };

      // Layer 1: Back_B (背中装備の背面: マント裾/翼/手裏剣等) - 最奥
      if (equipment.back && equipment.back.sprite) {
        const sp = equipment.back.sprite;
        const backB = this.getImage(`assets/images/avatar/parts/${sp}_b.png`);
        if (backB) {
          drawPart(backB);
        } else {
          drawPart(this.getImage(`assets/images/avatar/parts/${sp}.png`));
        }
      }

      // Layer 2: Weapon (武器装備) - 公式本編仕様: キャラクタ(素体・服・腕)の奥
      // 直立表示対応武器(モリッコぐるみM等)は腕の後ろに自然に抱きかかえられる
      if (equipment.weapon && equipment.weapon.sprite) {
        drawPart(this.getImage(`assets/images/avatar/parts/${equipment.weapon.sprite}.png`));
      }

      // Layer 3: Hair_B (後ろ髪: ポニーテール・長髪・襟足等) - 素体の後ろ
      const hairBImg = this.getImage(`assets/images/avatar/hair/hair_${gender}${hairId}B.png`) ||
                       (gender === 'W' ? this.getImage(`assets/images/avatar/hair/hair_M${hairId}B.png`) : null);
      if (hairBImg) {
        drawPart(hairBImg);
      }

      // Layer 4: Body Base (素体: 下着姿 body_M000 / body_W000)
      const baseBodyImg = this.getImage(`assets/images/avatar/base/body_${gender}000.png`);
      drawPart(baseBodyImg);

      // Layer 5: Clothes (服装備: 装備時のみ描画。未装備時は素体の下着姿のまま)
      if (equipment.clothes && equipment.clothes.sprite) {
        drawPart(this.getImage(`assets/images/avatar/parts/${equipment.clothes.sprite}.png`));
      }

      // Layer 6: Back_F (背中装備の前面: ヒーローマフラー首巻き/マント留め具等) - 服・首の手前
      if (equipment.back && equipment.back.sprite) {
        const sp = equipment.back.sprite;
        const backF = this.getImage(`assets/images/avatar/parts/${sp}_f.png`);
        if (backF) {
          drawPart(backF);
        }
      }

      // Layer 7: Face (顔・メイク・表情)
      const faceImg = this.getImage(`assets/images/avatar/face/face_${gender}${faceId}.png`) ||
                      (gender === 'W' ? this.getImage(`assets/images/avatar/face/face_M${faceId}.png`) : null) ||
                      this.getImage(`assets/images/avatar/base/face_${gender}001.png`);
      drawPart(faceImg);

      // Layer 8: Hair_F (前髪・メインヘアスタイル)
      const hairFImg = this.getImage(`assets/images/avatar/hair/hair_${gender}${hairId}F.png`) ||
                       (gender === 'W' ? this.getImage(`assets/images/avatar/hair/hair_M${hairId}F.png`) : null) ||
                       this.getImage(`assets/images/avatar/base/hair_${gender}001.png`);
      drawPart(hairFImg);

      // Layer 9: Head (頭・帽子装備)
      if (equipment.head && equipment.head.sprite) {
        drawPart(this.getImage(`assets/images/avatar/parts/${equipment.head.sprite}.png`));
      }

      // Layer 10: Shield (盾装備) - 最前面 (左手の前面に構える)
      if (equipment.shield && equipment.shield.sprite) {
        drawPart(this.getImage(`assets/images/avatar/parts/${equipment.shield.sprite}.png`));
      }

      if (baseBodyImg) {
        this.canvas.style.display = 'block';
        if (this.heroImg) this.heroImg.style.display = 'none';
      }
    }
  }

  // Initialize
  function init() {
    if (!window.CHOC_EQUIPMENT_DATA || !Array.isArray(window.CHOC_EQUIPMENT_DATA)) {
      console.error('CHOC_EQUIPMENT_DATA not found.');
      return;
    }

    state.allEquipment = window.CHOC_EQUIPMENT_DATA.filter(item => !/[βΒ]/u.test(item.name || ''));
    state.allEquipment.forEach(item => {
      state.itemMap.set(item.id, item);
      item._normSearch = normalizeText((item.name || '') + ' ' + (item.kana || '') + ' ' + (item.desc || '') + ' ' + (item.part || ''));
    });

    restoreState();
    restoreCoord();
    loadMannequinSets();
    bindEvents();
    populateJobSelect();
    applyFilters();

    // Default select first item for Pop-up window
    if (state.filteredItems.length > 0) {
      state.selectedItem = state.filteredItems[0];
      renderPopup(state.selectedItem);
    }

    renderSimulator();

    // Initialize Dynamic Avatar Renderer
    const publicSimulator = window.ChocPublicSimulator;
    window.avatarRenderer = publicSimulator
      ? publicSimulator.createAvatarRenderer(motion => avatarParams(getAvatarEquipment(), motion))
      : new AvatarRenderer();

    // Expose app controls to window for testing and external integrations
    window.chocottoApp = {
      state,
      equipItemWithCustomOptions,
      unequipItem,
      renderPopup,
      renderSimulator,
      getBoostBaseline,
      getAvatarEquipment,
      switchCharTab,
      saveState,
      renderInventory,
      openMannequinModal,
      saveCurrentToMannequin,
      applyMannequinSet,
      applyBoostMannequinPreset,
      applyAvatarPreset,
      calculateAvatarStats,
      deleteMannequinSet,
    };
    window.ChocDopingUI?.init();
    window.ChocBoost?.render();
  }

  // Restore state from URL or LocalStorage
  function restoreState() {
    const params = new URLSearchParams(window.location.search);
    const setParam = params.get('set');
    if (setParam) {
      const ids = setParam.split(',').map(Number);
      ids.forEach(id => {
        const itm = state.itemMap.get(id);
        if (itm && itm.slot && SLOTS[itm.slot]) {
          state.currentEquip[itm.slot] = itm;
        }
      });
    }

    const partParam = params.get('part');
    if (partParam) {
      state.activePart = Number(partParam);
      const tab = document.querySelector(`.item-part-tabs .part-tab-btn[data-type="${partParam}"]`);
      if (tab) {
        document.querySelectorAll('.item-part-tabs .part-tab-btn').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      }
    }
    const qParam = params.get('q');
    if (qParam) {
      state.searchQuery = qParam;
      const inp = document.getElementById('invSearchInput');
      if (inp) inp.value = qParam;
    }
    if (setParam) return;

    try {
      const saved = localStorage.getItem('choc_equip_simulator_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.currentEquip) {
          Object.keys(SLOTS).forEach(slot => {
            const id = parsed.currentEquip[slot];
            if (id && state.itemMap.has(id)) {
              state.currentEquip[slot] = state.itemMap.get(id);
            }
          });
        }
        if (parsed.subEquip) {
          Object.keys(SLOTS).forEach(slot => {
            const id = parsed.subEquip[slot];
            if (id && state.itemMap.has(id)) {
              state.subEquip[slot] = state.itemMap.get(id);
            }
          });
        }
        if (parsed.charLevel) state.charLevel = Number(parsed.charLevel);
        if (parsed.charGender) state.charGender = parsed.charGender;
        if (parsed.charHair) state.charHair = parsed.charHair;
        if (parsed.charFace) state.charFace = parsed.charFace;
        if (parsed.charStats) state.charStats = { ...state.charStats, ...parsed.charStats };
        if (parsed.reinforce) state.reinforce = { ...state.reinforce, ...parsed.reinforce };
        if (parsed.subReinforce) state.subReinforce = { ...parsed.subReinforce };
        if (parsed.specialCore) state.specialCore = { ...state.specialCore, ...parsed.specialCore };
        if (parsed.job) state.job = parsed.job;
        if (parsed.currentAvatar) state.currentAvatar = parsed.currentAvatar;
        state.slate = window.ChocSlate?.normalize(parsed.slate) || { boardId: null, gems: {} };
        state.boostPlan = window.ChocBoost?.normalize(parsed.boostPlan) || [];
        state.boostSettings = window.ChocBoost?.normalizeSettings?.(parsed.boostSettings) || {mode: 'equipment', manual: null};
        if (parsed.avatarEquip) state.avatarEquip = { ...parsed.avatarEquip };
      }
    } catch (e) {
      console.warn('LocalStorage restore error:', e);
    }

    // 全22部位の未設定キーを 'none' で初期化
    if (window.CHOC_AVATAR_PARTS_ORDER) {
      window.CHOC_AVATAR_PARTS_ORDER.forEach((p, idx) => {
        if (!state.avatarEquip[p]) {
          state.avatarEquip[p] = `part_${idx}_none`;
        }
      });
    }
    repairAvatarSelection();
    if (avatarMigrationMessage) saveState();
  }

  // Save state
  function saveState() {
    try {
      const equippedIds = {};
      Object.keys(SLOTS).forEach(slot => {
        equippedIds[slot] = state.currentEquip[slot] ? state.currentEquip[slot].id : null;
      });
      const subEquippedIds = {};
      Object.keys(SLOTS).forEach(slot => {
        subEquippedIds[slot] = state.subEquip[slot] ? state.subEquip[slot].id : null;
      });
      const data = {
        currentEquip: equippedIds,
        subEquip: subEquippedIds,
        charLevel: state.charLevel,
        charGender: state.charGender,
        charHair: state.charHair,
        charFace: state.charFace,
        charStats: state.charStats,
        reinforce: state.reinforce,
        subReinforce: state.subReinforce,
        specialCore: state.specialCore,
        job: state.job,
        currentAvatar: state.currentAvatar,
        avatarEquip: state.avatarEquip,
        slate: state.slate,
        boostPlan: window.ChocBoost?.normalize(state.boostPlan) || [],
        boostSettings: window.ChocBoost?.normalizeSettings?.(state.boostSettings) || {mode: 'equipment', manual: null},
      };
      localStorage.setItem('choc_equip_simulator_v3', JSON.stringify(window.ChocDopingUI?.normalStateData(data) || data));
    } catch (e) {
      // ignore
    }
  }

  // Populate Job Select from JobList master
  function populateJobSelect() {
    const sel = document.getElementById('selJob');
    if (!sel || !window.CHOC_JOB_REINFORCE_DATA) return;
    const jobs = window.CHOC_JOB_REINFORCE_DATA.jobs || [];

    sel.innerHTML = jobs.map(j => {
      const rankText = j.rank === 0 ? '基本' : `${j.rank}次職`;
      return `<option value="${j.id}" ${j.id === state.job.id ? 'selected' : ''}>[${rankText}] ${j.name}</option>`;
    }).join('');

    sel.addEventListener('change', () => {
      const jid = Number(sel.value);
      const found = jobs.find(j => j.id === jid);
      if (found) {
        const oldInit = getJobInitialStats(state.job.id, state.job.name);
        state.job = found;
        const newInit = getJobInitialStats(found.id, found.name);

        // 以前の振り分けポイント（alloc）を新初期値に再適用
        ['pow', 'int', 'spd', 'vit', 'luk'].forEach(k => {
          const alloc = Math.max(0, (state.charStats[k] || oldInit[k]) - oldInit[k]);
          state.charStats[k] = Math.min(newInit[k] + STAT_ADD_LIMIT, newInit[k] + alloc);
        });

        const jobBox = document.querySelector('.job-name-box');
        if (jobBox) jobBox.textContent = found.name;

        updateFuriwakeUI();
        renderSimulator();
        saveState();
      }
    });
  }

  // Bind Events
  function bindEvents() {
    const applyCoord = document.getElementById('coordApply');
    applyCoord.checked = coord.applied;
    applyCoord.addEventListener('change', () => {
      coord.applied = applyCoord.checked;
      window.avatarRenderer?.update();
      saveCoord();
    });
    document.getElementById('coordClear').addEventListener('click', () => {
      coord.equips = {};
      refreshCoord();
    });
    // 1. Inventory Search Input
    const searchInput = document.getElementById('invSearchInput');
    const clearBtn = document.getElementById('invSearchClearBtn');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.searchQuery = searchInput.value.trim();
        state.currentPage = 1;
        applyFilters();
      });
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        state.searchQuery = '';
        state.currentPage = 1;
        applyFilters();
        searchInput.focus();
      });
    }

    // 2. Inventory Sort Select
    const sortSel = document.getElementById('invSortSelect');
    if (sortSel) {
      sortSel.addEventListener('change', () => {
        state.sortBy = sortSel.value;
        state.sortDesc = true;
        state.currentPage = 1;
        applyFilters();
      });
    }

    // 3. Part Filter Tabs (すべて, 武器, 盾, 頭, 背, 服, 靴, 手, 首)
    const partTabs = document.querySelectorAll('.item-part-tabs .part-tab-btn');
    partTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        partTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.activePart = Number(tab.dataset.type || 0);
        state.currentPage = 1;
        applyFilters();
      });
    });

    // 4. Inventory Pagination Buttons
    const btnPrev = document.getElementById('btnInvPrevPage');
    const btnNext = document.getElementById('btnInvNextPage');
    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        if (state.currentPage > 1) {
          state.currentPage--;
          renderInventory();
        }
      });
    }
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        const totalPages = Math.ceil(state.filteredItems.length / state.pageSize) || 1;
        if (state.currentPage < totalPages) {
          state.currentPage++;
          renderInventory();
        }
      });
    }

    // The header opens the salon. Gender changes require an explicit choice there.
    const genderBtn = document.getElementById('genderToggleBtn');
    genderBtn?.addEventListener('click', openCharmakeModal);
    document.getElementById('salonGender')?.addEventListener('change', event => {
      state.charGender = event.target.value === '♀' ? '♀' : '♂';
      renderSimulator();
      window.avatarRenderer?.update();
      renderSalonList();
      saveState();
    });

    // 6. Level & Furiwake button
    const btnLevelSet = document.getElementById('btnLevelSet');
    if (btnLevelSet) {
      btnLevelSet.addEventListener('click', () => {
        openFuriwakeModal();
      });
    }

    // 7. Card Slot UI: ユーザー要望により現在は原本マスター表のリンクなし（UI表示のみ）

    // 7b. Mannequin (My-Set) Modal Buttons
    const btnOpenMannequin = document.getElementById('btnOpenMannequinModal');
    const btnCloseMannequin = document.getElementById('mannequinCloseBtn');
    const btnQuickSaveMannequin = document.getElementById('btnQuickSaveNextMannequin');

    if (btnOpenMannequin) {
      btnOpenMannequin.addEventListener('click', () => {
        openMannequinModal();
      });
    }
    if (btnCloseMannequin) {
      btnCloseMannequin.addEventListener('click', () => {
        closeMannequinModal();
      });
    }
    const mannequinModalOverlay = document.getElementById('mannequinModal');
    if (mannequinModalOverlay) {
      mannequinModalOverlay.addEventListener('click', (e) => {
        if (e.target === mannequinModalOverlay) closeMannequinModal();
      });
    }
    if (btnQuickSaveMannequin) {
      btnQuickSaveMannequin.addEventListener('click', () => {
        saveCurrentToNextAvailableMannequin();
      });
    }

    // 8. Stats table click opens Furiwake modal
    const statsTable = document.querySelector('.choc-stats-table-box');
    if (statsTable) {
      statsTable.style.cursor = 'pointer';
      statsTable.title = 'クリックしてステータスふりわけ・職業設定を開く';
      statsTable.addEventListener('click', () => {
        openFuriwakeModal();
      });
    }

    // 9. Job name click opens Furiwake modal
    const jobBox = document.querySelector('.job-name-box');
    if (jobBox) {
      jobBox.style.cursor = 'pointer';
      jobBox.title = 'クリックして職業変更・ステータスふりわけ';
      jobBox.addEventListener('click', () => {
        openFuriwakeModal();
      });
    }

    // 10. Character slots share the inventory's Pop-up selection.
    Object.keys(SLOTS).forEach(slotKey => {
      const slotEl = document.getElementById(`slot_${slotKey}`);
      if (slotEl) {
        slotEl.addEventListener('click', (e) => {
          if (e.target.closest('.slot-reinforce-tag')) return; // handled by reinforce picker
          const equips = state.activeCharTab === 'coord' ? coord.equips : state.currentEquip;
          if (equips[slotKey]) {
            selectItemForPopup(equips[slotKey]);
          } else {
            const targetType = SLOTS[slotKey].type;
            const tabBtn = document.querySelector(`.item-part-tabs .part-tab-btn[data-type="${targetType}"]`);
            if (tabBtn) tabBtn.click();
          }
        });
      }

      // Reinforce tag click
      const rtag = document.getElementById(`tag_reinforce_${slotKey}`);
      if (rtag) {
        rtag.addEventListener('click', (e) => {
          e.stopPropagation();
          openReinforcePicker(slotKey, rtag);
        });
      }
    });

    // 11. Unequip all button
    const clearAllBtn = document.getElementById('btnClearAll');
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', () => {
        Object.keys(SLOTS).forEach(slot => {
          state.currentEquip[slot] = null;
          state.reinforce[slot] = 0;
          state.specialCore[slot] = '';
        });
        updateMessageBar('すべての装備を解除しました');
        renderSimulator();
        renderInventory();
        if (state.selectedItem) renderPopup(state.selectedItem);
        if (window.avatarRenderer) window.avatarRenderer.update();
        saveState();
      });
    }

    // 11b. Character Window Tabs: ステータス ⇔ サブ
    const charTabBtns = document.querySelectorAll('#charTabsBar .choc-tab-btn');
    charTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.dataset.tab;
        if (targetTab) {
          switchCharTab(targetTab);
        }
      });
    });

    // 11c. Sub slots use the same Pop-up with their own refinement state.
    Object.keys(SLOTS).forEach(slotKey => {
      const slotEl = document.getElementById(`sub_slot_${slotKey}`);
      if (slotEl) {
        slotEl.addEventListener('click', () => {
          if (state.subEquip[slotKey]) {
            selectItemForPopup(state.subEquip[slotKey]);
          } else {
            const targetType = SLOTS[slotKey].type;
            const tabBtn = document.querySelector(`.item-part-tabs .part-tab-btn[data-type="${targetType}"]`);
            if (tabBtn) tabBtn.click();
          }
        });
      }
    });

    // 11d. Sub Unequip All button
    const subClearAllBtn = document.getElementById('btnSubClearAll');
    if (subClearAllBtn) {
      subClearAllBtn.addEventListener('click', () => {
        Object.keys(SLOTS).forEach(slot => {
          state.subEquip[slot] = null;
          state.subReinforce[slot] = 0;
        });
        updateMessageBar('すべてのサブ装備を解除しました');
        renderSimulator();
        renderSubEquipSlots();
        renderInventory();
        if (state.selectedItem) renderPopup(state.selectedItem);
        saveState();
      });
    }

    // 11e. Sub Lock Change Job button (ロック解除案内からふりわけを開く)
    const btnSubLockJob = document.getElementById('btnSubLockChangeJob');
    if (btnSubLockJob) {
      btnSubLockJob.addEventListener('click', () => {
        openFuriwakeModal();
      });
    }

    // 12. Share URL button
    const shareBtn = document.getElementById('btnShareSet');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const equippedIds = Object.values(state.currentEquip)
          .filter(Boolean)
          .map(item => item.id);
        const url = new URL(window.location.href);
        if (equippedIds.length > 0) {
          url.searchParams.set('set', equippedIds.join(','));
        } else {
          url.searchParams.delete('set');
        }
        navigator.clipboard.writeText(url.toString()).then(() => {
          alert('装備構成のURLをクリップボードにコピーしました！\nこのURLを開くと現在の装備構成が復元されます。');
        }).catch(() => {
          prompt('以下のURLをコピーしてください:', url.toString());
        });
      });
    }

    // 13. Master data modal button
    const btnOpenMaster = document.getElementById('btnOpenMasterData');
    if (btnOpenMaster) {
      btnOpenMaster.addEventListener('click', () => {
        openMasterDataModal();
      });
    }

    bindAppearanceControls();

    // 14.5 Avatar Settings Modal Button
    const btnOpenAvatar = document.getElementById('btnOpenAvatarModal');
    if (btnOpenAvatar) {
      btnOpenAvatar.addEventListener('click', () => {
        openAvatarModal();
      });
    }

    const btnAvatarClose = document.getElementById('avatarModalCloseBtn');
    if (btnAvatarClose) {
      btnAvatarClose.addEventListener('click', () => {
        closeAvatarModal();
      });
    }

    const btnAvatarClear = document.getElementById('btnAvatarClearAll');
    if (btnAvatarClear) {
      btnAvatarClear.addEventListener('click', () => {
        activeAvatarPresetId = '';
        if (window.CHOC_AVATAR_PARTS_ORDER) {
          window.CHOC_AVATAR_PARTS_ORDER.forEach((p, idx) => {
            state.avatarEquip[p] = `part_${idx}_none`;
          });
        }
        renderAvatarPartsModal();
        renderSimulator();
        saveState();
        updateMessageBar('アバター設定をすべて解除しました');
      });
    }

    document.getElementById('avatarCatalogPreset')?.addEventListener('change', event => {
      if (event.target.value) applyAvatarPreset(event.target.value);
    });

    const btnAvatarDone = document.getElementById('btnAvatarDone');
    if (btnAvatarDone) {
      btnAvatarDone.addEventListener('click', () => {
        closeAvatarModal();
        saveState();
        updateMessageBar('アバター設定を適用しました');
      });
    }

    // 15. Close modals on background or close button
    ['itemDetailModal', 'furiwakeModal', 'masterDataModal', 'mannequinModal', 'avatarSettingModal'].forEach(modalId => {
      const modal = document.getElementById(modalId);
      if (!modal) return;
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
      const closeBtn = modal.querySelector('.modal-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => modal.classList.remove('active'));
      }
    });

    // 16. Master Modal Tabs
    const masterTabBtns = document.querySelectorAll('.master-tab-btn');
    masterTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        masterTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const targetTab = btn.dataset.tab;
        document.querySelectorAll('.master-tab-pane').forEach(p => p.classList.remove('active'));
        const pane = document.getElementById(targetTab);
        if (pane) pane.classList.add('active');
      });
    });

    // 17. Furiwake Inputs synchronization & Direct Editing (下限1まで削ってポイント還元可能)
    ['Pow', 'Int', 'Spd', 'Vit', 'Luk'].forEach(s => {
      const key = s.toLowerCase();
      const rng = document.getElementById(`rng${s}`);
      const num = document.getElementById(`num${s}`);

      const handleDirectInput = (valStr) => {
        const initStats = getJobInitialStats(state.job.id, state.job.name);
        const totalPoints = getTotalFuriwakePoints(state.charLevel);
        const initVal = initStats[key];
        const maxVal = initVal + STAT_ADD_LIMIT;

        let desired = Number(valStr);
        if (isNaN(desired)) desired = 1;
        desired = Math.max(1, Math.min(maxVal, desired));

        let usedOther = 0;
        ['pow', 'int', 'spd', 'vit', 'luk'].forEach(k => {
          if (k !== key) usedOther += (state.charStats[k] - initStats[k]);
        });
        const maxAllowedForThis = initVal + (totalPoints - usedOther);
        const finalVal = Math.min(desired, maxAllowedForThis, maxVal);

        state.charStats[key] = Math.max(1, finalVal);
        updateFuriwakeUI();
      };

      if (rng) {
        rng.addEventListener('input', () => handleDirectInput(rng.value));
      }
      if (num) {
        num.addEventListener('input', () => handleDirectInput(num.value));
      }
    });

    // 18. Level Input change listener (レベル連動ポイント再計算)
    const lvInput = document.getElementById('inputCharLv');
    if (lvInput) {
      lvInput.addEventListener('input', () => {
        let lv = Number(lvInput.value);
        if (isNaN(lv) || lv < 1) lv = 1;
        if (lv > 99) lv = 99;
        state.charLevel = lv;
        updateFuriwakeUI();
      });
    }

    // 19. Reset Buttons
    // A. 職業初期値に戻す
    const btnReset = document.getElementById('btnFuriwakeReset');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        const initStats = getJobInitialStats(state.job.id, state.job.name);
        ['pow', 'int', 'spd', 'vit', 'luk'].forEach(k => {
          state.charStats[k] = initStats[k];
        });
        updateFuriwakeUI();
      });
    }

    // B. ALL 1 にリセット (全ステータスを1にして初期値分もすべてポイントに還元)
    const btnAll1 = document.getElementById('btnFuriwakeAll1');
    if (btnAll1) {
      btnAll1.addEventListener('click', () => {
        ['pow', 'int', 'spd', 'vit', 'luk'].forEach(k => {
          state.charStats[k] = 1;
        });
        updateFuriwakeUI();
      });
    }

    // 20. Furiwake apply button
    const btnApplyFuriwake = document.getElementById('btnApplyFuriwake');
    if (btnApplyFuriwake) {
      btnApplyFuriwake.addEventListener('click', () => {
        const lvInputEl = document.getElementById('inputCharLv');
        if (lvInputEl) {
          state.charLevel = Math.min(99, Math.max(1, Number(lvInputEl.value) || 99));
        }
        renderSimulator();
        saveState();
        document.getElementById('furiwakeModal').classList.remove('active');
        switchCharTab(state.activeCharTab || 'status');
        updateMessageBar(`キャラクター設定 (Lv ${state.charLevel} ${state.job.name}) を反映しました`);
      });
    }
  }

  // ふりわけモーダル内のポイント計算とUI更新 (下限1への削り・ポイント還元対応)
  function updateFuriwakeUI() {
    const initStats = getJobInitialStats(state.job.id, state.job.name);
    const totalPoints = getTotalFuriwakePoints(state.charLevel);
    const statsKeys = ['pow', 'int', 'spd', 'vit', 'luk'];

    // 各ステータスの最小値（絶対下限1）と上限値（初期値 + 149）を強制
    statsKeys.forEach(k => {
      const initVal = initStats[k];
      const maxVal = initVal + STAT_ADD_LIMIT;
      if (state.charStats[k] === undefined || state.charStats[k] < 1) {
        state.charStats[k] = 1;
      }
      if (state.charStats[k] > maxVal) {
        state.charStats[k] = maxVal;
      }
    });

    // 割り振りポイント計算 (初期値との差分。1まで下げた分はマイナスとしてポイントに還元)
    let usedPoints = 0;
    statsKeys.forEach(k => {
      usedPoints += (state.charStats[k] - initStats[k]);
    });

    // レベルダウン等でポイントがオーバーしている場合は自動調整 (LUK -> VIT -> SPD -> INT -> POW の順に1まで減算)
    if (usedPoints > totalPoints) {
      let overflow = usedPoints - totalPoints;
      const reverseKeys = ['luk', 'vit', 'spd', 'int', 'pow'];
      for (const k of reverseKeys) {
        if (overflow <= 0) break;
        const cur = state.charStats[k];
        if (cur > 1) {
          const deduct = Math.min(cur - 1, overflow);
          state.charStats[k] -= deduct;
          overflow -= deduct;
        }
      }
      usedPoints = totalPoints;
    }

    const remainPoints = totalPoints - usedPoints;

    // サマリー表示更新
    const totalEl = document.getElementById('furiwakeTotalPt');
    if (totalEl) totalEl.textContent = totalPoints;
    const remainEl = document.getElementById('furiwakeRemainPt');
    if (remainEl) remainEl.textContent = remainPoints;
    const usedEl = document.getElementById('furiwakeUsedPt');
    if (usedEl) usedEl.textContent = usedPoints;

    // 各ステータス行のUI同期
    statsKeys.forEach(k => {
      const cap = k.charAt(0).toUpperCase() + k.slice(1);
      const initVal = initStats[k];
      const maxVal = initVal + STAT_ADD_LIMIT;
      const curVal = state.charStats[k];

      // ラベル
      const labelLimit = document.getElementById(`label${cap}Limit`);
      if (labelLimit) {
        labelLimit.textContent = `初期:${initVal} / 上限:${maxVal} (下限:1)`;
      }

      // スライダー
      const rng = document.getElementById(`rng${cap}`);
      if (rng) {
        rng.min = 1;
        rng.max = maxVal;
        rng.value = curVal;
      }

      // 数値入力
      const num = document.getElementById(`num${cap}`);
      if (num) {
        num.min = 1;
        num.max = maxVal;
        num.value = curVal;
      }
    });
  }

  // Step Stat helper for inline +/- buttons (下限1まで削ってポイント還元可能)
  window.stepStat = function (statKey, delta) {
    const initStats = getJobInitialStats(state.job.id, state.job.name);
    const totalPoints = getTotalFuriwakePoints(state.charLevel);
    const initVal = initStats[statKey];
    const maxVal = initVal + STAT_ADD_LIMIT;
    const curVal = state.charStats[statKey] || initVal;

    let usedPoints = 0;
    ['pow', 'int', 'spd', 'vit', 'luk'].forEach(k => {
      usedPoints += (state.charStats[k] - initStats[k]);
    });
    const remainPoints = totalPoints - usedPoints;

    let targetVal = curVal;
    if (delta > 0) {
      const maxAdd = Math.min(delta, remainPoints, maxVal - curVal);
      targetVal = curVal + maxAdd;
    } else {
      // 1まで削れる (削った分は自動的に残りポイントに還元)
      const maxSub = Math.min(Math.abs(delta), curVal - 1);
      targetVal = curVal - maxSub;
    }

    state.charStats[statKey] = targetVal;
    updateFuriwakeUI();
  };

  // Max Out Stat (極振り: 残りポイントを全投入)
  window.maxOutStat = function (statKey) {
    const initStats = getJobInitialStats(state.job.id, state.job.name);
    const totalPoints = getTotalFuriwakePoints(state.charLevel);
    const initVal = initStats[statKey];
    const maxVal = initVal + STAT_ADD_LIMIT;
    const curVal = state.charStats[statKey] || initVal;

    let usedPoints = 0;
    ['pow', 'int', 'spd', 'vit', 'luk'].forEach(k => {
      usedPoints += (state.charStats[k] - initStats[k]);
    });
    const remainPoints = totalPoints - usedPoints;

    const canAdd = Math.min(remainPoints, maxVal - curVal);
    state.charStats[statKey] = curVal + canAdd;
    updateFuriwakeUI();
  };

  // Open Furiwake Modal
  function openFuriwakeModal() {
    if (window.ChocDopingUI?.active()) return;
    const modal = document.getElementById('furiwakeModal');
    if (!modal) return;
    const lvInput = document.getElementById('inputCharLv');
    if (lvInput) lvInput.value = state.charLevel;

    const sel = document.getElementById('selJob');
    if (sel) sel.value = state.job.id;

    updateFuriwakeUI();
    modal.classList.add('active');
  }

  // Reinforce Picker Popover
  let activePopover = null;
  function openReinforcePicker(slotKey, triggerEl) {
    if (activePopover) {
      activePopover.remove();
      activePopover = null;
    }

    const slotCard = triggerEl.closest('.choc-slot-card');
    if (!slotCard) return;

    const popover = document.createElement('div');
    popover.className = 'reinforce-popover active';
    const slotMeta = SLOTS[slotKey];
    const isWeapon = slotKey === 'weapon';
    const curLv = state.reinforce[slotKey] || 0;

    let gridHtml = '';
    for (let lv = 0; lv <= 20; lv++) {
      const val = getReinforceValue(slotMeta.reinforceType, lv);
      const isCur = lv === curLv;
      const label = lv === 0 ? '0' : `${lv}`;
      const title = lv === 0 ? '錬成なし' : `Lv${lv} (+${val} ${isWeapon ? 'ATK' : 'DEF'})`;
      gridHtml += `
        <button type="button" class="reinforce-opt-btn ${isCur ? 'current' : ''}" data-lv="${lv}" title="${title}">
          ${label}
        </button>
      `;
    }

    popover.innerHTML = `
      <div class="reinforce-popover-header">
        <span>${slotMeta.name} 錬成値設定</span>
      </div>
      <div class="reinforce-grid">
        ${gridHtml}
      </div>
      <div style="display: flex; justify-content: space-between; margin-top: 6px; font-size: 0.68rem;">
        <button type="button" id="btnRfAll10" style="background: none; border: none; color: #2563eb; cursor: pointer; text-decoration: underline;">全部位+10</button>
        <button type="button" id="btnRfAll20" style="background: none; border: none; color: #ea580c; cursor: pointer; text-decoration: underline;">全部位+20</button>
      </div>
    `;

    slotCard.style.position = 'relative';
    slotCard.appendChild(popover);
    activePopover = popover;

    popover.querySelectorAll('.reinforce-opt-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const selectedLv = Number(btn.dataset.lv);
        state.reinforce[slotKey] = selectedLv;
        popover.remove();
        activePopover = null;
        renderSimulator();
        saveState();
      });
    });

    const btnAll10 = popover.querySelector('#btnRfAll10');
    if (btnAll10) {
      btnAll10.addEventListener('click', (e) => {
        e.stopPropagation();
        Object.keys(SLOTS).forEach(s => state.reinforce[s] = 10);
        popover.remove();
        activePopover = null;
        renderSimulator();
        saveState();
      });
    }

    const btnAll20 = popover.querySelector('#btnRfAll20');
    if (btnAll20) {
      btnAll20.addEventListener('click', (e) => {
        e.stopPropagation();
        Object.keys(SLOTS).forEach(s => state.reinforce[s] = 20);
        popover.remove();
        activePopover = null;
        renderSimulator();
        saveState();
      });
    }

    function onDocClick(e) {
      if (!popover.contains(e.target)) {
        popover.remove();
        activePopover = null;
        document.removeEventListener('click', onDocClick);
      }
    }
    setTimeout(() => document.addEventListener('click', onDocClick), 10);
  }



  // =============================================================
  // MANNEQUIN (MY-SET) SYSTEM (装備マイセット管理)
  // =============================================================
  const MANNEQUIN_STORAGE_KEY = 'chocotto_mannequin_sets_v1';

  function loadMannequinSets() {
    try {
      const saved = localStorage.getItem(MANNEQUIN_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 5) {
          state.mannequinSets = parsed;
          let migrated = false;
          for (const set of state.mannequinSets) {
            if (!set || typeof set !== 'object' || Array.isArray(set)) continue;
            const gender = set.character?.charGender || state.charGender;
            const cleanAvatarField = (holder, clearBaseline = false, ownGender = gender) => {
              if (!holder?.avatarEquip || typeof holder.avatarEquip !== 'object') return;
              const before = holder.avatarEquip, clean = normalizeAvatarEquipment(before, ownGender);
              if (!Object.entries(before).some(([part,id]) => clean[part] !== id)) return;
              holder.avatarEquip = clean;
              if (clearBaseline) holder.boostBaseline = null;
              migrated = true;
            };
            cleanAvatarField(set);
            cleanAvatarField(set.character, true);
            for (const step of Array.isArray(set.boostPlan) ? set.boostPlan : []) {
              cleanAvatarField(step?.context, true, step?.context?.charGender || gender);
            }
          }
          if (migrated) {
            saveMannequinSetsToStorage();
            noteAvatarMigration();
          }
          return;
        }
      }
    } catch (e) {
      console.warn('Failed to load mannequin sets from localStorage:', e);
    }
    state.mannequinSets = [null, null, null, null, null];
  }

  function saveMannequinSetsToStorage() {
    try {
      localStorage.setItem(MANNEQUIN_STORAGE_KEY, JSON.stringify(state.mannequinSets));
    } catch (e) {
      console.warn('Failed to save mannequin sets to localStorage:', e);
    }
  }


  // ==========================================================================
  // Special Core Selection Modal (特殊コア選択別窓モーダル)
  // 部位適性完全連動、キーワード/ランク/種別フィルタ、スライダー&数値連動ランダム値調整
  // ==========================================================================
  function openSpecialCoreModal(item, slotKey, onApplyCallback) {
    const modal = document.getElementById('specialCoreModal');
    if (!modal) return;

    const titleEl = document.getElementById('coreModalTitle');
    const subtitleEl = document.getElementById('coreModalSubtitle');
    const currentBannerBadge = document.getElementById('coreCurrentBannerBadge');
    const searchInput = document.getElementById('coreSearchInput');
    const gradeFilter = document.getElementById('coreGradeFilter');
    const catFilter = document.getElementById('coreCategoryFilter');
    const tableBody = document.getElementById('coreTableBody');
    const detailArea = document.getElementById('coreSelectedDetailArea');
    const btnApply = document.getElementById('btnCoreApply');
    const btnRemove = document.getElementById('btnCoreRemove');
    const btnCancel = document.getElementById('btnCoreCancel');
    const btnClose = document.getElementById('specialCoreCloseBtn');

    const slotMeta = SLOTS[slotKey] || { name: slotKey };
    const allCores = window.CHOCORTO_SPECIAL_CORES_DATA || [];

    // 部位フィルタ: このスロット (slotKey) に適性を持つコアのみを抽出
    const availableCores = allCores.filter(c => c.targetSlots && c.targetSlots.includes(slotKey));

    // タイトル & サブタイトル表示
    if (titleEl) {
      titleEl.innerHTML = `💎 特殊コア選択 <span style="font-size:0.85rem; color:#d97706; margin-left:6px;">【${item.name}】</span>`;
    }
    if (subtitleEl) {
      const guidance = slotKey === 'weapon'
        ? '武器専用コア'
        : `${slotMeta.name.split(' ')[0]}専用コア ＋ 防具全般コア`;
      subtitleEl.textContent = `装備部位: [ ${item.part || slotMeta.name} ] ｜ 装着可能: ${guidance} (全${availableCores.length}種)`;
    }

    // 現在のスロット装備中コアを取得
    const currentEquipped = (!state.currentTabIsSub && state.currentEquip[slotKey] === item)
      ? state.specialCore[slotKey]
      : (state.pendingPopupCore || null);

    // 現在装備中コアのバナー表示
    if (currentBannerBadge) {
      if (currentEquipped) {
        let dispText = '';
        if (typeof currentEquipped === 'object' && currentEquipped.name) {
          const parts = [];
          if (currentEquipped.stats) {
            for (const [k, v] of Object.entries(currentEquipped.stats)) {
              if (v !== 0 && v !== undefined) parts.push(`${k.toUpperCase()}+${v}`);
            }
          }
          dispText = parts.length > 0 ? `${currentEquipped.name} (${parts.join(', ')})` : currentEquipped.name;
        } else if (typeof currentEquipped === 'string') {
          dispText = currentEquipped;
        }
        currentBannerBadge.textContent = dispText || '付与中';
        currentBannerBadge.className = 'core-current-banner-badge has-core';
      } else {
        currentBannerBadge.textContent = 'なし (未付与)';
        currentBannerBadge.className = 'core-current-banner-badge';
      }
    }

    let activeCore = null;
    let currentStatValues = {};

    // 初期選択コアの特定
    if (currentEquipped) {
      if (typeof currentEquipped === 'object' && currentEquipped.no) {
        activeCore = availableCores.find(c => c.no === currentEquipped.no && c.gradeNum === currentEquipped.gradeNum)
          || availableCores.find(c => c.name === currentEquipped.name)
          || null;
        if (currentEquipped.stats) {
          currentStatValues = { ...currentEquipped.stats };
        }
      } else if (typeof currentEquipped === 'string') {
        activeCore = availableCores.find(c => c.name === currentEquipped) || null;
      }
    }

    // 初期状態で選択がなければリストの先頭を仮選択
    if (!activeCore && availableCores.length > 0) {
      activeCore = availableCores[0];
    }

    // 初期ステータス値の初期化
    function initStatsForCore(core) {
      currentStatValues = {};
      if (core && core.stats) {
        core.stats.forEach(st => {
          currentStatValues[st.key] = (st.default !== undefined) ? st.default : st.max;
        });
      }
    }

    if (activeCore && Object.keys(currentStatValues).length === 0) {
      initStatsForCore(activeCore);
    }

    // フィルター＆リスト描画 (検索ソート結果と選択中コアの自動スマート連動)
    function applyFilterAndSync() {
      const q = (searchInput.value || '').trim().toLowerCase();
      const grade = gradeFilter.value;
      const cat = catFilter.value;

      const filtered = availableCores.filter(c => {
        if (grade && c.gradeStr !== grade) return false;
        if (cat === 'specific' && c.isArmorAll) return false;
        if (cat === 'armor_all' && !c.isArmorAll) return false;
        if (q) {
          const matchName = c.name.toLowerCase().includes(q);
          const matchEff = (c.effectsText || '').toLowerCase().includes(q);
          const matchNo = `no.${c.no}`.includes(q) || `${c.no}` === q;
          if (!matchName && !matchEff && !matchNo) return false;
        }
        return true;
      });

      // 絞り込み後のリストに現在の activeCore が含まれているか確認
      const containsActive = filtered.some(c => activeCore && activeCore.no === c.no && activeCore.gradeNum === c.gradeNum);

      // 含まれていなければ、検索・ソート結果の1件目を自動選択して詳細エリアを即同期！
      if (!containsActive) {
        if (filtered.length > 0) {
          activeCore = filtered[0];
          initStatsForCore(activeCore);
        } else {
          activeCore = null;
        }
      }

      renderList(filtered);
      renderSelectedDetail();
    }

    function renderList(filtered) {
      if (!filtered || filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:30px; color:var(--archive-muted);">条件に一致する特殊コアは見つかりませんでした</td></tr>`;
        return;
      }

      tableBody.innerHTML = filtered.map(c => {
        const isSel = activeCore && activeCore.no === c.no && activeCore.gradeNum === c.gradeNum;
        return `
          <tr class="core-row ${isSel ? 'is-selected' : ''}" data-no="${c.no}" data-grade="${c.gradeNum}">
            <td style="text-align: center; white-space: nowrap;">
              <span class="core-radio-dot"></span>
            </td>
            <td style="text-align: center; color: var(--archive-muted); font-weight: 700; white-space: nowrap;">No.${c.no}</td>
            <td style="text-align: center; white-space: nowrap;">
              <span class="core-badge-grade core-badge-grade-${c.gradeNum}">${c.gradeStr}</span>
            </td>
            <td style="font-weight: 700; color: var(--archive-text); white-space: nowrap;">${c.name}</td>
            <td style="color: #0284c7; font-weight: 600; white-space: nowrap;">${c.effectsText}</td>
            <td style="text-align: center; white-space: nowrap;">
              <span class="core-badge-cat ${c.isArmorAll ? 'core-badge-cat-armorall' : 'core-badge-cat-specific'}">${c.isArmorAll ? '防具全般' : '部位専用'}</span>
            </td>
          </tr>
        `;
      }).join('');

      // 行クリックイベント
      tableBody.querySelectorAll('.core-row').forEach(row => {
        row.addEventListener('click', () => {
          const cNo = Number(row.dataset.no);
          const cGrade = Number(row.dataset.grade);
          const targetCore = availableCores.find(c => c.no === cNo && c.gradeNum === cGrade);
          if (targetCore) {
            activeCore = targetCore;
            initStatsForCore(targetCore);
            // 選択行の見た目を即座に更新
            tableBody.querySelectorAll('.core-row').forEach(r => r.classList.remove('is-selected'));
            row.classList.add('is-selected');
            renderSelectedDetail();
          }
        });
      });
    }

    // 選択コアの詳細＆スライダーエリア描画
    function renderSelectedDetail() {
      if (!activeCore) {
        detailArea.innerHTML = `
          <div style="text-align:center; color:var(--archive-muted); font-size:0.85rem; padding:12px;">
            リストから付与したい特殊コアを選択してください
          </div>
        `;
        if (btnApply) {
          btnApply.innerHTML = '★ このコアを付与する';
          btnApply.disabled = true;
          btnApply.style.opacity = '0.5';
        }
        return;
      }

      if (btnApply) {
        btnApply.innerHTML = `★ 【${activeCore.name}】を付与する`;
        btnApply.disabled = false;
        btnApply.style.opacity = '1';
      }

      const hasRandom = activeCore.stats && activeCore.stats.some(s => s.isRandom);

      let slidersHtml = '';
      if (hasRandom) {
        slidersHtml = `
          <div class="core-sliders-container">
            <div style="font-size:0.78rem; font-weight:700; color:#ea580c; margin-bottom:4px;">
              ⚡ 付与数値の調整 (スライドバーまたは数値入力で任意に変更可能):
            </div>
            ${activeCore.stats.map(st => {
              const curVal = currentStatValues[st.key] !== undefined ? currentStatValues[st.key] : st.default;
              if (st.isRandom) {
                return `
                  <div class="core-stat-slider-row">
                    <span class="core-stat-label">${st.label}:</span>
                    <input type="range" class="core-stat-range" data-key="${st.key}" min="${st.min}" max="${st.max}" value="${curVal}" step="1">
                    <input type="number" class="core-stat-number" data-key="${st.key}" min="${st.min}" max="${st.max}" value="${curVal}" step="1">
                    <span class="core-stat-range-text">(${st.min}〜${st.max}${st.unit || ''})</span>
                  </div>
                `;
              } else {
                return `
                  <div class="core-stat-slider-row">
                    <span class="core-stat-label">${st.label}:</span>
                    <span style="font-weight:700; color:var(--archive-text); font-size:0.85rem;">+${st.default}${st.unit || ''}</span>
                    <span class="core-stat-range-text">(固定値)</span>
                  </div>
                `;
              }
            }).join('')}
          </div>
        `;
      } else {
        slidersHtml = `
          <div style="background:var(--win-bg-light); border:1px solid #fed7aa; border-radius:6px; padding:8px 12px; font-size:0.82rem; color:var(--archive-muted);">
            付与効果: <strong style="color:#0284c7;">${activeCore.effectsText}</strong> (固定値)
          </div>
        `;
      }

      detailArea.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div style="font-size:0.76rem; font-weight:800; color:#d97706; display:flex; align-items:center; gap:5px;">
            <span>🎯</span> 付与する特殊コアの決定・数値調整（選択中）:
          </div>
          <span style="font-size:0.74rem; color:var(--archive-muted);">成功確率: <strong>${activeCore.rate}%</strong></span>
        </div>
        <div class="core-detail-header" style="margin-bottom:8px;">
          <span class="core-badge-grade core-badge-grade-${activeCore.gradeNum}">${activeCore.gradeStr}</span>
          <span class="core-detail-name" style="font-size:1rem;">${activeCore.name}</span>
          <span class="core-detail-category-tag">${activeCore.category}</span>
          <span style="font-size:0.75rem; color:var(--archive-muted); margin-left:6px;">(No.${activeCore.no})</span>
        </div>
        ${slidersHtml}
      `;

      // スライダー連動イベント
      if (hasRandom) {
        detailArea.querySelectorAll('.core-stat-range').forEach(rangeEl => {
          const key = rangeEl.dataset.key;
          const numEl = detailArea.querySelector(`.core-stat-number[data-key="${key}"]`);
          rangeEl.addEventListener('input', (e) => {
            const v = Number(e.target.value);
            if (numEl) numEl.value = v;
            currentStatValues[key] = v;
          });
        });
        detailArea.querySelectorAll('.core-stat-number').forEach(numEl => {
          const key = numEl.dataset.key;
          const rangeEl = detailArea.querySelector(`.core-stat-range[data-key="${key}"]`);
          numEl.addEventListener('input', (e) => {
            let v = Number(e.target.value);
            const min = Number(numEl.min);
            const max = Number(numEl.max);
            if (v < min) v = min;
            if (v > max) v = max;
            if (rangeEl) rangeEl.value = v;
            currentStatValues[key] = v;
          });
        });
      }
    }

    // フィルターの変更ハンドラ
    searchInput.oninput = () => applyFilterAndSync();
    gradeFilter.onchange = () => applyFilterAndSync();
    catFilter.onchange = () => applyFilterAndSync();

    // ボタンのイベント登録
    btnApply.onclick = () => {
      if (!activeCore) return;
      const appliedObj = {
        no: activeCore.no,
        iid: activeCore.iid,
        name: activeCore.name,
        icon: activeCore.icon || `I_${activeCore.partCode || '611684'}.png`,
        partCode: activeCore.partCode,
        gradeNum: activeCore.gradeNum,
        gradeStr: activeCore.gradeStr,
        category: activeCore.category,
        effectsText: activeCore.effectsText,
        slots: activeCore.slots ? activeCore.slots.map(s => ({ ...s })) : [],
        stats: { ...currentStatValues }
      };
      if (typeof onApplyCallback === 'function') {
        onApplyCallback(appliedObj);
      }
      modal.classList.remove('active');
    };

    btnRemove.onclick = () => {
      if (typeof onApplyCallback === 'function') {
        onApplyCallback(null);
      }
      modal.classList.remove('active');
    };

    btnCancel.onclick = () => modal.classList.remove('active');
    btnClose.onclick = () => modal.classList.remove('active');

    // モーダルを開いて初期描画実行
    searchInput.value = '';
    gradeFilter.value = '';
    catFilter.value = '';
    applyFilterAndSync();
    modal.classList.add('active');
  }

  function openMannequinModal() {
    const modal = document.getElementById('mannequinModal');
    if (!modal) return;
    renderMannequinList();
    modal.classList.add('active');
  }

  function closeMannequinModal() {
    const modal = document.getElementById('mannequinModal');
    if (modal) modal.classList.remove('active');
  }

  function renderMannequinList() {
    renderBoostMannequinPresets();
    const container = document.getElementById('mannequinListContainer');
    if (!container) return;

    let html = '';
    for (let i = 0; i < 5; i++) {
      const set = state.mannequinSets[i];
      const slotNum = i + 1;

      if (set) {
        // 登録済みスロット
        const equipPreviews = Object.keys(SLOTS).map(slotKey => {
          const itemId = set.equips ? set.equips[slotKey] : null;
          const item = itemId ? state.itemMap.get(itemId) : null;
          const rf = set.reinforces ? (set.reinforces[slotKey] || 0) : 0;
          if (item) {
            const iconSrc = item.icon ? `assets/images/icons/${item.icon}` : `assets/images/ui/${SLOTS[slotKey].emptyIcon}`;
            return `
              <div class="mannequin-mini-icon" title="${SLOTS[slotKey].name}: ${item.name}${rf > 0 ? ` (+${rf})` : ''}">
                <img data-local-asset="${iconSrc}" alt="${item.name}">
                ${rf > 0 ? `<span class="rf-badge">${rf}</span>` : ''}
              </div>
            `;
          } else {
            return `
              <div class="mannequin-mini-icon" style="opacity: 0.35;" title="${SLOTS[slotKey].name}: 未装備">
                <img data-local-asset="assets/images/ui/${SLOTS[slotKey].emptyIcon}" alt="空">
              </div>
            `;
          }
        }).join('');

        html += `
          <div class="mannequin-slot-row" data-index="${i}">
            <div class="mannequin-slot-left">
              <div class="mannequin-slot-num">${slotNum}</div>
              <div class="mannequin-slot-info">
                <div class="mannequin-slot-title">
                  <span>${set.name || `マネキン ${slotNum}`}</span>
                </div>
                <div class="mannequin-slot-date">登録日時: ${set.date || '---'}</div>
                <div class="mannequin-equip-preview">
                  ${equipPreviews}
                </div>
              </div>
            </div>
            <div class="mannequin-slot-actions">
              <button type="button" class="btn-mannequin-apply" data-action="apply" data-index="${i}">着替える</button>
              <button type="button" class="btn-mannequin-save" data-action="overwrite" data-index="${i}">上書保存</button>
              <button type="button" class="btn-mannequin-delete" data-action="delete" data-index="${i}">削除</button>
            </div>
          </div>
        `;
      } else {
        // 未登録（空き）スロット
        html += `
          <div class="mannequin-slot-row is-empty" data-index="${i}">
            <div class="mannequin-slot-left">
              <div class="mannequin-slot-num" style="background: #94a3b8;">${slotNum}</div>
              <div class="mannequin-slot-info">
                <div class="mannequin-slot-title" style="color: var(--archive-muted);">
                  マネキン ${slotNum} (空きスロット)
                </div>
                <div class="mannequin-slot-date">現在の装備をマイセットとして登録できます</div>
              </div>
            </div>
            <div class="mannequin-slot-actions">
              <button type="button" class="btn-mannequin-save" data-action="save" data-index="${i}">＋ 現在の装備を登録</button>
            </div>
          </div>
        `;
      }
    }

    container.innerHTML = html;

    // イベントバインド
    container.querySelectorAll('button[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        const idx = Number(btn.dataset.index);

        if (action === 'apply') {
          applyMannequinSet(idx);
        } else if (action === 'save' || action === 'overwrite') {
          saveCurrentToMannequin(idx);
        } else if (action === 'delete') {
          deleteMannequinSet(idx);
        }
      });
    });
  }

  function saveCurrentToMannequin(slotIdx) {
    const slotNum = slotIdx + 1;
    const defaultName = `マイセット ${slotNum}`;
    const customName = prompt(`マネキン${slotNum}のセット名を入力してください:`, (state.mannequinSets[slotIdx] && state.mannequinSets[slotIdx].name) || defaultName);
    if (customName === null) return; // キャンセル

    const equips = {};
    Object.keys(SLOTS).forEach(slotKey => {
      equips[slotKey] = state.currentEquip[slotKey] ? state.currentEquip[slotKey].id : null;
    });

    const now = new Date();
    const dateStr = `${now.getFullYear()}/${(now.getMonth()+1).toString().padStart(2,'0')}/${now.getDate().toString().padStart(2,'0')} ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;

    state.mannequinSets[slotIdx] = {
      name: customName.trim() || defaultName,
      date: dateStr,
      equips: equips,
      reinforces: { ...state.reinforce },
      specialCores: JSON.parse(JSON.stringify(state.specialCore)),
      avatarEquip: { ...state.avatarEquip },
      slate: window.ChocSlate?.normalize(state.slate),
      boostPlan: window.ChocBoost?.normalize(state.boostPlan) || [],
      boostSettings: window.ChocBoost?.normalizeSettings?.(state.boostSettings) || {mode: 'equipment', manual: null},
      character: window.ChocBoost?.capture(state),
    };

    saveMannequinSetsToStorage();
    renderMannequinList();
    updateMessageBar(`マネキン${slotNum}に現在の装備セット「${customName.trim() || defaultName}」を登録しました`);
  }

  function renderBoostMannequinPresets() {
    const section = document.getElementById('boostMannequinPresets');
    const list = document.getElementById('boostMannequinPresetList');
    if (!section || !list) return;
    const data = window.CHOC_BOOST_MANNEQUIN_PRESETS;
    const presets = Array.isArray(data?.presets) ? data.presets : [];
    section.hidden = presets.length === 0;
    list.replaceChildren();
    const create = (tag, text, className) => {
      const element = document.createElement(tag);
      if (text !== undefined) element.textContent = text;
      if (className) element.className = className;
      return element;
    };
    const appendNotes = (target, values) => {
      for (const value of Array.isArray(values) ? values : [values]) {
        if (typeof value === 'string' && value) target.append(create('p', value));
      }
    };
    const common = document.getElementById('boostMannequinPresetScope');
    if (common) {
      common.replaceChildren();
      appendNotes(common, data?.scope);
      appendNotes(common, data?.limitations);
    }
    for (const preset of presets) {
      const target = String(preset.target || '').toUpperCase();
      const card = create('article', undefined, 'boost-mannequin-preset');
      card.dataset.preset = String(preset.id);
      const heading = create('div', undefined, 'boost-preset-heading');
      heading.append(create('h4', preset.label || preset.name || `${target} 探索結果`));
      if (Number.isFinite(preset.score)) heading.append(create('strong', `${target} ${preset.score.toLocaleString()}`, 'boost-preset-score'));
      card.append(heading);
      const character = preset.character;
      if (character) card.append(create('p', `${character.job?.name || ''} ${character.charGender || ''} Lv.${character.charLevel || 99}`, 'boost-preset-character'));
      const equipment = create('div', undefined, 'mannequin-equip-preview');
      const detail = create('details', undefined, 'boost-preset-detail');
      detail.append(create('summary', '装備・使用順・探索条件'));
      const equipmentList = create('ul');
      let missing = false;
      for (const slot of Object.keys(SLOTS)) {
        const id = preset.equips?.[slot], item = id ? state.itemMap.get(Number(id)) : null;
        const level = preset.reinforces?.[slot] || 0;
        if (id && !item) missing = true;
        const box = create('div', undefined, 'mannequin-mini-icon');
        const name = item?.name || (id ? '装備データなし' : '未装備');
        box.title = `${SLOTS[slot].name}: ${name}${level ? ` (+${level})` : ''}`;
        const image = create('img');
        image.src = item?.icon ? `assets/images/icons/${item.icon}` : `assets/images/ui/${SLOTS[slot].emptyIcon}`;
        image.alt = name;
        box.append(image);
        if (level) box.append(create('span', String(level), 'rf-badge'));
        equipment.append(box);
        equipmentList.append(create('li', box.title));
      }
      card.append(equipment);
      detail.append(equipmentList);
      if (character?.charStats) detail.append(create('p', '素の能力：' + ['pow','int','spd','vit','luk'].map(k => `${k.toUpperCase()} ${character.charStats[k]}`).join(' / ')));
      const supplements = create('ul');
      for (const slot of Object.keys(SLOTS)) {
        const sub = state.itemMap.get(Number(character?.subEquip?.[slot]));
        const core = preset.specialCores?.[slot];
        if (sub) supplements.append(create('li', `サブ ${SLOTS[slot].name}: ${sub.name} (+${character?.subReinforce?.[slot] || 0})`));
        if (core?.name) supplements.append(create('li', `コア ${SLOTS[slot].name}: ${core.name}（${core.effectsText || ''}）`));
      }
      const board = window.ChocSlate?.boards.get(Number(preset.slate?.boardId));
      if (board) supplements.append(create('li', `石板: ${board.name} ／ ` + Object.values(preset.slate.gems || {}).map(id => window.ChocSlate.gems.get(Number(id))?.name || '').join('・')));
      detail.append(supplements);
      const avatarList = create('ul');
      for (const [part, id] of Object.entries(preset.avatarEquip || {})) {
        const option = window.CHOC_AVATAR_PARTS_DATA?.[part]?.find(o => o.id === id);
        if (option && !id.endsWith('_none')) avatarList.append(create('li', `アバター ${part}: ${option.label || option.name}`));
      }
      detail.append(avatarList);
      if (preset.activeSets?.final?.length) appendNotes(detail, preset.activeSets.final.map(s => `${s.name} ${s.label}：${s.applied ? '公式告知の参考値を反映' : '効果量未確認・未加算'}`));
      const actions = create('ol');
      for (const step of preset.boostPlan || []) {
        const entry = (step.kind === 'skill' ? window.ChocBoost?.skills : window.ChocBoost?.items)?.get(Number(step.id));
        const removalGroup = ({special:'特殊効果',scroll:'巻物',transfer:'缶・シール',scraper:'ブラッドスクレイパー'}[step.group] || String(step.group || '').replace('vitamin:', 'ビタ ').replace('liquid:', 'リキッド '));
        const label = entry?.name || (step.kind === 'remove' ? `${removalGroup}を解除` : step.kind === 'input' ? '装備・能力値を変更' : '未対応の手順');
        const changed = Object.keys(SLOTS).filter(slot => Number(step.context?.equips?.[slot] || 0) !== Number(preset.equips?.[slot] || 0));
        const useEquipment = changed.map(slot => `${SLOTS[slot].name}: ${state.itemMap.get(Number(step.context.equips[slot]))?.name || '未装備'}`).join(' ／ ');
        actions.append(create('li', `${label}${useEquipment ? `（使用時に持ち替え：${useEquipment}）` : '（本構成の装備で使用）'}`));
      }
      detail.append(actions);
      appendNotes(detail, preset.scope);
      appendNotes(detail, preset.limitations);
      const apply = create('button', 'この構成に着替える', 'btn-mannequin-apply');
      apply.type = 'button';
      apply.dataset.presetId = String(preset.id);
      apply.disabled = missing;
      apply.addEventListener('click', () => applyBoostMannequinPreset(preset.id));
      if (missing) card.append(create('p', '装備データが不足しているため読み込めません。', 'boost-notice'));
      card.append(detail, apply);
      list.append(card);
    }
  }

  function applyBoostMannequinPreset(id) {
    const preset = window.CHOC_BOOST_MANNEQUIN_PRESETS?.presets?.find(p => String(p.id) === String(id));
    if (!preset || Object.values(preset.equips || {}).some(itemId => itemId && !state.itemMap.has(Number(itemId)))) return;
    // Presets stay separate from the user's five saved slots. Applying one only
    // changes the current character, as applying an ordinary mannequin does.
    applyMannequinData(JSON.parse(JSON.stringify(preset)), `初期マネキン「${preset.label || preset.name || id}」を読み込みました`);
  }

  function applyMannequinSet(slotIdx) {
    const set = state.mannequinSets[slotIdx];
    if (!set) return;
    applyMannequinData(set, `マネキン${slotIdx + 1}「${set.name}」の装備に着替えました！`);
  }

  function applyMannequinData(set, message) {
    if (window.ChocDopingUI?.applyMannequin(set)) {
      renderInventory();
      if (state.selectedItem) renderPopup(state.selectedItem);
      saveState();
      updateMessageBar('選択中のドーピングタブへマネキンのメイン・サブ装備を反映しました');
      closeMannequinModal();
      return;
    }
    window.ChocDopingUI?.leave();

    // New sets retain the character and sub-equipment used for the sequence.
    // Legacy sets without this field keep the currently selected character.
    if (set.character) window.ChocBoost?.restoreCharacter(state, set.character);
    state.boostPlan = window.ChocBoost?.normalize(set.boostPlan) || [];
    state.boostSettings = window.ChocBoost?.normalizeSettings?.(set.boostSettings) || {mode: 'equipment', manual: null};

    // 装備復元
    Object.keys(SLOTS).forEach(slotKey => {
      const itemId = set.equips ? set.equips[slotKey] : null;
      state.currentEquip[slotKey] = itemId ? state.itemMap.get(itemId) || null : null;
      state.reinforce[slotKey] = set.reinforces ? (set.reinforces[slotKey] || 0) : 0;
      state.specialCore[slotKey] = JSON.parse(JSON.stringify(set.specialCores?.[slotKey] || ''));
    });

    state.slate = window.ChocSlate?.normalize(set.slate) || { boardId: null, gems: {} };
    if (set.avatarEquip) {
      state.avatarEquip = { ...set.avatarEquip };
    }
    repairAvatarSelection();

    renderSimulator();
    renderInventory();
    if (state.selectedItem) renderPopup(state.selectedItem);
    if (window.avatarRenderer) window.avatarRenderer.update();
    saveState();

    updateMessageBar(message);
    closeMannequinModal();
  }

  function deleteMannequinSet(slotIdx) {
    if (!confirm(`マネキン${slotIdx + 1}の登録を解除しますか？`)) return;
    state.mannequinSets[slotIdx] = null;
    saveMannequinSetsToStorage();
    renderMannequinList();
    updateMessageBar(`マネキン${slotIdx + 1}の登録を削除しました`);
  }

  function saveCurrentToNextAvailableMannequin() {
    const emptyIdx = state.mannequinSets.findIndex(s => s === null);
    if (emptyIdx === -1) {
      alert('すべてのマネキン枠（5枠）が使用されています。\n既存の枠を上書きしてください。');
      return;
    }
    saveCurrentToMannequin(emptyIdx);
  }

  // =============================================================
  // OFFICIAL CHOCOTTO SALON SYSTEM (ヘアサロン & ビューティサロン)
  // =============================================================
  const salonState = {
    mainTab: 'hair',    // 'hair' (髪型リスト) or 'face' (メイクリスト)
    subTab: 'normal',   // 'normal' (通常) or 'special' (専用)
  };

  function bindAppearanceControls() {
    const toggle = document.getElementById('avatarViewToggle');
    const panel = document.getElementById('avatarViewControls');
    if (!toggle || !panel) return;
    toggle.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      toggle.setAttribute('aria-expanded', String(!panel.hidden));
      if (!panel.hidden) panel.querySelector('input[name="avatarMotion"]:checked').focus();
    });
    panel.addEventListener('change', event => {
      if (event.target.name === 'avatarMotion') window.avatarRenderer?.setMotion(event.target.value);
    });
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeAppearanceControls();
        toggle.focus();
      }
    });
    window.CharacterBackdrops?.bind(document.getElementById('avatarBackdrop'),
      document.getElementById('avatarSurface'), document.getElementById('avatarBackdropSearch'),
      document.getElementById('avatarBackdropNotice'));
    window.PhotoStudio?.bind(() => avatarParams({...state.currentEquip, ...coord.equips}, 'stand'));
  }

  function closeAppearanceControls() {
    const panel = document.getElementById('avatarViewControls');
    if (panel) panel.hidden = true;
    document.getElementById('avatarViewToggle')?.setAttribute('aria-expanded', 'false');
  }

  function openCharmakeModal() {
    const modal = document.getElementById('charmakeModal');
    if (!modal) return;
    closeAppearanceControls();
    document.getElementById('salonGender').value = state.charGender;
    renderSalonList();
    modal.classList.add('active');
    modal.querySelector('.salon-main-tab.active')?.focus();
  }

  function closeCharmakeModal() {
    document.getElementById('charmakeModal')?.classList.remove('active');
    document.getElementById('genderToggleBtn')?.focus();
  }

  function renderSalonList() {
    const listContainer = document.getElementById('salonListContainer');
    if (!listContainer) return;

    const master = window.CHOC_CHARMAKE_DATA;
    if (!master) return;

    const gKey = state.charGender === '♀' ? 'female' : 'male';
    const genderData = master[gKey];
    if (!genderData) return;

    // 1. Update Title and Active Tabs
    const titleEl = document.getElementById('salonTitleText');
    if (titleEl) {
      titleEl.textContent = salonState.mainTab === 'hair' ? 'HairList' : 'MakeList';
    }

    const tabHair = document.getElementById('salonTabHair');
    const tabFace = document.getElementById('salonTabFace');
    if (tabHair && tabFace) {
      tabHair.classList.toggle('active', salonState.mainTab === 'hair');
      tabFace.classList.toggle('active', salonState.mainTab === 'face');
    }

    const subNormal = document.getElementById('salonSubTabNormal');
    const subSpecial = document.getElementById('salonSubTabSpecial');
    if (subNormal && subSpecial) {
      subNormal.classList.toggle('active', salonState.subTab === 'normal');
      subSpecial.classList.toggle('active', salonState.subTab === 'special');
    }

    // 2. Fetch list items for current category and tab
    const items = (genderData[salonState.mainTab] && genderData[salonState.mainTab][salonState.subTab]) || [];

    // Current equipped ID
    const currentEquipId = salonState.mainTab === 'hair' ? state.charHair : state.charFace;

    // 3. Render Items
    let html = '';
    items.forEach(style => {
      const isHair = (salonState.mainTab === 'hair');
      const frameClass = isHair ? 'hair-frame' : 'mirror-frame';

      // Check if current style owns the equipped color
      const hasEquippedColor = style.colors.some(c => c.id === currentEquipId);

      // Swatches HTML (右方向に色の配色を表示)
      let initialThumb = style.colors[0] ? style.colors[0].preview : '';
      const swatchesHtml = style.colors.map((c, cIdx) => {
        // If this style has the equipped color, check that specific color.
        // Otherwise, if none equipped in this style, default-check the first color.
        const isSelected = hasEquippedColor ? (c.id === currentEquipId) : (cIdx === 0);
        if (isSelected && c.preview) {
          initialThumb = c.preview;
        }
        return `
          <div class="salon-swatch-box ${isSelected ? 'selected' : ''}"
               data-style-id="${style.id}"
               data-color-id="${c.id}"
               data-color-name="${c.name || 'カラー ' + (cIdx+1)}"
               data-style-name="${style.name}"
               data-preview="${c.preview || ''}"
               title="${style.name} - ${c.name || 'カラー ' + (cIdx+1)} (${c.id})"
               style="background-color: ${c.color};">
            ${isSelected ? '<span class="salon-swatch-check">✔</span>' : ''}
          </div>
        `;
      }).join('');

      html += `
        <div class="salon-item-card" data-style-id="${style.id}">
          <!-- Left: Preview Frame -->
          <div class="salon-thumb-wrapper">
            <span class="salon-thumb-p-badge">℗</span>
            <div class="salon-thumb-frame ${frameClass}">
              <img data-local-asset="${initialThumb || style.preview}" alt="${style.name}" id="preview_${style.id}">
            </div>
          </div>

          <!-- Center: Title & Horizontal Color Swatches -->
          <div class="salon-item-center">
            <div class="salon-item-title-box">
              <span class="salon-item-title-text">${style.name}</span>
            </div>
            <div class="salon-swatches-row" data-style-id="${style.id}">
              ${swatchesHtml}
            </div>
          </div>

          <!-- Right: OK Capsule Button (値段表記はユーザー指示により削除) -->
          <div class="salon-item-right">
            <button type="button" class="btn-salon-ok" data-style-id="${style.id}" data-style-name="${style.name}">OK</button>
          </div>
        </div>
      `;
    });

    listContainer.innerHTML = html || '<div style="padding: 24px; text-align: center; color: var(--archive-muted); font-weight: bold;">該当するアイテムがありません</div>';

    // 4. Update Current Info Footer
    updateSalonCurrentInfo();

    // 5. Bind Swatch Click Events (即時カラー変更 & アバターリアルタイム反映 & 左画像反映)
    listContainer.querySelectorAll('.salon-swatch-box').forEach(swatch => {
      swatch.addEventListener('click', () => {
        const styleId = swatch.dataset.styleId;
        const colorId = swatch.dataset.colorId;
        const styleName = swatch.dataset.styleName;
        const colorName = swatch.dataset.colorName;
        const previewUrl = swatch.dataset.preview;

        // 1. Update left preview thumbnail image
        const card = swatch.closest('.salon-item-card');
        if (card && previewUrl) {
          const thumbImg = card.querySelector('.salon-thumb-frame img');
          if (thumbImg) {
            thumbImg.src = previewUrl;
          }
        }

        // 2. Update selected state in swatches row
        const row = listContainer.querySelector(`.salon-swatches-row[data-style-id="${styleId}"]`);
        if (row) {
          row.querySelectorAll('.salon-swatch-box').forEach(b => {
            b.classList.remove('selected');
            const check = b.querySelector('.salon-swatch-check');
            if (check) check.remove();
          });
          swatch.classList.add('selected');
          swatch.insertAdjacentHTML('beforeend', '<span class="salon-swatch-check">✔</span>');
        }

        // 3. Apply immediately to main avatar
        if (salonState.mainTab === 'hair') {
          state.charHair = colorId;
          updateMessageBar(`ヘアスタイルを「${styleName} (${colorName})」に変更しました`);
        } else {
          state.charFace = colorId;
          updateMessageBar(`メイクを「${styleName} (${colorName})」に変更しました`);
        }

        if (window.avatarRenderer) {
          window.avatarRenderer.update();
        }
        saveState();
        updateSalonCurrentInfo();
      });
    });


    // 6. Bind OK Button Click Events
    listContainer.querySelectorAll('.btn-salon-ok').forEach(btn => {
      btn.addEventListener('click', () => {
        const styleId = btn.dataset.styleId;
        const styleName = btn.dataset.styleName;
        const card = btn.closest('.salon-item-card');
        const selSwatch = card ? (card.querySelector('.salon-swatch-box.selected') || card.querySelector('.salon-swatch-box')) : null;
        if (!selSwatch) return;

        const chosenColorId = selSwatch.dataset.colorId;
        const chosenColorName = selSwatch.dataset.colorName || '';

        if (salonState.mainTab === 'hair') {
          state.charHair = chosenColorId;
          updateMessageBar(`ヘアスタイルを「${styleName} (${chosenColorName})」に決定しました！`);
        } else {
          state.charFace = chosenColorId;
          updateMessageBar(`メイクを「${styleName} (${chosenColorName})」に決定しました！`);
        }

        if (window.avatarRenderer) {
          window.avatarRenderer.update();
        }
        saveState();

        closeCharmakeModal();
      });
    });
  }

  function updateSalonCurrentInfo() {
    const infoEl = document.getElementById('salonCurrentInfoText');
    if (!infoEl) return;
    const curId = salonState.mainTab === 'hair' ? state.charHair : state.charFace;
    const label = salonState.mainTab === 'hair' ? 'ヘアスタイル' : 'メイク';
    infoEl.textContent = `現在の${label}: タイプ ${curId}`;
  }

  // Bind Salon Tab Navigation Buttons
  const tabHairBtn = document.getElementById('salonTabHair');
  if (tabHairBtn) {
    tabHairBtn.addEventListener('click', () => {
      salonState.mainTab = 'hair';
      renderSalonList();
    });
  }

  const tabFaceBtn = document.getElementById('salonTabFace');
  if (tabFaceBtn) {
    tabFaceBtn.addEventListener('click', () => {
      salonState.mainTab = 'face';
      renderSalonList();
    });
  }

  const subNormalBtn = document.getElementById('salonSubTabNormal');
  if (subNormalBtn) {
    subNormalBtn.addEventListener('click', () => {
      salonState.subTab = 'normal';
      renderSalonList();
    });
  }

  const subSpecialBtn = document.getElementById('salonSubTabSpecial');
  if (subSpecialBtn) {
    subSpecialBtn.addEventListener('click', () => {
      salonState.subTab = 'special';
      renderSalonList();
    });
  }

  // Reset Button
  const btnResetCharmake = document.getElementById('btnResetCharmake');
  if (btnResetCharmake) {
    btnResetCharmake.addEventListener('click', () => {
      state.charHair = '001';
      state.charFace = '001';
      if (window.avatarRenderer) {
        window.avatarRenderer.update();
      }
      saveState();
      renderSalonList();
      updateMessageBar('ヘアスタイルとメイクを初期状態にリセットしました');
    });
  }

  // Close Buttons
  const btnDoneCharmake = document.getElementById('btnDoneCharmake');
  const btnCloseModal = document.getElementById('charmakeCloseBtn');
  const modalCharmake = document.getElementById('charmakeModal');
  if (modalCharmake) {
    btnDoneCharmake?.addEventListener('click', closeCharmakeModal);
    btnCloseModal?.addEventListener('click', closeCharmakeModal);
    modalCharmake.addEventListener('click', event => {
      if (event.target === modalCharmake) closeCharmakeModal();
    });
    modalCharmake.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeCharmakeModal();
    });
  }

  // Open Master Data Modal
  function openMasterDataModal(defaultTab = 'tabReinforce') {
    const modal = document.getElementById('masterDataModal');
    if (!modal) return;

    renderMasterReinforceTables();
    renderMasterJobsTable();

    // switch to default tab if specified
    const tabBtn = modal.querySelector(`.master-tab-btn[data-tab="${defaultTab}"]`);
    if (tabBtn) tabBtn.click();

    modal.classList.add('active');
  }

  function renderMasterReinforceTables() {
    const master = window.CHOC_JOB_REINFORCE_DATA;
    if (!master || !master.reinforce) return;

    const tblWeapon = document.getElementById('tblReinforceWeapon');
    if (tblWeapon && master.reinforce['101']) {
      const rows = master.reinforce['101'].rows || [];
      tblWeapon.innerHTML = `
        <thead>
          <tr><th>錬成Lv</th><th>上昇値 (ATK)</th><th>成功確率</th></tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td><strong>Lv ${r.level}</strong></td>
              <td style="color: #ea580c; font-weight: 800;">+${r.value}</td>
              <td>${(r.rate_permille / 10).toFixed(1)}%</td>
            </tr>
          `).join('')}
        </tbody>
      `;
    }

    const tblArmor = document.getElementById('tblReinforceArmor');
    if (tblArmor && master.reinforce['102']) {
      const rows = master.reinforce['102'].rows || [];
      tblArmor.innerHTML = `
        <thead>
          <tr><th>錬成Lv</th><th>上昇値 (DEF)</th><th>成功確率</th></tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td><strong>Lv ${r.level}</strong></td>
              <td style="color: #0284c7; font-weight: 800;">+${r.value}</td>
              <td>${(r.rate_permille / 10).toFixed(1)}%</td>
            </tr>
          `).join('')}
        </tbody>
      `;
    }
  }

  function renderMasterJobsTable() {
    const master = window.CHOC_JOB_REINFORCE_DATA;
    const tbl = document.getElementById('tblJobsMaster');
    if (!tbl || !master || !master.jobs) return;

    tbl.innerHTML = `
      <thead>
        <tr><th>JobID</th><th>職業区分</th><th>職業名</th></tr>
      </thead>
      <tbody>
        ${master.jobs.map(j => {
          let rankBadge = `<span style="background: #e2e8f0; color: var(--archive-muted); padding: 2px 6px; border-radius: 4px; font-size: 0.7rem;">基本職</span>`;
          if (j.rank === 1) rankBadge = `<span style="background: #dbeafe; color: #1e40af; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem;">1次職</span>`;
          if (j.rank === 2) rankBadge = `<span style="background: #fef3c7; color: #92400e; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem;">2次職</span>`;
          if (j.rank === 3) rankBadge = `<span style="background: #f3e8ff; color: #6b21a8; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem;">3次職</span>`;
          if (j.rank === 4) rankBadge = `<span style="background: #fee2e2; color: #991b1b; padding: 2px 6px; border-radius: 4px; font-size: 0.7rem; font-weight: 800;">4次職</span>`;
          return `
            <tr>
              <td><code>${j.id}</code></td>
              <td>${rankBadge}</td>
              <td><strong>${j.name}</strong></td>
            </tr>
          `;
        }).join('')}
      </tbody>
    `;
  }

  // Apply Filters & Search
  function applyFilters() {
    let items = state.allEquipment;
    if (state.activeCharTab === 'coord') items = items.filter(isCoordItem);

    // 1. Part filter (CORRECTED: item.type instead of item.item_type)
    if (state.activePart > 0) {
      items = items.filter(item => item.type === state.activePart);
    }

    // 2. Keyword Search (Normalized: handles Hiragana, Katakana, Roman, partial match)
    if (state.searchQuery) {
      const q = normalizeText(state.searchQuery);
      items = items.filter(item => item._normSearch && item._normSearch.includes(q));
    }

    // 3. Sort
    items = sortItems(items, state.sortBy, state.sortDesc);

    state.filteredItems = items;
    renderInventory();
  }

  // Sort items (全ステータス完全対応)
  function sortItems(items, key, desc) {
    const sorted = [...items];
    sorted.sort((a, b) => {
      // 1. 五十音順 (あいうえお順)
      if (key === 'name') {
        const res = a.name.localeCompare(b.name, 'ja');
        return desc ? res : -res;
      }
      // 2. Lv 昇順 (低い順: Lv1 -> Lv99)
      if (key === 'lv_asc') {
        const la = a.lv || 0;
        const lb = b.lv || 0;
        if (la !== lb) return la - lb;
        return a.id - b.id;
      }
      // 3. 新着・ID順 (ID降順)
      if (key === 'id') {
        return b.id - a.id;
      }
      // 4. 全ステータス数値ソート (atk, def, mat, mdf, pow, int, spd, vit, luk, hp, mp, mov, capture, exp, lv)
      const va = (a[key] !== undefined && a[key] !== null) ? Number(a[key]) : 0;
      const vb = (b[key] !== undefined && b[key] !== null) ? Number(b[key]) : 0;
      if (va !== vb) {
        return desc ? vb - va : va - vb;
      }
      // 同値の場合: Lv降順 -> ID降順で安定ソート
      const la = a.lv || 0;
      const lb = b.lv || 0;
      if (la !== lb) return lb - la;
      return b.id - a.id;
    });
    return sorted;
  }

  // Render Inventory (5x4 Grid = 20 slots)
  function renderInventory() {
    const container = document.getElementById('inventorySlotsGrid');
    const ratioDisp = document.getElementById('inventoryCountRatio');
    const pageDisp = document.getElementById('invPageDisplay');
    const btnPrev = document.getElementById('btnInvPrevPage');
    const btnNext = document.getElementById('btnInvNextPage');
    if (!container) return;

    const totalCount = state.filteredItems.length;
    const totalPages = Math.ceil(totalCount / state.pageSize) || 1;
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    if (state.currentPage < 1) state.currentPage = 1;

    // Ratio display
    if (ratioDisp) {
      ratioDisp.textContent = `${totalCount.toLocaleString()} 点`;
    }
    if (pageDisp) {
      pageDisp.textContent = `${state.currentPage} / ${totalPages}`;
    }
    if (btnPrev) btnPrev.disabled = state.currentPage <= 1;
    if (btnNext) btnNext.disabled = state.currentPage >= totalPages;

    const start = (state.currentPage - 1) * state.pageSize;
    const end = start + state.pageSize;
    const pageItems = state.filteredItems.slice(start, end);

    const isSubTab = state.activeCharTab === 'sub';
    const targetEquip = state.activeCharTab === 'coord' ? coord.equips : isSubTab ? state.subEquip : state.currentEquip;
    const equippedIds = new Set(
      Object.values(targetEquip)
        .filter(Boolean)
        .map(i => i.id)
    );

    let html = '';
    // Render 20 slots (5x4)
    for (let i = 0; i < state.pageSize; i++) {
      const item = pageItems[i];
      if (item) {
        const isEquipped = equippedIds.has(item.id);
        const isSelected = state.selectedItem && state.selectedItem.id === item.id;
        const iconSrc = item.icon ? `assets/images/icons/${item.icon}` : 'assets/images/ui/game/Equip_Hand.png';


        // ソート対象ステータスの数値をツールチップに付与
        let statTip = '';
        const sortLabels = {
          atk: 'ATK', def: 'DEF', mat: 'MAT', mdf: 'MDF',
          pow: 'POW', int: 'INT', spd: 'SPD', vit: 'VIT', luk: 'LUK',
          hp: 'HP', mp: 'SP', mov: 'MOV', capture: '捕獲率', exp: 'EXP'
        };
        if (state.sortBy && sortLabels[state.sortBy]) {
          const val = item[state.sortBy];
          if (val !== undefined && val !== 0) {
            const unit = (state.sortBy === 'capture' || state.sortBy === 'exp') ? '%' : '';
            statTip = ` [${sortLabels[state.sortBy]}+${val}${unit}]`;
          }
        }

        html += `
          <div class="inv-slot ${isEquipped ? 'equipped' : ''} ${isSelected ? 'selected' : ''}" data-id="${item.id}" title="${item.name} (${item.part}) Lv${item.lv || 1}${statTip}">
            <img class="inv-slot-icon" data-local-asset="${iconSrc}" loading="lazy" alt="${item.name}">
            <span class="inv-slot-qty">x1</span>
          </div>
        `;
      } else {
        // Empty slot
        html += `<div class="inv-slot empty"></div>`;
      }
    }

    container.innerHTML = html;

    // Icons select details only; equipping/removal uses explicit action buttons.
    container.querySelectorAll('.inv-slot[data-id]').forEach(slotEl => {
      slotEl.addEventListener('click', () => {
        const itemId = Number(slotEl.dataset.id);
        selectItemForPopup(state.itemMap.get(itemId));
      });
    });
  }

  // A single selection path for Item, Character and Sub equipment icons.
  // Keep filters/page and all equipped items intact when inspecting details.
  function selectItemForPopup(item) {
    if (!item) return;
    state.selectedItem = item;
    document.querySelectorAll('#inventorySlotsGrid .inv-slot[data-id]').forEach(slot => {
      slot.classList.toggle('selected', Number(slot.dataset.id) === item.id);
    });
    renderPopup(item);
  }

  function refreshCoord() {
    renderMainSlots();
    renderInventory();
    if (state.selectedItem) renderPopup(state.selectedItem);
    document.getElementById('coordClear').disabled = Object.keys(coord.equips).length === 0;
    window.avatarRenderer?.update();
    saveCoord();
  }

  function renderCoordPopup(body, item) {
    const equipped = coord.equips[item.slot]?.id === item.id;
    body.innerHTML = `
      <div class="popup-item-header"></div>
      <div class="popup-main-info"><div class="popup-icon-frame"><img alt=""></div></div>
      <div class="popup-part-line"></div>
      <div class="popup-actions-row"><button type="button" class="btn-popup-equip" id="btnPopupEquipAction"></button></div>
    `;
    body.querySelector('.popup-item-header').textContent = item.name;
    body.querySelector('img').src = item.icon ? `assets/images/icons/${item.icon}` : 'assets/images/ui/game/Equip_Hand.png';
    body.querySelector('.popup-part-line').textContent = item.part;
    const action = body.querySelector('button');
    action.textContent = equipped ? '試着を外す' : '試着する';
    action.addEventListener('click', () => toggleEquipItem(item.id));
  }

  // Render Pop-up Window (公式ツールチップ完全再現 + 錬成Lv・特殊コア選択)
  function renderPopup(item) {
    const body = document.getElementById('popupBody');
    if (!body || !item) return;
    if (state.activeCharTab === 'coord') {
      if (isCoordItem(item)) renderCoordPopup(body, item);
      else body.replaceChildren();
      return;
    }

    const iconSrc = item.icon ? `assets/images/icons/${item.icon}` : 'assets/images/ui/game/Equip_Hand.png';
    const isSubTab = state.activeCharTab === 'sub';
    const isEquippedInMain = state.currentEquip[item.slot] && state.currentEquip[item.slot].id === item.id;
    const isEquippedInSub = state.subEquip[item.slot] && state.subEquip[item.slot].id === item.id;
    const isEquipped = isSubTab ? isEquippedInSub : isEquippedInMain;
    const currentSlotKey = item.slot;
    const popupKey = `${state.activeCharTab}:${item.id}`;
    if (state.popupSelectionKey !== popupKey) {
      state.popupSelectionKey = popupKey;
      state.pendingPopupReinforce = 20;
      state.pendingPopupCore = undefined;
    }
    const refineState = isSubTab ? state.subReinforce : state.reinforce;
    const curRf = isEquipped ? (refineState[currentSlotKey] || 0) : state.pendingPopupReinforce;
    let curCore = (!isSubTab && isEquippedInMain) ? (state.specialCore[currentSlotKey] || null) : (state.pendingPopupCore || null);
    // マスターデータから slots 定義を自動補完 (古い保存データや文字列からの復元互換性)
    if (curCore) {
      if (typeof curCore === 'string' && curCore.trim()) {
        const found = (window.CHOCORTO_SPECIAL_CORES_DATA || []).find(c => c.name === curCore);
        if (found) {
          curCore = {
            no: found.no,
            iid: found.iid,
            name: found.name,
            icon: found.icon || `I_${found.partCode || '611684'}.png`,
            partCode: found.partCode,
            gradeNum: found.gradeNum,
            gradeStr: found.gradeStr,
            category: found.category,
            effectsText: found.effectsText,
            slots: found.slots || [],
            stats: found.stats ? Object.fromEntries(found.stats.map(s => [s.key, s.default])) : {}
          };
        }
      } else if (typeof curCore === 'object' && curCore.no) {
        const found = (window.CHOCORTO_SPECIAL_CORES_DATA || []).find(c => c.no === curCore.no && c.gradeNum === curCore.gradeNum)
          || (window.CHOCORTO_SPECIAL_CORES_DATA || []).find(c => c.name === curCore.name);
        if (found) {
          if (!curCore.icon) curCore.icon = found.icon || `I_${found.partCode || '611684'}.png`;
          if (!curCore.partCode) curCore.partCode = found.partCode;
          if (!curCore.slots || curCore.slots.length === 0) {
            curCore.slots = found.slots;
          }
        }
      }
    }
    const isWeapon = currentSlotKey === 'weapon';
    const rfType = isWeapon ? 101 : 102;

    // 8-cell status matrix (2 columns x 4 rows)
    const statsList = [];
    if (item.atk) statsList.push({ lbl: 'ATK', val: `+${item.atk}` });
    if (item.def) statsList.push({ lbl: 'DEF', val: `+${item.def}` });
    if (item.mat) statsList.push({ lbl: 'MAT', val: `+${item.mat}` });
    if (item.mdf) statsList.push({ lbl: 'MDF', val: `+${item.mdf}` });
    if (item.hp)  statsList.push({ lbl: 'HP',  val: `+${item.hp}` });
    if (item.mp)  statsList.push({ lbl: 'SP',  val: `+${item.mp}` });
    if (item.pow) statsList.push({ lbl: 'POW', val: `+${item.pow}` });
    if (item.int) statsList.push({ lbl: 'INT', val: `+${item.int}` });
    if (item.spd) statsList.push({ lbl: 'SPD', val: `+${item.spd}` });
    if (item.vit) statsList.push({ lbl: 'VIT', val: `+${item.vit}` });
    if (item.luk) statsList.push({ lbl: 'LUK', val: `+${item.luk}` });
    if (item.mov) statsList.push({ lbl: 'MOV', val: `+${item.mov}` });

    let matrixHtml = '';
    for (let i = 0; i < 8; i++) {
      const st = statsList[i];
      if (st) {
        matrixHtml += `
          <div class="popup-stat-cell">
            <span>${st.lbl}</span>
            <span>${st.val}</span>
          </div>
        `;
      } else {
        matrixHtml += `<div class="popup-stat-cell empty"></div>`;
      }
    }

    // Description text (公式原本通りの説明文を表示。余計な内部IDテキストの付加を排除)
    let descText = (item.desc || '').trim();
    if (!descText) {
      const notes = [];
      if (item.lv) notes.push(`Lv.${item.lv}～`);
      if (item.capture > 0) notes.push(`捕獲率+${item.capture}%`);
      if (item.exp > 0) notes.push(`EXP+${item.exp}%`);
      descText = notes.join('\n') || '追加効果なし';
    }

    // Reinforce options (0 to 20)
    let rfOptionsHtml = '';
    for (let lv = 0; lv <= 20; lv++) {
      const inc = getReinforceValue(rfType, lv);
      const isSel = lv === curRf ? 'selected' : '';
      const bonusStr = lv === 0 ? '錬成なし' : `+${inc} ${isWeapon ? 'ATK' : 'DEF'}`;
      rfOptionsHtml += `<option value="${lv}" ${isSel}>Lv ${lv} (${bonusStr})</option>`;
    }

    // タイトル錬成表記 (例: +10 LUKアバティアA)
    const titleRfPrefix = curRf > 0 ? `+${curRf} ` : '';

    // アイコン枠下部の特殊コアリボンバッジ (例: 0057 Ⅴ / 0018 Ⅰ)
    let coreRibbonHtml = '';
    if (curCore) {
      const noStr = curCore.no ? String(curCore.no).padStart(4, '0') : '0000';
      const gStr = curCore.gradeStr || '';
      coreRibbonHtml = `<div class="popup-icon-core-ribbon">${noStr} ${gStr}</div>`;
    }

    // 特殊コア公式詳細表記セクション (カプセル + コア名 + 条件付きグレー角丸プレート)
    let coreOfficialSectionHtml = '';
    if (curCore) {
      const noStr = curCore.no ? String(curCore.no).padStart(4, '0') : '0000';
      const gStr = curCore.gradeStr || '';

      // 発動条件プレートの生成 (原本忠実再現)
      let platesHtml = '';
      if (curCore.slots && curCore.slots.length > 0) {
        platesHtml = curCore.slots.map(s => {
          let val = (curCore.stats && curCore.stats[s.statKey] !== undefined) ? curCore.stats[s.statKey] : s.default;
          let unit = s.unit || '';
          let statText = '';
          if (s.statLabel.includes('+') || s.statLabel.includes('-')) {
            statText = s.statLabel;
          } else {
            let sign = (val >= 0) ? '+' : '';
            statText = `${s.statLabel}${sign}${val}${unit}`;
          }
          let condHtml = s.condText ? `<div class="popup-core-plate-cond">${s.condText.replace(/\n|\\n/g, '<br>')}</div>` : '';
          return `
            <div class="popup-core-condition-plate">
              <div class="popup-core-plate-stat">${statText}</div>
              ${condHtml}
            </div>
          `;
        }).join('');
      } else {
        platesHtml = `
          <div class="popup-core-condition-plate">
            <div class="popup-core-plate-stat">${curCore.effectsText || '特殊効果付与'}</div>
          </div>
        `;
      }

      coreOfficialSectionHtml = `
        <!-- Game Official Special Core Section -->
        <div class="popup-core-official-section">
          <div class="popup-core-capsule-container">
            <div class="popup-core-capsule-box" id="btnPopupCoreCapsule" title="クリックして特殊コアを変更・調整">
              <img data-local-asset="assets/images/icons/${curCore.icon || 'I_' + (curCore.partCode || '611684') + '.png'}" class="popup-core-original-icon" alt="特殊コアカプセル">
              <span class="popup-core-capsule-no">${noStr}</span>
            </div>
          </div>
          <div class="popup-core-official-name" id="btnPopupCoreName" title="クリックして特殊コアを変更・調整">
            ${curCore.name}
          </div>
        </div>

        <div class="popup-core-official-divider"></div>

        <div class="popup-core-condition-plates-container" style="width: 100%;">
          ${platesHtml}
        </div>

        <div class="popup-core-official-divider"></div>
      `;
    } else {
      coreOfficialSectionHtml = `
        <div class="popup-core-unassigned-row" id="btnPopupOpenCoreModal" title="クリックして特殊コアを装着">
          <div class="popup-core-unassigned-capsule">＋</div>
          <div class="popup-core-unassigned-text">特殊コア: なし (未付与) <span class="unassigned-action-hint">[装着する]</span></div>
        </div>
      `;
    }

    body.innerHTML = `
      <!-- Item Title (錬成Lvプレフィックス対応) -->
      <div class="popup-item-header">
        <span class="popup-icon-dot"></span>
        <span>${titleRfPrefix}${item.name}</span>
      </div>

      <!-- Icon & Stats Matrix -->
      <div class="popup-main-info">
        <div class="popup-icon-frame">
          <img data-local-asset="${iconSrc}" alt="${item.name}">
          ${coreRibbonHtml}
        </div>
        <div class="popup-stats-matrix">
          ${matrixHtml}
        </div>
      </div>

      <!-- Part line: 装備[ 腕 ] etc. -->
      <div class="popup-part-line">
        <span>装備[ ${item.part} ]</span>
        <span class="game-element"${item.attr_name ? ` data-element="${item.attr_name}"` : ''}>${item.attr_name ? item.attr_name + '属性' : '属性未確認'}</span>
      </div>

      <!-- Official Special Core Section (ゲーム原本仕様) -->
      ${coreOfficialSectionHtml}

      <!-- Description box (アイテム本来の説明文) -->
      <div class="popup-desc-box">
        ${descText.replace(/\\n|\n/g, '<br>') || '追加効果なし'}
      </div>

      <!-- Custom Options (錬成Lv選択) -->
      <div class="popup-custom-options">
        <div class="popup-option-row">
          <span class="popup-option-label">錬成レベル:</span>
          <select id="popupReinforceSelect" class="popup-select">
            ${rfOptionsHtml}
          </select>
        </div>
      </div>
      <!-- Action buttons -->
      <div class="popup-actions-row">
        <button type="button" class="btn-popup-equip" id="btnPopupEquipAction">
          ● ${isSubTab ? (isEquippedInSub ? 'サブ装備をはずす' : 'サブ装備する') : (isEquippedInMain ? '装備をはずす' : '装備する')}
        </button>
        <button type="button" class="btn-popup-drop" id="btnPopupDetailModal">
          ● 詳細情報
        </button>
        <button type="button" class="btn-popup-cancel" id="btnPopupCancel">
          ● キャンセル
        </button>
      </div>

      <!-- Bazaar Watchlist Button -->
      <button type="button" class="btn-popup-add-watchlist" id="btnPopupAddToWatchlist" title="下部のバザー出品チェッカーに登録して価格を確認">
        ★ 欲しいものリストに追加 (バザー確認)
      </button>
    `;

    // Special Core modal opener helper
    const triggerCoreModal = () => {
      openSpecialCoreModal(item, currentSlotKey, (selectedCore) => {
        if (!isSubTab && isEquippedInMain) {
          state.specialCore[currentSlotKey] = selectedCore;
          renderSimulator();
          saveState();
        } else {
          state.pendingPopupCore = selectedCore;
        }
        renderPopup(item);
      });
    };

    const btnOpenCore = body.querySelector('#btnPopupOpenCoreModal');
    if (btnOpenCore) btnOpenCore.addEventListener('click', triggerCoreModal);

    const btnCapsule = body.querySelector('#btnPopupCoreCapsule');
    if (btnCapsule) btnCapsule.addEventListener('click', triggerCoreModal);

    const btnCoreName = body.querySelector('#btnPopupCoreName');
    if (btnCoreName) btnCoreName.addEventListener('click', triggerCoreModal);

    const refinement = body.querySelector('#popupReinforceSelect');
    refinement?.addEventListener('change', () => {
      state.pendingPopupReinforce = Number(refinement.value);
      if (isEquipped) {
        refineState[currentSlotKey] = Number(refinement.value);
        renderSimulator();
        renderSubEquipSlots();
        saveState();
        renderPopup(item);
      }
    });
    // Bind action buttons
    const btnWatch = body.querySelector('#btnPopupAddToWatchlist');
    if (btnWatch) {
      btnWatch.addEventListener('click', () => {
        if (window.BazaarChecker) {
          window.BazaarChecker.addItem(item);
        }
      });
    }

    const btnEquip = body.querySelector('#btnPopupEquipAction');
    if (btnEquip) {
      btnEquip.addEventListener('click', () => {
        if (isSubTab) {
          if (isEquippedInSub) {
            unequipSubItem(currentSlotKey);
          } else {
            equipItemWithCustomOptions(item.id, Number(refinement?.value ?? 20), '');
          }
        } else {
          if (isEquippedInMain) {
            unequipItem(currentSlotKey);
          } else {
            const rfSel = body.querySelector('#popupReinforceSelect');
            const chosenRf = rfSel ? Number(rfSel.value) : 20;
            const chosenCore = state.pendingPopupCore !== undefined ? state.pendingPopupCore : null;
            equipItemWithCustomOptions(item.id, chosenRf, chosenCore);
            state.pendingPopupCore = undefined;
          }
        }
      });
    }

    const btnDetail = body.querySelector('#btnPopupDetailModal');
    if (btnDetail) {
      btnDetail.addEventListener('click', () => {
        openDetailModal(item.id);
      });
    }

    const btnCancel = body.querySelector('#btnPopupCancel');
    if (btnCancel) {
      btnCancel.addEventListener('click', () => {
        document.querySelectorAll('.inv-slot').forEach(s => s.classList.remove('selected'));
      });
    }
  }

  // Equip Item with Selected Reinforce Level and Special Core (開いているタブに応じてメイン/サブへ自動ルーティング)
  function equipItemWithCustomOptions(itemId, rfLevel = 20, coreId = '') {
    const item = state.itemMap.get(itemId);
    if (!item || state.activeCharTab === 'slate') return;

    const slotKey = item.slot;
    if (!slotKey || !SLOTS[slotKey]) return;

    if (state.activeCharTab === 'coord') {
      if (isCoordItem(item)) {
        coord.equips[slotKey] = item;
        refreshCoord();
      }
      return;
    }

    rfLevel = Math.max(0, Math.min(20, Math.trunc(Number(rfLevel) || 0)));
    // サブタブが開いている場合はサブ装備枠へ
    if (state.activeCharTab === 'sub') {
      if (!is4thJob()) {
        updateMessageBar('サブ装備は4次職専用機能です（アラミカグラ・アルヴライド・ノクスティア・ニルバディオ・オルタリエのみ）');
        return;
      }
      state.subEquip[slotKey] = item;
      state.subReinforce[slotKey] = rfLevel;
      updateMessageBar(`【${item.name}】をサブ装備に装着しました (50%反映)`);
      renderSimulator();
      renderSubEquipSlots();
      renderInventory();
      renderPopup(item);
      saveState();
      return;
    }

    // ステータスタブ（通常メイン装備）
    state.currentEquip[slotKey] = item;
    state.reinforce[slotKey] = rfLevel;
    state.specialCore[slotKey] = coreId;

    const coreDispName = (typeof coreId === 'object' && coreId) ? coreId.name : coreId;
    const coreMsg = coreDispName ? ` [特殊コア:${coreDispName}]` : '';
    const rfMsg = rfLevel > 0 ? ` [錬成+${rfLevel}]` : '';
    updateMessageBar(`【${item.name}】を装着しました (${item.part}${rfMsg}${coreMsg})`);

    renderSimulator();
    renderInventory();
    renderPopup(item);
    if (window.avatarRenderer) {
      window.avatarRenderer.update();
    }
    saveState();
  }

  // Toggle Equipment from the detail modal's explicit action button.
  function toggleEquipItem(itemId) {
    const item = state.itemMap.get(itemId);
    if (!item || state.activeCharTab === 'slate') return;

    const slotKey = item.slot;
    if (!slotKey || !SLOTS[slotKey]) return;

    if (state.activeCharTab === 'coord') {
      if (coord.equips[slotKey]?.id === item.id) {
        unequipItem(slotKey);
      } else {
        equipItemWithCustomOptions(itemId);
      }
      return;
    }

    if (state.activeCharTab === 'sub') {
      if (!is4thJob()) {
        updateMessageBar('サブ装備は4次職専用機能です');
        return;
      }
      if (state.subEquip[slotKey] && state.subEquip[slotKey].id === item.id) {
        unequipSubItem(slotKey);
      } else {
        equipItemWithCustomOptions(itemId, 20, '');
      }
      return;
    }

    if (state.currentEquip[slotKey] && state.currentEquip[slotKey].id === item.id) {
      unequipItem(slotKey);
    } else {
      const curRf = 20;
      const curCore = state.specialCore[slotKey] || '';
      equipItemWithCustomOptions(itemId, curRf, curCore);
    }
  }

  function unequipItem(slotKey) {
    if (state.activeCharTab === 'coord') {
      delete coord.equips[slotKey];
      refreshCoord();
      return;
    }
    const item = state.currentEquip[slotKey];
    if (item) {
      state.currentEquip[slotKey] = null;
      state.popupSelectionKey = null;
      state.reinforce[slotKey] = 0;
      state.specialCore[slotKey] = '';
      updateMessageBar(`【${item.name}】を外しました`);
      renderSimulator();
      renderInventory();
      if (state.selectedItem && state.selectedItem.id === item.id) {
        renderPopup(item);
      }
      if (window.avatarRenderer) {
        window.avatarRenderer.update();
      }
      saveState();
    }
  }

  function unequipSubItem(slotKey) {
    const item = state.subEquip[slotKey];
    if (item) {
      state.subEquip[slotKey] = null;
      state.popupSelectionKey = null;
      state.subReinforce[slotKey] = 0;
      updateMessageBar(`【${item.name}】をサブ装備から外しました`);
      renderSimulator();
      renderSubEquipSlots();
      renderInventory();
      if (state.selectedItem && state.selectedItem.id === item.id) {
        renderPopup(item);
      }
      saveState();
    }
  }

  // Render Sub-Equipment Slots UI
  function renderSubEquipSlots() {
    Object.keys(SLOTS).forEach(slotKey => {
      const slotEl = document.getElementById(`sub_slot_${slotKey}`);
      if (!slotEl) return;
      const item = state.subEquip[slotKey];
      const iconImg = slotEl.querySelector('.slot-icon-box img');
      const reinforceTag = document.getElementById(`tag_sub_reinforce_${slotKey}`);
      const level = item ? (state.subReinforce[slotKey] || 0) : 0;
      if (reinforceTag) {
        reinforceTag.textContent = level > 0 ? String(level) : '';
        reinforceTag.style.display = level > 0 ? 'flex' : 'none';
      }
      if (item) {
        slotEl.classList.add('has-item');
        if (iconImg) {
          iconImg.src = item.icon ? `assets/images/icons/${item.icon}` : 'assets/images/icons/I_010001.png';
          iconImg.alt = item.name;
          iconImg.classList.remove('empty-icon');
          iconImg.classList.add('item-icon');
        }
        slotEl.title = `${item.name} (${item.part})\n錬成Lv: ${level}\nクリックでPop-up表示／変更`;
      } else {
        slotEl.classList.remove('has-item');
        if (iconImg) {
          iconImg.src = `assets/images/ui/${SLOTS[slotKey].emptyIcon}`;
          iconImg.alt = SLOTS[slotKey].name;
          iconImg.classList.add('empty-icon');
          iconImg.classList.remove('item-icon');
        }
        slotEl.title = `Sub ${SLOTS[slotKey].name}`;
      }
    });
  }

  function switchCoordPicker(entering) {
    // Preserve the ordinary picker's selection and unfinished refinement/core edits.
    if (entering) {
      const fields = ['activePart', 'searchQuery', 'sortBy', 'sortDesc', 'currentPage', 'selectedItem',
        'popupSelectionKey', 'pendingPopupReinforce', 'pendingPopupCore'];
      pickerBeforeCoord = {
        state: Object.fromEntries(fields.map(key => [key, state[key]])),
        query: document.getElementById('invSearchInput').value,
        scroll: ['itemWindow', 'popupWindow'].map(id => [id, document.getElementById(id).scrollTop]),
      };
      Object.assign(state, {activePart: 0, searchQuery: '', sortBy: 'id', sortDesc: true, currentPage: 1});
    } else if (pickerBeforeCoord) {
      Object.assign(state, pickerBeforeCoord.state);
    }
    document.getElementById('invSearchInput').value = entering ? '' : pickerBeforeCoord.query;
    document.getElementById('invSortSelect').value = state.sortBy;
    document.querySelectorAll('.part-tab-btn').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.type) === state.activePart);
    });
    applyFilters();
    if (entering && !isCoordItem(state.selectedItem)) state.selectedItem = state.filteredItems[0] || null;
  }

  // Character tab switch handler
  function switchCharTab(tabKey, internal = false) {
    if (!internal && tabKey.startsWith('doping-')) { window.ChocDopingUI?.open(tabKey.slice(7)); return; }
    if (!internal) window.ChocDopingUI?.leave();
    if (!["status", "sub", "slate", "coord"].includes(tabKey)) return;
    const wasCoord = state.activeCharTab === 'coord';
    const isCoord = tabKey === 'coord';
    const dopingTab = window.ChocDopingUI?.active();
    const visibleTab = dopingTab ? `doping-${dopingTab}` : tabKey;
    const characterWindow = document.getElementById('characterWindow');
    if (characterWindow.dataset.activeTab !== visibleTab || state.activeCharTab !== tabKey) closeAppearanceControls();
    characterWindow.dataset.activeTab = visibleTab;
    document.body.classList.toggle('coord-active', isCoord);
    state.activeCharTab = tabKey;
    if (wasCoord !== isCoord) {
      switchCoordPicker(isCoord);
      renderMainSlots();
      document.getElementById('coordClear').disabled = Object.keys(coord.equips).length === 0;
    }
    const tabBtns = document.querySelectorAll('#charTabsBar .choc-tab-btn');
    tabBtns.forEach(btn => {
      if (btn.dataset.tab === tabKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    const mainStage = document.getElementById('charEquipStageMain');
    const subStage = document.getElementById('charEquipStageSub');
    const lockOverlay = document.getElementById('subEquipLockOverlay');

    document.getElementById('slatePanel')?.toggleAttribute('hidden', tabKey !== 'slate');
    if (tabKey === 'slate') {
      if (mainStage) mainStage.style.display = 'none';
      if (subStage) subStage.style.display = 'none';
    } else if (tabKey === 'sub') {
      if (mainStage) mainStage.style.display = 'none';
      if (subStage) subStage.style.display = 'flex';
      if (lockOverlay) {
        lockOverlay.style.display = is4thJob() ? 'none' : 'flex';
      }
      renderSubEquipSlots();
    } else {
      if (mainStage) mainStage.style.display = 'flex';
      if (subStage) subStage.style.display = 'none';
    }

    if (state.selectedItem) {
      renderPopup(state.selectedItem);
    } else {
      document.getElementById('popupBody').replaceChildren();
    }
    renderInventory();
    if (wasCoord && !isCoord && pickerBeforeCoord) {
      for (const [id, top] of pickerBeforeCoord.scroll) document.getElementById(id).scrollTop = top;
      pickerBeforeCoord = null;
    }
    if (!internal && !isCoord) window.ChocDopingUI?.render();
    window.avatarRenderer?.update();
  }

  // Render Active Set Effects in Stats Tab
  function renderActiveSetEffects(activeSetEffects) {
    const container = document.getElementById('setEffectsListBox');
    const badge = document.getElementById('setEffectsCountBadge');
    if (!container) return;

    if (!activeSetEffects || activeSetEffects.length === 0) {
      if (badge) badge.textContent = '0組';
      container.innerHTML = '<span class="set-effects-empty-hint">なし</span>';
      return;
    }

    if (badge) badge.textContent = `${activeSetEffects.length}組`;

    container.innerHTML = activeSetEffects.map(set => {
      const statTags = [];
      const s = set.stats;
      if (s.pow) statTags.push(`POW+${s.pow}`);
      if (s.int) statTags.push(`INT+${s.int}`);
      if (s.spd) statTags.push(`SPD+${s.spd}`);
      if (s.vit) statTags.push(`VIT+${s.vit}`);
      if (s.luk) statTags.push(`LUK+${s.luk}`);
      if (s.atk) statTags.push(`ATK+${s.atk}`);
      if (s.def) statTags.push(`DEF+${s.def}`);
      if (s.mat) statTags.push(`MAT+${s.mat}`);
      if (s.mdf) statTags.push(`MDF+${s.mdf}`);
      if (s.hp) statTags.push(`HP+${s.hp}`);
      if (s.mp) statTags.push(`SP+${s.mp}`);
      if (s.mov) statTags.push(`MOV+${s.mov}`);

      const tagsHtml = statTags.map(t => `<span class="set-stat-tag">${t}</span>`).join('');
      const evidenceHtml = set.source
        ? `<small class="set-effect-evidence"><a href="${set.source.url}" target="_blank" rel="noopener">公式告知 ${set.source.date}</a>の参考値・現行原本未照合${set.applied ? '' : '（計算対象外）'}</small>`
        : '<small class="set-effect-evidence">装備条件を確認済み。効果値未確認のため計算対象外</small>';

      return `
        <div class="set-effect-row-item">
          <div class="set-effect-head">
            <span class="set-effect-name">${set.name}</span>
            <span class="set-effect-tier-badge">${set.label}</span>
          </div>
          <div class="set-effect-stats-list">
            ${tagsHtml}
          </div>
          ${evidenceHtml}
        </div>
      `;
    }).join('');
  }

  function updateMessageBar(msg) {
    const bar = document.getElementById('simMessageBar');
    if (bar) bar.textContent = msg;
  }

  // =============================================================
  // AVATAR PURE STATS LOGIC & MODAL (全22部位 実在ステータス設定)
  // =============================================================
  // AVATAR PURE STATS LOGIC & MODAL (全22部位 実在ステータス設定)
  // =============================================================
  let avatarMigrationMessage = '';
  let activeAvatarPresetId = '';
  const AVATAR_MIGRATION_MESSAGE = '出典未確認の旧アバター設定を解除しました。使用手順の能力値も現在のリストで再計算します。';
  function avatarOption(part, id) {
    return (window.CHOC_AVATAR_PARTS_DATA?.[part] || []).find(option => option.id === id);
  }
  function avatarGender(gender = state.charGender) {
    return gender === '♀' || gender === 'female' ? 'female' : 'male';
  }
  function avatarUsable(option, gender = state.charGender) {
    return option && (option.id.endsWith('_none') || !Array.isArray(option.genders) || option.genders.includes(avatarGender(gender)));
  }
  function normalizeAvatarEquipment(value, gender = state.charGender) {
    const clean = {};
    if (!value || typeof value !== 'object' || Array.isArray(value)) return clean;
    // The catalogue order is deterministic; a later conflicting part replaces
    // an earlier part. ワンピース is last and wins over saved top/bottom pairs.
    for (const part of window.CHOC_AVATAR_PARTS_ORDER || []) {
      const option = avatarOption(part, value[part]);
      if (!avatarUsable(option, gender)) continue;
      if (!option.id.endsWith('_none')) {
        for (const other of Object.keys(clean)) {
          const previous = avatarOption(other, clean[other]);
          if (option.conflicts?.includes(other) || previous?.conflicts?.includes(part)) delete clean[other];
        }
      }
      clean[part] = option.id;
    }
    return clean;
  }
  function noteAvatarMigration(message = AVATAR_MIGRATION_MESSAGE) {
    avatarMigrationMessage = message;
    for (const id of ['avatarCatalogMigrationNotice', 'avatarModalMigrationNotice']) {
      const element = document.getElementById(id);
      if (element) { element.hidden = false; element.textContent = avatarMigrationMessage; }
    }
  }
  function repairAvatarSelection() {
    const previous = state.avatarEquip || {}, clean = normalizeAvatarEquipment(previous);
    const invalid = Object.entries(previous).some(([part,id]) => id && !String(id).endsWith('_none') && !avatarOption(part,id));
    const conflict = Object.entries(previous).some(([part,id]) => id && !String(id).endsWith('_none') && avatarOption(part,id) && !clean[part]);
    state.avatarEquip = clean;
    if (invalid) noteAvatarMigration();
    else if (conflict) noteAvatarMigration('性別・装着部位に合わせて、使用できないアバター設定を解除しました。');
    return invalid || conflict;
  }
  function calculateAvatarStats(simState = state) {
    const sum = {
      pow: 0, int: 0, spd: 0, vit: 0, luk: 0,
      maxHp: 0, maxSp: 0, atk: 0, def: 0, mat: 0, mdf: 0,
      exp: 0, pet: 0, drn: 0, mov: 0, hpr: 0, spr: 0,
      pet_hp: 0, pet_atk: 0, pet_def: 0
    };
    if (!window.CHOC_AVATAR_PARTS_DATA) return sum;

    Object.entries(normalizeAvatarEquipment(simState.avatarEquip, simState.charGender)).forEach(([part, optId]) => {
      const opts = window.CHOC_AVATAR_PARTS_DATA[part];
      if (!opts) return;
      const opt = opts.find(o => o.id === optId);
      if (!opt || !opt.stats) return;
      Object.entries(opt.stats).forEach(([k, v]) => {
        if (k === 'hp') {
          sum.maxHp += v;
        } else if (k === 'mp' || k === 'sp') {
          sum.maxSp += v;
        } else if (sum[k] !== undefined) {
          sum[k] += v;
        } else {
          sum[k] = (sum[k] || 0) + v;
        }
      });
    });
    return sum;
  }

  // 手の装備がアバティアであるか判定し、各ステータスの倍率（デフォルト1.0 = 100%）を返す
  function getAvatiaMultipliers(armsItem) {
    const mults = { pow: 1.0, int: 1.0, spd: 1.0, vit: 1.0, luk: 1.0, hp: 1.0, exp: 1.0 };
    if (!armsItem) return mults;

    // 1. abilities からの判定 (公式ゲーム原本の特殊能力ID)
    // 7=POW, 8=INT, 9=SPD, 10=VIT, 11=LUK, 14=HP, 44=EXP
    const aidMap = { 7: 'pow', 8: 'int', 9: 'spd', 10: 'vit', 11: 'luk', 14: 'hp', 44: 'exp' };
    if (armsItem.abilities && armsItem.abilities.length > 0) {
      armsItem.abilities.forEach(a => {
        const statKey = aidMap[a.ability_id];
        if (statKey && a.val1) {
          mults[statKey] = Math.max(mults[statKey], a.val1 / 100);
        }
      });
    }

    // Only original ItemAbility values apply. Names and suffixes do not define multipliers.
    return mults;
  }

  function renderAvatarActiveStats(avatarStats, avatiaMults) {
    const grid = document.getElementById('avatarActiveStatsGrid');
    const badge = document.getElementById('avatarActiveCountBadge');
    if (!grid) return;

    const equippedCount = Object.values(normalizeAvatarEquipment(state.avatarEquip)).filter(id => !id.endsWith('_none')).length;
    if (badge) badge.textContent = `${equippedCount}点`;

    if (equippedCount === 0) {
      grid.innerHTML = '<span class="avatar-stat-empty-hint">未着用</span>';
      return;
    }

    const badgesHtml = [];
    const displayOrder = [
      { key: 'pow', label: 'POW', isRate: false, avatiaKey: 'pow' },
      { key: 'int', label: 'INT', isRate: false, avatiaKey: 'int' },
      { key: 'spd', label: 'SPD', isRate: false, avatiaKey: 'spd' },
      { key: 'vit', label: 'VIT', isRate: false, avatiaKey: 'vit' },
      { key: 'luk', label: 'LUK', isRate: false, avatiaKey: 'luk' },
      { key: 'maxHp', label: 'HP', isRate: false, avatiaKey: 'hp' },
      { key: 'maxSp', label: 'SP', isRate: false },
      { key: 'atk', label: 'ATK', isRate: false },
      { key: 'def', label: 'DEF', isRate: false },
      { key: 'mat', label: 'MAT', isRate: false },
      { key: 'mdf', label: 'MDF', isRate: false },
      { key: 'exp', label: 'EXP', isRate: true, avatiaKey: 'exp' },
      { key: 'pet', label: 'PET', isRate: true },
      { key: 'drn', label: 'DRN', isRate: true },
      { key: 'mov', label: 'MOV', isRate: false },
      { key: 'hpr', label: 'HPR', isRate: true },
      { key: 'spr', label: 'SPR', isRate: true },
      { key: 'pet_hp', label: 'ペットHP', isRate: false },
      { key: 'pet_atk', label: 'ペットATK', isRate: false },
      { key: 'pet_def', label: 'ペットDEF', isRate: false },
    ];

    displayOrder.forEach(item => {
      const val = avatarStats[item.key];
      if (val && val > 0) {
        let text = item.isRate ? `${item.label} +${val}%` : `${item.label} +${val}`;
        let isAvatiaApplied = false;
        if (avatiaMults && item.avatiaKey && avatiaMults[item.avatiaKey] > 1.0) {
          isAvatiaApplied = true;
          text += ` (×${avatiaMults[item.avatiaKey]})`;
        }
        const isSpecial = ['exp', 'pet', 'drn', 'hpr', 'spr'].includes(item.key);
        const cls = isAvatiaApplied ? 'is-avatia' : (isSpecial ? 'is-special' : '');
        badgesHtml.push(`<span class="avatar-active-stat-badge ${cls}">${text}</span>`);
      }
    });

    grid.innerHTML = badgesHtml.length > 0 ? badgesHtml.join('') : '<span class="avatar-stat-empty-hint">未着用</span>';
  }

  function openAvatarModal() {
    const modal = document.getElementById('avatarSettingModal');
    if (!modal) return;
    renderAvatarPartsModal();
    modal.classList.add('active');
  }

  function closeAvatarModal() {
    const modal = document.getElementById('avatarSettingModal');
    if (modal) modal.classList.remove('active');
  }

  function avatarNode(tag, text, className) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function avatarEquipmentMatches(left, right) {
    const a = normalizeAvatarEquipment(left), b = normalizeAvatarEquipment(right);
    return (window.CHOC_AVATAR_PARTS_ORDER || []).every((part, index) =>
      (a[part] || `part_${index}_none`) === (b[part] || `part_${index}_none`));
  }

  function renderAvatarPresetChoices() {
    const select = document.getElementById('avatarCatalogPreset');
    const scope = document.getElementById('avatarCatalogPresetScope');
    if (!select || !scope) return;
    const presets = (window.CHOC_AVATAR_PRESETS || []).filter(p => !p.gender || p.gender === avatarGender());
    const selected = presets.find(p => p.id === activeAvatarPresetId && avatarEquipmentMatches(state.avatarEquip, p.avatarEquip))
      || presets.find(p => p.score > 0 && avatarEquipmentMatches(state.avatarEquip, p.avatarEquip));
    select.replaceChildren(new Option('部位ごとに選択', ''), ...presets.map(p => new Option(p.label, p.id)));
    select.value = selected?.id || '';
    scope.textContent = selected?.scope || '登録した品の中で、対象のアバター補正合計が最大になるセットを一括選択します。キャラクター全体の最大値ではありません。';
  }

  function applyAvatarPreset(id) {
    const preset = (window.CHOC_AVATAR_PRESETS || []).find(p => p.id === id);
    if (!preset || (preset.gender && preset.gender !== avatarGender())) return;
    state.avatarEquip = normalizeAvatarEquipment(preset.avatarEquip);
    activeAvatarPresetId = id;
    renderAvatarPartsModal();
    renderSimulator();
    saveState();
    updateMessageBar(`アバター「${preset.label}」を一括選択しました`);
  }

  function avatarOptionGroup(option) {
    const keys = Object.keys(option.stats || {}).filter(k => option.stats[k] !== 0);
    if (keys.length > 1) return '複合補正';
    const key = keys[0];
    if (['pow','int','spd','vit','luk'].includes(key)) return '基本能力';
    if (['hp','mp','sp','maxHp','maxSp'].includes(key)) return 'HP・SP';
    if (['atk','def','mat','mdf','mov'].includes(key)) return '戦闘能力・移動';
    if (['pet','pet_hp','pet_atk','pet_def'].includes(key)) return 'ペット';
    return '特殊補正';
  }

  function renderAvatarSource(target, option) {
    target.replaceChildren();
    if (!option || option.id.endsWith('_none')) return;
    target.append(avatarNode('span', option.label || option.name, 'avatar-selected-description'));
    const links = avatarNode('span', undefined, 'avatar-selected-sources');
    const seen = new Set();
    for (const source of [option.source, ...(option.sources || [])]) {
      if (!source?.url || seen.has(source.url)) continue;
      let url;
      try { url = new URL(source.url); } catch { continue; }
      if (url.protocol !== 'https:' || url.hostname !== 'chocottoland.hange.jp' || !url.pathname.startsWith('/notice/article/')) continue;
      seen.add(source.url);
      const link = avatarNode('a', `公式告知${source.date ? ` (${source.date})` : ''}`);
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = source.title || 'アバターの出典';
      links.append(link);
    }
    target.append(links);
    if (option.verification === 'official-notice-only') target.append(avatarNode('span', '公式告知の値（現行原本未照合）', 'avatar-catalog-note'));
  }

  function renderAvatarPartsModal() {
    const container = document.getElementById('avatarPartsGridList');
    if (!container || !window.CHOC_AVATAR_PARTS_ORDER || !window.CHOC_AVATAR_PARTS_DATA) return;
    repairAvatarSelection();
    const meta = window.CHOC_AVATAR_CATALOG_META;
    const verification = document.getElementById('avatarCatalogVerification');
    if (verification && meta) {
      verification.textContent = `公式告知で確認した${meta.count}件。補正値${meta.originalNumericMatches || 0}件は原本と一致。${meta.coverage?.unavailableArticles?.length ? '全アバターを網羅していません。HP・SP・ATK・DEFの候補は不足しており、各セットは収録分のみの比較です。' : '収録品内の補正を比較します。'}`;
    }
    container.replaceChildren();
    window.CHOC_AVATAR_PARTS_ORDER.forEach((part, index) => {
      const options = (window.CHOC_AVATAR_PARTS_DATA[part] || []).filter(option => avatarUsable(option));
      const selectedId = state.avatarEquip[part] || `part_${index}_none`;
      const row = avatarNode('div', undefined, 'avatar-part-row');
      row.dataset.part = part;
      const label = avatarNode('label', part, 'avatar-part-name-badge');
      label.htmlFor = `avatarPartSelect_${index}`;
      const wrap = avatarNode('div', undefined, 'avatar-part-select-wrap');
      const select = avatarNode('select', undefined, 'avatar-part-select');
      select.id = label.htmlFor;
      select.dataset.part = part;
      const groups = new Map();
      for (const option of options) {
        const element = new Option(option.label || option.name, option.id);
        if (option.id.endsWith('_none')) { select.append(element); continue; }
        const group = avatarOptionGroup(option);
        if (!groups.has(group)) { const optgroup = avatarNode('optgroup'); optgroup.label = group; groups.set(group,optgroup); }
        groups.get(group).append(element);
      }
      for (const group of groups.values()) select.append(group);
      select.value = options.some(option=>option.id===selectedId) ? selectedId : options[0]?.id || '';
      wrap.append(select);
      const preview = avatarNode('div', undefined, 'avatar-catalog-selection');
      preview.id = `avatarPreview_${index}`;
      renderAvatarSource(preview, avatarOption(part, select.value));
      select.addEventListener('change', () => {
        const selected = avatarOption(part, select.value);
        if (!selected) return;
        state.avatarEquip = normalizeAvatarEquipment(state.avatarEquip);
        if (!selected.id.endsWith('_none')) {
          for (const other of Object.keys(state.avatarEquip)) {
            const current = avatarOption(other,state.avatarEquip[other]);
            if (selected.conflicts?.includes(other) || current?.conflicts?.includes(part)) delete state.avatarEquip[other];
          }
        }
        state.avatarEquip[part] = selected.id;
        activeAvatarPresetId = '';
        renderAvatarPartsModal();
        renderSimulator();
        saveState();
        document.getElementById(`avatarPartSelect_${index}`)?.focus();
      });
      row.append(label,wrap,preview);
      container.append(row);
    });
    renderAvatarPresetChoices();
    updateAvatarModalSummary();
  }

  function updateAvatarModalSummary() {
    const sumEl = document.getElementById('avatarModalSumText');
    if (!sumEl) return;
    const stats = calculateAvatarStats();

    const parts = [];
    const keys = [
      { key: 'pow', label: 'POW' },
      { key: 'int', label: 'INT' },
      { key: 'spd', label: 'SPD' },
      { key: 'vit', label: 'VIT' },
      { key: 'luk', label: 'LUK' },
      { key: 'maxHp', label: 'HP' },
      { key: 'maxSp', label: 'SP' },
      { key: 'atk', label: 'ATK' },
      { key: 'def', label: 'DEF' },
      { key: 'mat', label: 'MAT' },
      { key: 'mdf', label: 'MDF' },
      { key: 'exp', label: 'EXP', rate: true },
      { key: 'pet', label: 'PET', rate: true },
      { key: 'drn', label: 'DRN', rate: true },
      { key: 'mov', label: 'MOV' },
      { key: 'hpr', label: 'HPR', rate: true },
      { key: 'spr', label: 'SPR', rate: true },
      { key: 'pet_hp', label: 'ペットHP' },
      { key: 'pet_atk', label: 'ペットATK' },
      { key: 'pet_def', label: 'ペットDEF' },
    ];

    keys.forEach(k => {
      const v = stats[k.key];
      if (v && v > 0) {
        parts.push(k.rate ? `${k.label} +${v}%` : `${k.label} +${v}`);
      }
    });

    sumEl.textContent = parts.length > 0 ? parts.join(' / ') : '未着用';
  }
  // Shared, side-effect-free calculation of the existing simulator estimates.
  // This preserves the legacy base formulas; it does not certify game accuracy.
  function calculateSimulatorStats(simState) {
    // 2. Sum up Equipment stats
    let totalPow = 0;
    let totalInt = 0;
    let totalSpd = 0;
    let totalVit = 0;
    let totalLuk = 0;

    let equipAtk = 0;
    let equipDef = 0;
    let equipMat = 0;
    let equipMdf = 0;
    let equipHp = 0;
    let equipMp = 0;
    let equipMov = 0;
    let totalCapture = 0.0;
    let totalExpPercent = 0.0;
    let totalHprPercent = 4.0;
    let totalSprPercent = 6.0;
    let totalDrnPercent = 0;

    Object.entries(simState.currentEquip).forEach(([slotKey, item]) => {
      if (!item) return;

      totalPow += item.pow || 0;
      totalInt += item.int || 0;
      totalSpd += item.spd || 0;
      totalVit += item.vit || 0;
      totalLuk += item.luk || 0;

      equipAtk += item.atk || 0;
      equipDef += item.def || 0;
      equipMat += item.mat || 0;
      equipMdf += item.mdf || 0;
      equipHp  += item.hp  || 0;
      equipMp  += item.mp  || 0;
      equipMov += item.mov || 0;

      if (item.capture > 0) totalCapture += item.capture;
      if (item.exp > 0) totalExpPercent += item.exp;

      // Special core bonus (公式全558種対応・ランダム値/固定値完全合算)
      const core = simState.specialCore[slotKey];
      if (core) {
        if (typeof core === 'object' && core.stats) {
          for (const [k, v] of Object.entries(core.stats)) {
            if (!v) continue;
            const baseKey = k.replace(/_\d+$/, '');
            if (baseKey === 'pow') totalPow += v;
            else if (baseKey === 'int') totalInt += v;
            else if (baseKey === 'spd') totalSpd += v;
            else if (baseKey === 'vit') totalVit += v;
            else if (baseKey === 'luk') totalLuk += v;
            else if (baseKey === 'atk') equipAtk += v;
            else if (baseKey === 'def') equipDef += v;
            else if (baseKey === 'mat') equipMat += v;
            else if (baseKey === 'mdf') equipMdf += v;
            else if (baseKey === 'hp') equipHp += v;
            else if (baseKey === 'mp') equipMp += v;
            else if (baseKey === 'mov') equipMov += v;
            else if (baseKey === 'all') {
              totalPow += v; totalInt += v; totalSpd += v; totalVit += v; totalLuk += v;
            }
          }
        } else if (typeof core === 'string' && core.trim()) {
          const coreDef = (typeof SPECIAL_CORES !== 'undefined') ? SPECIAL_CORES.find(c => c.id === core || c.name === core) : null;
          if (coreDef && coreDef.stats) {
            totalPow += coreDef.stats.pow || 0;
            totalInt += coreDef.stats.int || 0;
            totalSpd += coreDef.stats.spd || 0;
            totalVit += coreDef.stats.vit || 0;
            totalLuk += coreDef.stats.luk || 0;
            equipAtk += coreDef.stats.atk || 0;
            equipDef += coreDef.stats.def || 0;
            equipMat += coreDef.stats.mat || 0;
            equipMdf += coreDef.stats.mdf || 0;
            equipHp  += coreDef.stats.hp  || 0;
          }
        }
      }
    });

    // 2.3 サブ装備のステータス反映 (4次職のみ、スキルLv10固定で各50%反映、端数切り上げ)
    // ※セット効果や特殊能力(アバティア倍率、捕獲率、EXP、硬直短縮等)、MOVはサブ装備からは反映されません
    if (is4thJob(simState)) {
      Object.entries(simState.subEquip).forEach(([slot, item]) => {
        if (!item) return;
        // Official notice 1290: negative parameters count as zero; ordinary
        // reinforcement applies, special cores and sets do not. The existing
        // 50%/ceil model remains a reference (server rounding is unverified).
        const rf = getReinforceValue(SLOTS[slot].reinforceType, simState.subReinforce?.[slot] || 0);
        const contribution = (key, bonus = 0) => Math.ceil((Math.max(0, item[key] || 0) + bonus) * 0.5);
        totalPow += contribution('pow');
        totalInt += contribution('int');
        totalSpd += contribution('spd');
        totalVit += contribution('vit');
        totalLuk += contribution('luk');
        equipAtk += contribution('atk', slot === 'weapon' ? rf : 0);
        equipDef += contribution('def', slot !== 'weapon' ? rf : 0);
        equipMat += contribution('mat');
        equipMdf += contribution('mdf');
        equipHp += contribution('hp');
        equipMp += contribution('mp');
      });
    }

    // 2.4 メイン装備（ステータス装備）のセット効果判定とボーナス加算
    // ※サブ装備はセット効果の対象外
    let activeSetEffects = [];
    if (window.calculateActiveSetEffects) {
      activeSetEffects = window.calculateActiveSetEffects(simState.currentEquip, {
        includeOfficialReference: !simState.boostSettings?.excludeUnverifiedSets,
      });
      activeSetEffects.forEach(set => {
        const s = set.stats;
        if (s.pow) totalPow += s.pow;
        if (s.int) totalInt += s.int;
        if (s.spd) totalSpd += s.spd;
        if (s.vit) totalVit += s.vit;
        if (s.luk) totalLuk += s.luk;
        if (s.atk) equipAtk += s.atk;
        if (s.def) equipDef += s.def;
        if (s.mat) equipMat += s.mat;
        if (s.mdf) equipMdf += s.mdf;
        if (s.hp)  equipHp  += s.hp;
        if (s.mp)  equipMp  += s.mp;
        if (s.mov) equipMov += s.mov;
      });
    }

    // 2.5 Sum up Avatar Pure Stats (全22部位 実在アバターステータス加算 + アバティア倍率適用)
    const avatarRaw = calculateAvatarStats(simState);
    const avatiaMults = getAvatiaMultipliers(simState.currentEquip.arms);

    // 手装備がアバティアの場合、対応ステータスに倍率を掛ける
    const avatarStats = {
      pow: Math.round(avatarRaw.pow * avatiaMults.pow),
      int: Math.round(avatarRaw.int * avatiaMults.int),
      spd: Math.round(avatarRaw.spd * avatiaMults.spd),
      vit: Math.round(avatarRaw.vit * avatiaMults.vit),
      luk: Math.round(avatarRaw.luk * avatiaMults.luk),
      maxHp: Math.round(avatarRaw.maxHp * avatiaMults.hp),
      maxSp: avatarRaw.maxSp,
      atk: avatarRaw.atk,
      def: avatarRaw.def,
      mat: avatarRaw.mat,
      mdf: avatarRaw.mdf,
      exp: avatarRaw.exp * avatiaMults.exp,
      pet: avatarRaw.pet,
      mov: avatarRaw.mov,
      hpr: avatarRaw.hpr,
      spr: avatarRaw.spr,
      drn: avatarRaw.drn,
      pet_hp: avatarRaw.pet_hp,
      pet_atk: avatarRaw.pet_atk,
      pet_def: avatarRaw.pet_def,
    };

    totalPow += avatarStats.pow;
    totalInt += avatarStats.int;
    totalSpd += avatarStats.spd;
    totalVit += avatarStats.vit;
    totalLuk += avatarStats.luk;

    equipAtk += avatarStats.atk;
    equipDef += avatarStats.def;
    equipMat += avatarStats.mat;
    equipMdf += avatarStats.mdf;
    equipHp  += avatarStats.maxHp;
    equipMp  += avatarStats.maxSp;
    totalExpPercent += avatarStats.exp;
    totalCapture += avatarStats.pet;
    equipMov += avatarStats.mov;
    totalHprPercent += avatarStats.hpr || 0;
    totalSprPercent += avatarStats.spr || 0;
    totalDrnPercent += avatarStats.drn || 0;

    // 余白エリアの着用中アバターステータス一覧を描画 (アバティア適用倍率付き)

    // 2.6 倍率計算エンジンの実行 (アニバ首装備・アバティア・特殊倍率装備の完全対応)
    // -------------------------------------------------------------
    // A. プレイヤー基本% (例: 19thフォースネック・創: プレイヤー基本POW+75%)
    // B. 装備品合計% (例: 19thフォースネック・装: 装備品合計POW+19%)
    // C. 一般ステータス% (例: インヴェEX: 着用時INT+3%, ビーストジャケットS: MAXHP+5%)
    // -------------------------------------------------------------
    const playerBasePercent = {
      pow: 0, int: 0, spd: 0, vit: 0, luk: 0, hp: 0, mp: 0
    };
    const equipTotalPercent = {
      pow: 0, int: 0, spd: 0, vit: 0, luk: 0,
      hp: 0, mp: 0, atk: 0, def: 0, mat: 0, mdf: 0
    };
    const generalPercent = {
      pow: 0, int: 0, spd: 0, vit: 0, luk: 0,
      hp: 0, mp: 0, atk: 0, def: 0, mat: 0, mdf: 0
    };

    const playerBaseRegex = /プレイヤー基本(?:ステータス)?\s*(HP|SP|POW|INT|SPD|VIT|LUK)\+(\d+)[%％]/g;
    const equipTotalRegex = /装備品合計(?:ステータス)?\s*(HP|POW|INT|SPD|VIT|LUK|ATK|DEF|MAT|MDF)\+(\d+)[%％]/g;
    const generalRegex = /(?:MAX\s*HP|最大HP|MAX\s*SP|最大SP|HP|SP|ATK|DEF|MAT|MDF|POW|INT|SPD|VIT|LUK)\s*(?:補正)?\s*\+\s*(\d+)[%％]/g;

    Object.values(simState.currentEquip).forEach(item => {
      if (!item || !item.desc) return;
      const desc = item.desc;

      // 1. プレイヤー基本% の抽出
      let pbm;
      while ((pbm = playerBaseRegex.exec(desc)) !== null) {
        let k = pbm[1].toLowerCase();
        if (k === 'sp') k = 'mp';
        const pct = Number(pbm[2]);
        if (playerBasePercent[k] !== undefined) {
          playerBasePercent[k] += pct;
        }
      }

      // 2. 装備品合計% の抽出
      let etm;
      while ((etm = equipTotalRegex.exec(desc)) !== null) {
        let k = etm[1].toLowerCase();
        if (k === 'sp') k = 'mp';
        const pct = Number(etm[2]);
        if (equipTotalPercent[k] !== undefined) {
          equipTotalPercent[k] += pct;
        }
      }

      // 3. 一般% の抽出 (ペット専用効果や自動回復、および上記特定効果を除外して抽出)
      const lines = desc.split(/\\n|\n/);
      lines.forEach(line => {
        if (line.includes('ペット') || line.includes('自動回復') || line.includes('回復') || line.includes('プレイヤー基本') || line.includes('装備品合計')) {
          return;
        }
        let gm;
        while ((gm = generalRegex.exec(line)) !== null) {
          let rawKey = gm[0].replace(/[^a-zA-Z]/g, '').toLowerCase();
          if (rawKey.includes('maxhp') || rawKey === 'hp') rawKey = 'hp';
          else if (rawKey.includes('maxsp') || rawKey === 'sp') rawKey = 'mp';
          const pct = Number(gm[1]);
          if (generalPercent[rawKey] !== undefined) {
            generalPercent[rawKey] += pct;
          }
        }
      });
    });

    // プレイヤー基本ステータス値
    const charPow = simState.charStats.pow;
    const charInt = simState.charStats.int;
    const charSpd = simState.charStats.spd;
    const charVit = simState.charStats.vit;
    const charLuk = simState.charStats.luk;
    const charBaseHp = 500 + (charVit * 30) + (simState.charLevel * 120);
    const charBaseSp = 300 + (charInt * 20) + (simState.charLevel * 80);

    // A. プレイヤー基本%ボーナスの加算 (基礎値・ふりわけ値に対する割合を装備加算値へ合算)
    if (playerBasePercent.pow > 0) totalPow += Math.floor(charPow * (playerBasePercent.pow / 100));
    if (playerBasePercent.int > 0) totalInt += Math.floor(charInt * (playerBasePercent.int / 100));
    if (playerBasePercent.spd > 0) totalSpd += Math.floor(charSpd * (playerBasePercent.spd / 100));
    if (playerBasePercent.vit > 0) totalVit += Math.floor(charVit * (playerBasePercent.vit / 100));
    if (playerBasePercent.luk > 0) totalLuk += Math.floor(charLuk * (playerBasePercent.luk / 100));
    if (playerBasePercent.hp > 0)  equipHp  += Math.floor(charBaseHp * (playerBasePercent.hp  / 100));
    if (playerBasePercent.mp > 0)  equipMp  += Math.floor(charBaseSp * (playerBasePercent.mp  / 100));

    // B. 装備品合計%ボーナスの加算 (装備品合計値に割合を加算)
    if (equipTotalPercent.pow > 0) totalPow += Math.floor(totalPow * (equipTotalPercent.pow / 100));
    if (equipTotalPercent.int > 0) totalInt += Math.floor(totalInt * (equipTotalPercent.int / 100));
    if (equipTotalPercent.spd > 0) totalSpd += Math.floor(totalSpd * (equipTotalPercent.spd / 100));
    if (equipTotalPercent.vit > 0) totalVit += Math.floor(totalVit * (equipTotalPercent.vit / 100));
    if (equipTotalPercent.luk > 0) totalLuk += Math.floor(totalLuk * (equipTotalPercent.luk / 100));
    if (equipTotalPercent.hp > 0)  equipHp  += Math.floor(equipHp  * (equipTotalPercent.hp  / 100));
    if (equipTotalPercent.mp > 0)  equipMp  += Math.floor(equipMp  * (equipTotalPercent.mp  / 100));
    if (equipTotalPercent.atk > 0) equipAtk += Math.floor(equipAtk * (equipTotalPercent.atk / 100));
    if (equipTotalPercent.def > 0) equipDef += Math.floor(equipDef * (equipTotalPercent.def / 100));
    if (equipTotalPercent.mat > 0) equipMat += Math.floor(equipMat * (equipTotalPercent.mat / 100));
    if (equipTotalPercent.mdf > 0) equipMdf += Math.floor(equipMdf * (equipTotalPercent.mdf / 100));

    // Existing simulator order, not a proven game formula. The original client
    // imports final parameter buckets from received records (audit 2026-11-05).
    // Mark mixed percentage/slate totals as estimates until that order is known.
    const slateEffects = window.ChocSlate?.calculate(simState.slate, simState.charLevel);
    const slateStats = slateEffects?.player || {};
    totalPow += slateStats.pow || 0;
    totalInt += slateStats.int || 0;
    totalSpd += slateStats.spd || 0;
    totalVit += slateStats.vit || 0;
    totalLuk += slateStats.luk || 0;
    equipAtk += slateStats.atk || 0;
    equipDef += slateStats.def || 0;
    equipMat += slateStats.mat || 0;
    equipMdf += slateStats.mdf || 0;
    equipHp += slateStats.hp || 0;
    equipMp += slateStats.mp || 0;
    equipMov += slateStats.mov || 0;
    totalHprPercent += slateStats.hpr || 0;
    totalSprPercent += slateStats.spr || 0;
    const slateCompositionNeedsVerification = Object.entries(slateStats)
      .some(([key, value]) => value && !['mov', 'hpr', 'spr'].includes(key))
      && [playerBasePercent, equipTotalPercent, generalPercent]
        .some(group => Object.values(group).some(value => value !== 0));

    // C. 一般ステータス% (POW, INT, SPD, VIT, LUK) の加算
    if (generalPercent.pow > 0) totalPow += Math.floor(totalPow * (generalPercent.pow / 100));
    if (generalPercent.int > 0) totalInt += Math.floor(totalInt * (generalPercent.int / 100));
    if (generalPercent.spd > 0) totalSpd += Math.floor(totalSpd * (generalPercent.spd / 100));
    if (generalPercent.vit > 0) totalVit += Math.floor(totalVit * (generalPercent.vit / 100));
    if (generalPercent.luk > 0) totalLuk += Math.floor(totalLuk * (generalPercent.luk / 100));

    // 3. Reinforce additions
    const rfWeaponAtk = simState.currentEquip.weapon ? getReinforceValue(101, simState.reinforce.weapon || 0) : 0;
    let rfArmorDef = 0;
    ['head', 'back', 'neck', 'arms', 'clothes', 'shield', 'boots'].forEach(s => {
      if (simState.currentEquip[s]) rfArmorDef += getReinforceValue(102, simState.reinforce[s] || 0);
    });

    // 5. Existing simulator combat estimates (not a verified original game formula)
    // ATK = (POW合計 * 2) + 武器基本ATK + 武器錬成ATK + 他装備ATK
    let finalAtk = ((charPow + totalPow) * 2) + equipAtk + rfWeaponAtk + (simState.charLevel * 2);
    // DEF = (VIT合計 * 2) + 防具基本DEF + 各部位防具錬成DEF + 他装備DEF
    let finalDef = ((charVit + totalVit) * 2) + equipDef + rfArmorDef + (simState.charLevel * 2);
    // MAT = (INT合計 * 2) + 装備MAT
    let finalMat = ((charInt + totalInt) * 2) + equipMat;
    // MDF = (INT合計 * 2) + (VIT合計) + 装備MDF
    let finalMdf = ((charInt + totalInt) * 2) + (charVit + totalVit) + equipMdf;

    // HP = 基本HP + (VIT合計 * 30) + 装備HP + (Lv * 120)
    let finalHp = 500 + ((charVit + totalVit) * 30) + equipHp + (simState.charLevel * 120);
    // SP = 基本SP + (INT合計 * 20) + 装備MP + (Lv * 80)
    let finalSp = 300 + ((charInt + totalInt) * 20) + equipMp + (simState.charLevel * 80);

    // 一般%倍率 (ATK+%, DEF+%, MAT+%, MDF+%, HP+%, SP+%) の最終戦闘値への加算
    if (generalPercent.atk > 0) finalAtk += Math.floor(finalAtk * (generalPercent.atk / 100));
    if (generalPercent.def > 0) finalDef += Math.floor(finalDef * (generalPercent.def / 100));
    if (generalPercent.mat > 0) finalMat += Math.floor(finalMat * (generalPercent.mat / 100));
    if (generalPercent.mdf > 0) finalMdf += Math.floor(finalMdf * (generalPercent.mdf / 100));
    if (generalPercent.hp > 0)  finalHp  += Math.floor(finalHp  * (generalPercent.hp  / 100));
    if (generalPercent.mp > 0)  finalSp  += Math.floor(finalSp  * (generalPercent.mp  / 100));

    return { charPow, charInt, charSpd, charVit, charLuk, totalPow, totalInt, totalSpd, totalVit, totalLuk, finalAtk, finalDef, finalMat, finalMdf, finalHp, finalSp, totalCapture, totalExpPercent, equipMov, totalHprPercent, totalSprPercent, totalDrnPercent, activeSetEffects, avatarStats, avatiaMults, slateEffects, slateCompositionNeedsVerification };
  }

  // Resolve an ordered action's saved equipment without mutating the live view.
  function getBoostBaseline(context = null) {
    const resolveSlots = values => Object.fromEntries(Object.keys(SLOTS).map(slot =>
      [slot, state.itemMap.get(Number(values?.[slot])) || null]));
    const source = context ? {
      job: context.job || state.job,
      charLevel: context.charLevel,
      charGender: context.charGender,
      charStats: { ...context.charStats },
      currentEquip: resolveSlots(context.equips),
      subEquip: resolveSlots(context.subEquip),
      reinforce: { ...context.reinforce },
      subReinforce: { ...context.subReinforce },
      specialCore: { ...context.specialCore },
      avatarEquip: { ...context.avatarEquip },
      slate: context.slate,
      boostSettings: context.boostSettings,
    } : state;
    const result = calculateSimulatorStats(source);
    return {
      level: source.charLevel,
      base: { pow: source.charStats.pow, int: source.charStats.int, spd: source.charStats.spd, vit: source.charStats.vit, luk: source.charStats.luk },
      input: {
        pow: result.charPow + result.totalPow, int: result.charInt + result.totalInt,
        spd: result.charSpd + result.totalSpd, vit: result.charVit + result.totalVit,
        luk: result.charLuk + result.totalLuk,
        atk: result.finalAtk, def: result.finalDef, mat: result.finalMat,
        mdf: result.finalMdf, hp: result.finalHp, sp: result.finalSp,
      },
      // This simulator has no separate card-stat input. Do not count equipment twice.
      card: { pow: 0, int: 0, spd: 0, vit: 0, luk: 0 },
    };
  }

  function renderMainSlots() {
    const isCoord = state.activeCharTab === 'coord';
    const equips = isCoord ? coord.equips : state.currentEquip;
    Object.keys(SLOTS).forEach(slotKey => {
      const slotCard = document.getElementById(`slot_${slotKey}`);
      if (!slotCard) return;

      const item = equips[slotKey];
      const slotMeta = SLOTS[slotKey];
      const iconBox = slotCard.querySelector('.slot-icon-box');
      const reinforceTag = document.getElementById(`tag_reinforce_${slotKey}`);
      const coreTag = document.getElementById(`tag_core_${slotKey}`);
      const rlv = isCoord ? 0 : state.reinforce[slotKey] || 0;
      const core = isCoord ? '' : state.specialCore[slotKey] || '';

      if (item) {
        slotCard.classList.add('is-equipped');
        const iconSrc = item.icon ? `assets/images/icons/${item.icon}` : `assets/images/ui/${slotMeta.emptyIcon}`;
        if (iconBox) {
          iconBox.innerHTML = `
            <img class="item-icon" data-local-asset="${iconSrc}" alt="${item.name}" style="image-rendering: pixelated;">
          `;
        }
        if (reinforceTag) {
          reinforceTag.textContent = rlv > 0 ? (rlv === 20 ? '20' : `${rlv}`) : '';
          reinforceTag.style.display = rlv > 0 ? 'flex' : 'none';
        }
        if (coreTag) {
          let tagText = '';
          if (core) {
            if (typeof core === 'object') {
              tagText = core.gradeStr ? `コア${core.gradeStr}` : 'コア';
            } else {
              tagText = core;
            }
          }
          coreTag.textContent = tagText;
          coreTag.style.display = tagText ? 'block' : 'none';
        }
        const coreDispName = (core && typeof core === 'object') ? `${core.name} (${core.effectsText || ''})` : (core || 'なし');
        slotCard.title = isCoord ? `${item.name}（試着中）` :
          `${item.name} (${slotMeta.name})\n錬成Lv: ${rlv}\n特殊コア: ${coreDispName}\nクリックでPop-up表示／変更`;
      } else {
        slotCard.classList.remove('is-equipped');
        if (iconBox) {
          iconBox.innerHTML = `
            <img class="empty-icon" data-local-asset="assets/images/ui/${slotMeta.emptyIcon}" alt="${slotMeta.name}">
          `;
        }
        if (reinforceTag) {
          reinforceTag.textContent = '';
          reinforceTag.style.display = 'none';
        }
        if (coreTag) {
          coreTag.textContent = '';
          coreTag.style.display = 'none';
        }
        slotCard.title = isCoord ? `${slotMeta.name}のコーデを選ぶ` : `未装備: ${slotMeta.name}\nクリックして一覧から選択`;
      }
    });

  }

  function renderSimulator() {
    renderMainSlots();
    if (state.activeCharTab === 'coord') return;
    repairAvatarSelection();
    renderSubEquipSlots();
    const lvDisp = document.getElementById('simCharLvDisplay');
    if (lvDisp) lvDisp.textContent = state.charLevel;
    const genderBadge = document.getElementById('genderToggleBtn');
    if (genderBadge) genderBadge.textContent = state.charGender;
    const jobBox = document.querySelector('.job-name-box');
    if (jobBox) jobBox.textContent = state.job.name;

    const { charPow, charInt, charSpd, charVit, charLuk, totalPow, totalInt, totalSpd, totalVit, totalLuk, finalAtk, finalDef, finalMat, finalMdf, finalHp, finalSp, totalCapture, totalExpPercent, equipMov, totalHprPercent, totalSprPercent, totalDrnPercent, activeSetEffects, avatarStats, avatiaMults, slateEffects, slateCompositionNeedsVerification } = calculateSimulatorStats(state);
    state.slateEffects = slateEffects;
    state.slateCompositionNeedsVerification = slateCompositionNeedsVerification;
    renderActiveSetEffects(activeSetEffects);
    renderAvatarActiveStats(avatarStats, avatiaMults);
    window.ChocSlate?.render();

    // Render Base Stats (Left column in stats table: 2, 2, 156, 2, 71)
    const basePowEl = document.getElementById('statBasePow');
    if (basePowEl) basePowEl.textContent = charPow;
    const baseIntEl = document.getElementById('statBaseInt');
    if (baseIntEl) baseIntEl.textContent = charInt;
    const baseSpdEl = document.getElementById('statBaseSpd');
    if (baseSpdEl) baseSpdEl.textContent = charSpd;
    const baseVitEl = document.getElementById('statBaseVit');
    if (baseVitEl) baseVitEl.textContent = charVit;
    const baseLukEl = document.getElementById('statBaseLuk');
    if (baseLukEl) baseLukEl.textContent = charLuk;

    // Render Equip Additions (Right column in stats table: "+ xxx")
    const totalPowEl = document.getElementById('simTotalPow');
    if (totalPowEl) totalPowEl.textContent = totalPow;
    const totalIntEl = document.getElementById('simTotalInt');
    if (totalIntEl) totalIntEl.textContent = totalInt;
    const totalSpdEl = document.getElementById('simTotalSpd');
    if (totalSpdEl) totalSpdEl.textContent = totalSpd;
    const totalVitEl = document.getElementById('simTotalVit');
    if (totalVitEl) totalVitEl.textContent = totalVit;
    const totalLukEl = document.getElementById('simTotalLuk');
    if (totalLukEl) totalLukEl.textContent = totalLuk;

    // Update Bottom stats board
    const hpEl = document.getElementById('simFinalHp');
    if (hpEl) hpEl.textContent = finalHp.toLocaleString();
    const spEl = document.getElementById('simFinalMp');
    if (spEl) spEl.textContent = finalSp.toLocaleString();
    const atkEl = document.getElementById('simFinalAtk');
    if (atkEl) atkEl.textContent = finalAtk.toLocaleString();
    const defEl = document.getElementById('simFinalDef');
    if (defEl) defEl.textContent = finalDef.toLocaleString();
    const matEl = document.getElementById('simFinalMat');
    if (matEl) matEl.textContent = finalMat.toLocaleString();
    const mdfEl = document.getElementById('simFinalMdf');
    if (mdfEl) mdfEl.textContent = finalMdf.toLocaleString();

    // Special stats (Capture, EXP, MOV, HPR, SPR, DRN)
    const capEl = document.getElementById('simTotalCapture');
    if (capEl) capEl.textContent = `+${totalCapture.toFixed(1)}%`;
    const expEl = document.getElementById('simTotalExp');
    if (expEl) expEl.textContent = `${(1.0 + totalExpPercent / 100).toFixed(2)}倍`;
    const movEl = document.getElementById('simFinalMov');
    if (movEl) movEl.textContent = equipMov > 0 ? `${278 + equipMov}` : '278';
    const hprEl = document.getElementById('simTotalHpr');
    if (hprEl) hprEl.textContent = `+${totalHprPercent.toFixed(1)}%`;
    const sprEl = document.getElementById('simTotalSpr');
    if (sprEl) sprEl.textContent = `+${totalSprPercent.toFixed(1)}%`;
    const drnEl = document.getElementById('simTotalDrn');
    if (drnEl) drnEl.textContent = `${totalDrnPercent}`;
    if (!window.ChocDopingUI?.render()) window.ChocBoost?.render();
  }

  // Open Detail Modal (Item Tooltip Full Dialog)
  function openDetailModal(itemId) {
    const item = state.itemMap.get(itemId);
    if (!item) return;

    const modal = document.getElementById('itemDetailModal');
    const content = document.getElementById('modalContent');
    if (!modal || !content) return;

    const iconSrc = item.icon ? `assets/images/icons/${item.icon}` : 'assets/images/ui/game/Equip_Hand.png';
    const isEquipped = state.currentEquip[item.slot] && state.currentEquip[item.slot].id === item.id;

    const statsGrid = [];
    if (item.atk) statsGrid.push(`<div>ATK: <strong style="color: #ea580c;">${item.atk}</strong></div>`);
    if (item.def) statsGrid.push(`<div>DEF: <strong style="color: #0284c7;">${item.def}</strong></div>`);
    if (item.mat) statsGrid.push(`<div>MAT: <strong style="color: #8b5cf6;">${item.mat}</strong></div>`);
    if (item.mdf) statsGrid.push(`<div>MDF: <strong style="color: #6366f1;">${item.mdf}</strong></div>`);
    if (item.pow) statsGrid.push(`<div>POW: <strong>${item.pow}</strong></div>`);
    if (item.int) statsGrid.push(`<div>INT: <strong>${item.int}</strong></div>`);
    if (item.spd) statsGrid.push(`<div>SPD: <strong>${item.spd}</strong></div>`);
    if (item.vit) statsGrid.push(`<div>VIT: <strong>${item.vit}</strong></div>`);
    if (item.luk) statsGrid.push(`<div>LUK: <strong>${item.luk}</strong></div>`);
    if (item.hp)  statsGrid.push(`<div>HP: <strong style="color: #10b981;">+${item.hp}</strong></div>`);
    if (item.mp)  statsGrid.push(`<div>SP: <strong style="color: #06b6d4;">+${item.mp}</strong></div>`);
    if (item.mov) statsGrid.push(`<div>MOV: <strong>+${item.mov}</strong></div>`);

    let abilitiesHtml = '';
    if (item.abilities && item.abilities.length > 0) {
      abilitiesHtml = `
        <div style="font-size: 0.78rem; font-weight: 800; color: #db2777; margin-bottom: 4px;">★ 特殊能力 · セット効果</div>
        <div class="modal-abilities-list">
          ${item.abilities.map(a => `
            <div class="modal-ability-item">
              <span>✦</span>
              <span>${a.text}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    content.innerHTML = `
      <div class="detail-modal-header">
        <div class="item-icon-box" style="width: 52px; height: 52px;">
          <img data-local-asset="${iconSrc}" style="width: 44px; height: 44px; object-fit: contain; image-rendering: pixelated;" alt="${item.name}">
        </div>
        <div style="flex: 1;">
          <div class="modal-item-name">${item.name}</div>
          <div class="modal-item-kana">${item.kana || ''}</div>
          <div class="item-badges" style="margin-top: 4px;">
            <span class="mini-badge badge-part">${item.part}</span>
            <span class="mini-badge badge-lv">装備Lv ${item.lv}</span>
            <span class="mini-badge">${({'-1':'共用','0':'男性','1':'女性'})[item.sex] || '条件未確認'}</span>
            <span class="game-element"${item.attr_name ? ` data-element="${item.attr_name}"` : ''}>${item.attr_name ? item.attr_name + '属性' : '属性未確認'}</span>
            ${item.capture > 0 ? `<span class="mini-badge badge-capture">捕獲率+${item.capture}%</span>` : ''}
            ${item.exp > 0 ? `<span class="mini-badge" style="background: rgba(52, 211, 153, 0.2); color: #34d399;">EXP+${item.exp}%</span>` : ''}
          </div>
        </div>
      </div>

      <div class="modal-stats-section">
        <div style="font-size: 0.78rem; font-weight: 800; color: var(--win-navy); margin-bottom: 6px;">基本ステータス補正</div>
        <div class="modal-stats-grid">
          ${statsGrid.join('') || '<div style="grid-column: 1 / -1; color: var(--archive-muted);">補正なし</div>'}
        </div>
      </div>

      ${abilitiesHtml}

      ${item.desc ? `
        <div class="modal-desc-box">
          ${item.desc.replace(/\\n|\n/g, '<br>')}
        </div>
      ` : ''}

      <div style="display: flex; justify-content: flex-end; gap: 8px;">
        <button type="button" class="btn-equip-toggle modal-action-equip" data-id="${item.id}" style="padding: 10px 24px; font-size: 0.88rem;">
          ${isEquipped ? '✓ 装着中 (外す)' : '＋ この部位に装備する'}
        </button>
      </div>
    `;

    const toggleBtn = content.querySelector('.modal-action-equip');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        toggleEquipItem(item.id);
        modal.classList.remove('active');
      });
    }

    modal.classList.add('active');
  }

  // Expose state for external modules (e.g. BazaarChecker, test runner)
  window.__CHOCOTTO_APP_STATE__ = state;
  window.equipAppRenderSim = renderSimulator;
  window.equipAppSwitchTab = switchCharTab;
  window.ChocAvatarCatalog = {normalize: normalizeAvatarEquipment, noteMigration: noteAvatarMigration};

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
