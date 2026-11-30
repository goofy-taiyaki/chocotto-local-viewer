/**
 * チョコットランド 特殊コアマスターデータ (全558種)
 * ゲームクライアントデータ原本 (EnchantItem.XML, ItemList.XML, ItemAbilityList.XML, MonsterSpecies.XML, MonsterList.XML) より完全生成
 * 部位適性コード、発動条件 (Condition)、種族特攻・耐性完全フォーマット対応
 */
(function(window) {
  'use strict';

  window.CHOCORTO_SPECIAL_CORES_DATA = [
  {
    "no": 1,
    "icon": "I_611684.png",
    "iid": 12010001,
    "name": "特殊コアⅠ[意思を継ぐ者]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+50 / MAT+50 / DEF+50",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 2,
    "icon": "I_611691.png",
    "iid": 12010002,
    "name": "特殊コアⅠ[幽幻]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが30以上のとき"
      }
    ]
  },
  {
    "no": 3,
    "icon": "I_611691.png",
    "iid": 12010003,
    "name": "特殊コアⅠ[夢見]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "INT+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが30以上のとき"
      }
    ]
  },
  {
    "no": 4,
    "icon": "I_611691.png",
    "iid": 12010004,
    "name": "特殊コアⅠ[霞滝]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが40以上のとき"
      }
    ]
  },
  {
    "no": 5,
    "icon": "I_611691.png",
    "iid": 12010005,
    "name": "特殊コアⅠ[混沌]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが40以上のとき"
      }
    ]
  },
  {
    "no": 6,
    "icon": "I_611691.png",
    "iid": 12010006,
    "name": "特殊コアⅠ[精鋭]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "POW+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが40以上のとき"
      }
    ]
  },
  {
    "no": 7,
    "icon": "I_611691.png",
    "iid": 12010007,
    "name": "特殊コアⅠ[悠久]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが50以上のとき"
      }
    ]
  },
  {
    "no": 8,
    "icon": "I_611684.png",
    "iid": 12010008,
    "name": "特殊コアⅠ[真面目な]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1 / POW-1",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 9,
    "icon": "I_611684.png",
    "iid": 12010009,
    "name": "特殊コアⅠ[元気な]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1 / INT-1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 10,
    "icon": "I_611684.png",
    "iid": 12010010,
    "name": "特殊コアⅠ[見習い]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+5 / POW+3 / POW+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "pow_3",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが20以下のとき"
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが40以下のとき"
      },
      {
        "slotIndex": 3,
        "aid": 18,
        "statKey": "pow_3",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが60以下のとき"
      }
    ]
  },
  {
    "no": 11,
    "icon": "I_611684.png",
    "iid": 12010011,
    "name": "特殊コアⅠ[未熟な]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+5 / INT+3 / INT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "int_3",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが20以下のとき"
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが40以下のとき"
      },
      {
        "slotIndex": 3,
        "aid": 19,
        "statKey": "int_3",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが60以下のとき"
      }
    ]
  },
  {
    "no": 12,
    "icon": "I_611685.png",
    "iid": 12010012,
    "name": "特殊コアⅠ[慎重な]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1 / LUK-1",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 13,
    "icon": "I_611685.png",
    "iid": 12010013,
    "name": "特殊コアⅠ[鋭い]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1 / VIT-1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 14,
    "icon": "I_611685.png",
    "iid": 12010014,
    "name": "特殊コアⅠ[軽い]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1 / POW-1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 15,
    "icon": "I_611685.png",
    "iid": 12010015,
    "name": "特殊コアⅠ[扱いやすい]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+10 / VIT+1 / SPD+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "spd_3",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが30以下のとき"
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが50以下のとき"
      },
      {
        "slotIndex": 3,
        "aid": 20,
        "statKey": "spd_3",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 16,
    "icon": "I_611689.png",
    "iid": 12010016,
    "name": "特殊コアⅠ[ビビリな]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1 / POW-1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": -1,
        "max": -1,
        "default": -1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 17,
    "icon": "I_611683.png",
    "iid": 12010017,
    "name": "特殊コアⅠ[磨かれた]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "ATK+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが30以上のとき"
      }
    ]
  },
  {
    "no": 18,
    "icon": "I_611683.png",
    "iid": 12010018,
    "name": "特殊コアⅠ[厚みのある]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "DEF+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが30以上のとき"
      }
    ]
  },
  {
    "no": 19,
    "icon": "I_611683.png",
    "iid": 12010019,
    "name": "特殊コアⅠ[脅威の]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAT+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが30以上のとき"
      }
    ]
  },
  {
    "no": 20,
    "icon": "I_611683.png",
    "iid": 12010020,
    "name": "特殊コアⅠ[不思議な]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MDF+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "mdf_1",
        "label": "MDF",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 43,
        "statKey": "mdf_1",
        "statLabel": "MDF",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが30以上のとき"
      }
    ]
  },
  {
    "no": 21,
    "icon": "I_611684.png",
    "iid": 12020001,
    "name": "特殊コアⅡ[強い]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 22,
    "icon": "I_611684.png",
    "iid": 12020002,
    "name": "特殊コアⅡ[賢い]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 23,
    "icon": "I_611684.png",
    "iid": 12020003,
    "name": "特殊コアⅡ[速い]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 24,
    "icon": "I_611684.png",
    "iid": 12020004,
    "name": "特殊コアⅡ[硬い]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 25,
    "icon": "I_611684.png",
    "iid": 12020005,
    "name": "特殊コアⅡ[運が良い]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 26,
    "icon": "I_611685.png",
    "iid": 12020006,
    "name": "特殊コアⅡ[強力な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 27,
    "icon": "I_611685.png",
    "iid": 12020007,
    "name": "特殊コアⅡ[優秀な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 28,
    "icon": "I_611685.png",
    "iid": 12020008,
    "name": "特殊コアⅡ[迅速な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 29,
    "icon": "I_611685.png",
    "iid": 12020009,
    "name": "特殊コアⅡ[頑丈な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 30,
    "icon": "I_611685.png",
    "iid": 12020010,
    "name": "特殊コアⅡ[幸運な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 31,
    "icon": "I_611689.png",
    "iid": 12020011,
    "name": "特殊コアⅡ[輝かしい]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 32,
    "icon": "I_611684.png",
    "iid": 12030001,
    "name": "特殊コアⅢ[刺々しい]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜3 / LUK-2",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": -2,
        "max": -2,
        "default": -2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが30以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": -2,
        "max": -2,
        "default": -2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 33,
    "icon": "I_611684.png",
    "iid": 12030002,
    "name": "特殊コアⅢ[荒削りな]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが50以上のとき"
      }
    ]
  },
  {
    "no": 34,
    "icon": "I_611684.png",
    "iid": 12030003,
    "name": "特殊コアⅢ[暴走した]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが50以上のとき"
      }
    ]
  },
  {
    "no": 35,
    "icon": "I_611685.png",
    "iid": 12030004,
    "name": "特殊コアⅢ[重量感のある]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜3 / SPD-2",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": -2,
        "max": -2,
        "default": -2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが30以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": -2,
        "max": -2,
        "default": -2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 36,
    "icon": "I_611685.png",
    "iid": 12030005,
    "name": "特殊コアⅢ[堅固な]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが50以上のとき"
      }
    ]
  },
  {
    "no": 37,
    "icon": "I_611685.png",
    "iid": 12030006,
    "name": "特殊コアⅢ[魔封の]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MDF+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "mdf_1",
        "label": "MDF",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 43,
        "statKey": "mdf_1",
        "statLabel": "MDF",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが50以上のとき"
      }
    ]
  },
  {
    "no": 38,
    "icon": "I_611689.png",
    "iid": 12030007,
    "name": "特殊コアⅢ[孤独な]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+300 / MAX SP+300 / DEF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      }
    ]
  },
  {
    "no": 39,
    "icon": "I_611689.png",
    "iid": 12030008,
    "name": "特殊コアⅢ[盗賊の必撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+30 / ATK+50 / ATK+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 2,
        "condText": "シーフの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 2,
        "condText": "シーフの\nLvが60以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 2,
        "condText": "シーフの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 40,
    "icon": "I_611689.png",
    "iid": 12030009,
    "name": "特殊コアⅢ[聖職者の必撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+30 / ATK+50 / ATK+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 2,
        "condText": "プリーストの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 2,
        "condText": "プリーストの\nLvが60以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 2,
        "condText": "プリーストの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 41,
    "icon": "I_611689.png",
    "iid": 12030010,
    "name": "特殊コアⅢ[忍者の必撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+30 / ATK+50 / ATK+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 2,
        "condText": "ニンジャの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 2,
        "condText": "ニンジャの\nLvが60以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 2,
        "condText": "ニンジャの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 42,
    "icon": "I_611689.png",
    "iid": 12030011,
    "name": "特殊コアⅢ[聖騎士の必撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+30 / ATK+50 / ATK+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 2,
        "condText": "ホーリーナイトの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 2,
        "condText": "ホーリーナイトの\nLvが60以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 2,
        "condText": "ホーリーナイトの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 43,
    "icon": "I_611684.png",
    "iid": 12040001,
    "name": "特殊コアⅣ[攻撃的な]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+2 / ATK+4 / ATK+6",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが40以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが50以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが60以上のとき"
      }
    ]
  },
  {
    "no": 44,
    "icon": "I_611684.png",
    "iid": 12040002,
    "name": "特殊コアⅣ[武術鍛錬]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+5 / ATK+10 / ATK+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが5以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが8以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが10以上のとき"
      }
    ]
  },
  {
    "no": 45,
    "icon": "I_611684.png",
    "iid": 12040003,
    "name": "特殊コアⅣ[魔術鍛錬]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+5 / MAT+10 / MAT+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが5以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが8以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが10以上のとき"
      }
    ]
  },
  {
    "no": 46,
    "icon": "I_611685.png",
    "iid": 12040004,
    "name": "特殊コアⅣ[守備的な]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2 / DEF+4 / DEF+6",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが40以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが50以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが60以上のとき"
      }
    ]
  },
  {
    "no": 47,
    "icon": "I_611685.png",
    "iid": 12040005,
    "name": "特殊コアⅣ[武術修練]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+5 / DEF+10 / DEF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが5以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが8以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが10以上のとき"
      }
    ]
  },
  {
    "no": 48,
    "icon": "I_611685.png",
    "iid": 12040006,
    "name": "特殊コアⅣ[魔術修練]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MDF+5 / MDF+10 / MDF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "mdf_1",
        "label": "MDF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mdf_3",
        "label": "MDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 43,
        "statKey": "mdf_1",
        "statLabel": "MDF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが5以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが8以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 43,
        "statKey": "mdf_3",
        "statLabel": "MDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが10以上のとき"
      }
    ]
  },
  {
    "no": 49,
    "icon": "I_611689.png",
    "iid": 12040007,
    "name": "特殊コアⅣ[一匹狼]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500 / MAX SP+500 / DEF+50",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      }
    ]
  },
  {
    "no": 50,
    "icon": "I_611684.png",
    "iid": 12050001,
    "name": "特殊コアⅤ[一騎当千]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+100 / MAT+100 / MAX HP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      }
    ]
  },
  {
    "no": 51,
    "icon": "I_611684.png",
    "iid": 12050002,
    "name": "特殊コアⅤ[英雄の]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+50 / POW+10 / INT+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "int_3",
        "label": "INT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 19,
        "statKey": "int_3",
        "statLabel": "INT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 52,
    "icon": "I_611685.png",
    "iid": 12050003,
    "name": "特殊コアⅤ[国士無双]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / DEF+100 / MDF+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      },
      {
        "key": "mdf_3",
        "label": "MDF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 3,
        "aid": 43,
        "statKey": "mdf_3",
        "statLabel": "MDF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      }
    ]
  },
  {
    "no": 53,
    "icon": "I_611685.png",
    "iid": 12050004,
    "name": "特殊コアⅤ[女神の]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / DEF+50 / VIT+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "vit_3",
        "label": "VIT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 21,
        "statKey": "vit_3",
        "statLabel": "VIT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 54,
    "icon": "I_611689.png",
    "iid": 12050005,
    "name": "特殊コアⅤ[孤高の戦士]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+20 / INT+20 / VIT+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "vit_3",
        "label": "VIT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      },
      {
        "slotIndex": 3,
        "aid": 21,
        "statKey": "vit_3",
        "statLabel": "VIT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が1人のとき"
      }
    ]
  },
  {
    "no": 55,
    "icon": "I_611689.png",
    "iid": 12050006,
    "name": "特殊コアⅤ[剣士の極み]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+7 / POW+7 / POW+7",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "pow_3",
        "label": "POW",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 3,
        "condText": "ファイターの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 3,
        "condText": "ホーリーナイトの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 18,
        "statKey": "pow_3",
        "statLabel": "POW",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 3,
        "condText": "サムライの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 56,
    "icon": "I_611689.png",
    "iid": 12050007,
    "name": "特殊コアⅤ[魔術の極み]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "INT+7 / INT+7 / INT+7",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "int_3",
        "label": "INT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 3,
        "condText": "メイジの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 3,
        "condText": "プリーストの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 19,
        "statKey": "int_3",
        "statLabel": "INT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 3,
        "condText": "ソーサラーの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 57,
    "icon": "I_611689.png",
    "iid": 12050008,
    "name": "特殊コアⅤ[技巧の極み]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+7 / LUK+7",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 3,
        "condText": "シーフの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 3,
        "condText": "ニンジャの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 58,
    "icon": "I_611689.png",
    "iid": 12050009,
    "name": "特殊コアⅤ[疎通の極み]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "PAT+50 / PDF+50",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_328_1",
        "label": "PAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "aid_329_2",
        "label": "PDF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 328,
        "statKey": "aid_328_1",
        "statLabel": "PAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 3,
        "condText": "ペットライザーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 329,
        "statKey": "aid_329_2",
        "statLabel": "PDF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 3,
        "condText": "レンジャーの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 59,
    "icon": "I_611684.png",
    "iid": 12010021,
    "name": "特殊コアⅠ[練習用1]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 60,
    "icon": "I_611684.png",
    "iid": 12020012,
    "name": "特殊コアⅡ[練習用2]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 61,
    "icon": "I_611684.png",
    "iid": 12030012,
    "name": "特殊コアⅢ[練習用3]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 62,
    "icon": "I_611691.png",
    "iid": 12010022,
    "name": "特殊コアⅠ[神域]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが55以上のとき"
      }
    ]
  },
  {
    "no": 63,
    "icon": "I_611691.png",
    "iid": 12010023,
    "name": "特殊コアⅠ[陰陽]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "INT+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが60以上のとき"
      }
    ]
  },
  {
    "no": 64,
    "icon": "I_611684.png",
    "iid": 12010024,
    "name": "特殊コアⅠ[素朴な]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 65,
    "icon": "I_611684.png",
    "iid": 12040008,
    "name": "特殊コアⅣ[式神]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+50 / INT+1〜10 / DEF+30",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 3,
        "condText": "グランマギアーの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 3,
        "condText": "グランマギアーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 66,
    "icon": "I_611684.png",
    "iid": 12010025,
    "name": "特殊コアⅠ[希望]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+5 / MAT+10 / MAT+15",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 3,
        "condText": "メイジの\nLvが30以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 3,
        "condText": "メイジの\nLvが50以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 3,
        "condText": "メイジの\nLvが70以上のとき"
      }
    ]
  },
  {
    "no": 67,
    "icon": "I_611684.png",
    "iid": 12010026,
    "name": "特殊コアⅠ[正義]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+5 / ATK+10 / ATK+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 3,
        "condText": "シーフの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 3,
        "condText": "シーフの\nLvが60以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 3,
        "condText": "シーフの\nLvが70以上のとき"
      }
    ]
  },
  {
    "no": 68,
    "icon": "I_611685.png",
    "iid": 12010027,
    "name": "特殊コアⅠ[再会]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+200 / MAX HP+300 / MAX HP+500",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 200,
        "max": 200,
        "default": 200,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 200,
        "max": 200,
        "default": 200,
        "isRandom": false,
        "condType": 3,
        "condText": "ニンジャの\nLvが70以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false,
        "condType": 3,
        "condText": "ニンジャの\nLvが75以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 3,
        "condText": "ニンジャの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 69,
    "icon": "I_611689.png",
    "iid": 12010028,
    "name": "特殊コアⅠ[決意]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500 / POW+5 / INT+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "int_3",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 3,
        "condText": "アベンジスタの\nLvが30以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 3,
        "condText": "アベンジスタの\nLvが50以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 19,
        "statKey": "int_3",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 3,
        "condText": "アベンジスタの\nLvが70以上のとき"
      }
    ]
  },
  {
    "no": 70,
    "icon": "I_611684.png",
    "iid": 12040009,
    "name": "特殊コアⅣ[武士]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+50 / POW+1〜10 / DEF+30",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 3,
        "condText": "ソードカイザーの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 3,
        "condText": "ソードカイザーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 71,
    "icon": "I_611689.png",
    "iid": 12010029,
    "name": "特殊コアⅠ[迎春]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / DEF+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 72,
    "icon": "I_611685.png",
    "iid": 12050010,
    "name": "特殊コアⅤ[戦律の闘剣士]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500 / POW+10 / ATK+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 2,
        "condText": "ソードカイザーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "ソードカイザーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 2,
        "condText": "ソードカイザーの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 73,
    "icon": "I_611685.png",
    "iid": 12050011,
    "name": "特殊コアⅤ[戦律の魔術師]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500 / INT+10 / MAT+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 2,
        "condText": "グランマギアーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "グランマギアーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 2,
        "condText": "グランマギアーの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 74,
    "icon": "I_611685.png",
    "iid": 12050012,
    "name": "特殊コアⅤ[戦律の狙撃手]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500 / POW+10 / INT+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "int_3",
        "label": "INT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 2,
        "condText": "アベンジスタの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "アベンジスタの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 19,
        "statKey": "int_3",
        "statLabel": "INT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "アベンジスタの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 75,
    "icon": "I_611691.png",
    "iid": 12010030,
    "name": "特殊コアⅠ[継承]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "POW+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが70以上のとき"
      }
    ]
  },
  {
    "no": 76,
    "icon": "I_611685.png",
    "iid": 12040010,
    "name": "特殊コアⅣ[竜滅]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 1,
        "condText": "キャラクターLvが70以上のとき"
      }
    ]
  },
  {
    "no": 77,
    "icon": "I_611684.png",
    "iid": 12050013,
    "name": "特殊コアⅤ[竜殺しの]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ﾄﾞﾗｺﾞﾝ系特攻+50%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_333_1",
        "label": "ﾄﾞﾗｺﾞﾝ系特攻",
        "unit": "%",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 333,
        "statKey": "aid_333_1",
        "statLabel": "ﾄﾞﾗｺﾞﾝ系特攻",
        "unit": "%",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 78,
    "icon": "I_611685.png",
    "iid": 12050014,
    "name": "特殊コアⅤ[竜封じの]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ﾄﾞﾗｺﾞﾝ系特防+20%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_334_1",
        "label": "ﾄﾞﾗｺﾞﾝ系特防",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 334,
        "statKey": "aid_334_1",
        "statLabel": "ﾄﾞﾗｺﾞﾝ系特防",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 79,
    "icon": "I_611684.png",
    "iid": 12040011,
    "name": "特殊コアⅣ[黒りんご]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+100 / DEF-100",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": -100,
        "max": -100,
        "default": -100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": -100,
        "max": -100,
        "default": -100,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 80,
    "icon": "I_611689.png",
    "iid": 12010182,
    "name": "特殊コアⅠ[獅子]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / POW+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 81,
    "icon": "I_611689.png",
    "iid": 12010183,
    "name": "特殊コアⅠ[破魔]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / INT+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 82,
    "icon": "I_611686.png",
    "iid": 12010184,
    "name": "特殊コアⅠ[暗闇の加撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "水属性へのダメージ+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_322_1",
        "label": "水属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 322,
        "statKey": "aid_322_1",
        "statLabel": "水属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 83,
    "icon": "I_611686.png",
    "iid": 12010185,
    "name": "特殊コアⅠ[焔火の加撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "火属性へのダメージ+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_318_1",
        "label": "火属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 318,
        "statKey": "aid_318_1",
        "statLabel": "火属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 84,
    "icon": "I_611686.png",
    "iid": 12010186,
    "name": "特殊コアⅠ[深水の加撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性へのダメージ+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_321_1",
        "label": "闇属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 321,
        "statKey": "aid_321_1",
        "statLabel": "闇属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 85,
    "icon": "I_611686.png",
    "iid": 12010187,
    "name": "特殊コアⅠ[堅木の加撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "木属性へのダメージ+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_319_1",
        "label": "木属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 319,
        "statKey": "aid_319_1",
        "statLabel": "木属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 86,
    "icon": "I_611686.png",
    "iid": 12010188,
    "name": "特殊コアⅠ[閃光の加撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "光属性へのダメージ+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_320_1",
        "label": "光属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 320,
        "statKey": "aid_320_1",
        "statLabel": "光属性へのダメージ",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 87,
    "icon": "I_611687.png",
    "iid": 12010189,
    "name": "特殊コアⅠ[暗闇の防撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "水属性への耐性+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_327_1",
        "label": "水属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 327,
        "statKey": "aid_327_1",
        "statLabel": "水属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 88,
    "icon": "I_611687.png",
    "iid": 12010190,
    "name": "特殊コアⅠ[焔火の防撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "火属性への耐性+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_323_1",
        "label": "火属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 323,
        "statKey": "aid_323_1",
        "statLabel": "火属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 89,
    "icon": "I_611687.png",
    "iid": 12010191,
    "name": "特殊コアⅠ[深水の防撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性への耐性+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_326_1",
        "label": "闇属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 326,
        "statKey": "aid_326_1",
        "statLabel": "闇属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 90,
    "icon": "I_611687.png",
    "iid": 12010192,
    "name": "特殊コアⅠ[堅木の防撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "木属性への耐性+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_324_1",
        "label": "木属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 324,
        "statKey": "aid_324_1",
        "statLabel": "木属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 91,
    "icon": "I_611687.png",
    "iid": 12010193,
    "name": "特殊コアⅠ[閃光の防撃]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "光属性への耐性+1%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_325_1",
        "label": "光属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 325,
        "statKey": "aid_325_1",
        "statLabel": "光属性への耐性",
        "unit": "%",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 92,
    "icon": "I_611686.png",
    "iid": 12020013,
    "name": "特殊コアⅡ[暗闇の加撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "水属性へのダメージ+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_322_1",
        "label": "水属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 322,
        "statKey": "aid_322_1",
        "statLabel": "水属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 93,
    "icon": "I_611686.png",
    "iid": 12020014,
    "name": "特殊コアⅡ[焔火の加撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "火属性へのダメージ+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_318_1",
        "label": "火属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 318,
        "statKey": "aid_318_1",
        "statLabel": "火属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 94,
    "icon": "I_611686.png",
    "iid": 12020015,
    "name": "特殊コアⅡ[深水の加撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性へのダメージ+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_321_1",
        "label": "闇属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 321,
        "statKey": "aid_321_1",
        "statLabel": "闇属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 95,
    "icon": "I_611686.png",
    "iid": 12020016,
    "name": "特殊コアⅡ[堅木の加撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "木属性へのダメージ+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_319_1",
        "label": "木属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 319,
        "statKey": "aid_319_1",
        "statLabel": "木属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 96,
    "icon": "I_611686.png",
    "iid": 12020017,
    "name": "特殊コアⅡ[閃光の加撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "光属性へのダメージ+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_320_1",
        "label": "光属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 320,
        "statKey": "aid_320_1",
        "statLabel": "光属性へのダメージ",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 97,
    "icon": "I_611687.png",
    "iid": 12020018,
    "name": "特殊コアⅡ[暗闇の防撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "水属性への耐性+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_327_1",
        "label": "水属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 327,
        "statKey": "aid_327_1",
        "statLabel": "水属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 98,
    "icon": "I_611687.png",
    "iid": 12020019,
    "name": "特殊コアⅡ[焔火の防撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "火属性への耐性+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_323_1",
        "label": "火属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 323,
        "statKey": "aid_323_1",
        "statLabel": "火属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 99,
    "icon": "I_611687.png",
    "iid": 12020020,
    "name": "特殊コアⅡ[深水の防撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性への耐性+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_326_1",
        "label": "闇属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 326,
        "statKey": "aid_326_1",
        "statLabel": "闇属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 100,
    "icon": "I_611687.png",
    "iid": 12020021,
    "name": "特殊コアⅡ[堅木の防撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "木属性への耐性+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_324_1",
        "label": "木属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 324,
        "statKey": "aid_324_1",
        "statLabel": "木属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 101,
    "icon": "I_611687.png",
    "iid": 12020022,
    "name": "特殊コアⅡ[閃光の防撃]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "光属性への耐性+2%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_325_1",
        "label": "光属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 325,
        "statKey": "aid_325_1",
        "statLabel": "光属性への耐性",
        "unit": "%",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 102,
    "icon": "I_611686.png",
    "iid": 12030013,
    "name": "特殊コアⅢ[暗闇の加撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "水属性へのダメージ+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_322_1",
        "label": "水属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 322,
        "statKey": "aid_322_1",
        "statLabel": "水属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 103,
    "icon": "I_611686.png",
    "iid": 12030014,
    "name": "特殊コアⅢ[焔火の加撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "火属性へのダメージ+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_318_1",
        "label": "火属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 318,
        "statKey": "aid_318_1",
        "statLabel": "火属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 104,
    "icon": "I_611686.png",
    "iid": 12030015,
    "name": "特殊コアⅢ[深水の加撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性へのダメージ+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_321_1",
        "label": "闇属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 321,
        "statKey": "aid_321_1",
        "statLabel": "闇属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 105,
    "icon": "I_611686.png",
    "iid": 12030016,
    "name": "特殊コアⅢ[堅木の加撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "木属性へのダメージ+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_319_1",
        "label": "木属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 319,
        "statKey": "aid_319_1",
        "statLabel": "木属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 106,
    "icon": "I_611686.png",
    "iid": 12030017,
    "name": "特殊コアⅢ[閃光の加撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "光属性へのダメージ+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_320_1",
        "label": "光属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 320,
        "statKey": "aid_320_1",
        "statLabel": "光属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 107,
    "icon": "I_611687.png",
    "iid": 12030018,
    "name": "特殊コアⅢ[暗闇の防撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "水属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_327_1",
        "label": "水属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 327,
        "statKey": "aid_327_1",
        "statLabel": "水属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 108,
    "icon": "I_611687.png",
    "iid": 12030019,
    "name": "特殊コアⅢ[焔火の防撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "火属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_323_1",
        "label": "火属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 323,
        "statKey": "aid_323_1",
        "statLabel": "火属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 109,
    "icon": "I_611687.png",
    "iid": 12030020,
    "name": "特殊コアⅢ[深水の防撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_326_1",
        "label": "闇属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 326,
        "statKey": "aid_326_1",
        "statLabel": "闇属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 110,
    "icon": "I_611687.png",
    "iid": 12030021,
    "name": "特殊コアⅢ[堅木の防撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "木属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_324_1",
        "label": "木属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 324,
        "statKey": "aid_324_1",
        "statLabel": "木属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 111,
    "icon": "I_611687.png",
    "iid": 12030022,
    "name": "特殊コアⅢ[閃光の防撃]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "光属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_325_1",
        "label": "光属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 325,
        "statKey": "aid_325_1",
        "statLabel": "光属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 112,
    "icon": "I_611686.png",
    "iid": 12040012,
    "name": "特殊コアⅣ[暗闇の加撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "水属性へのダメージ+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_322_1",
        "label": "水属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 322,
        "statKey": "aid_322_1",
        "statLabel": "水属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 113,
    "icon": "I_611686.png",
    "iid": 12040013,
    "name": "特殊コアⅣ[焔火の加撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "火属性へのダメージ+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_318_1",
        "label": "火属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 318,
        "statKey": "aid_318_1",
        "statLabel": "火属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 114,
    "icon": "I_611686.png",
    "iid": 12040014,
    "name": "特殊コアⅣ[深水の加撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性へのダメージ+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_321_1",
        "label": "闇属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 321,
        "statKey": "aid_321_1",
        "statLabel": "闇属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 115,
    "icon": "I_611686.png",
    "iid": 12040015,
    "name": "特殊コアⅣ[堅木の加撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "木属性へのダメージ+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_319_1",
        "label": "木属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 319,
        "statKey": "aid_319_1",
        "statLabel": "木属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 116,
    "icon": "I_611686.png",
    "iid": 12040016,
    "name": "特殊コアⅣ[閃光の加撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "光属性へのダメージ+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_320_1",
        "label": "光属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 320,
        "statKey": "aid_320_1",
        "statLabel": "光属性へのダメージ",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 117,
    "icon": "I_611687.png",
    "iid": 12040017,
    "name": "特殊コアⅣ[暗闇の防撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "水属性への耐性+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_327_1",
        "label": "水属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 327,
        "statKey": "aid_327_1",
        "statLabel": "水属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 118,
    "icon": "I_611687.png",
    "iid": 12040018,
    "name": "特殊コアⅣ[焔火の防撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "火属性への耐性+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_323_1",
        "label": "火属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 323,
        "statKey": "aid_323_1",
        "statLabel": "火属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 119,
    "icon": "I_611687.png",
    "iid": 12040019,
    "name": "特殊コアⅣ[深水の防撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性への耐性+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_326_1",
        "label": "闇属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 326,
        "statKey": "aid_326_1",
        "statLabel": "闇属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 120,
    "icon": "I_611687.png",
    "iid": 12040020,
    "name": "特殊コアⅣ[堅木の防撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "木属性への耐性+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_324_1",
        "label": "木属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 324,
        "statKey": "aid_324_1",
        "statLabel": "木属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 121,
    "icon": "I_611687.png",
    "iid": 12040021,
    "name": "特殊コアⅣ[閃光の防撃]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "光属性への耐性+4%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_325_1",
        "label": "光属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 325,
        "statKey": "aid_325_1",
        "statLabel": "光属性への耐性",
        "unit": "%",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 122,
    "icon": "I_611686.png",
    "iid": 12050015,
    "name": "特殊コアⅤ[暗闇の加撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "水属性へのダメージ+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_322_1",
        "label": "水属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 322,
        "statKey": "aid_322_1",
        "statLabel": "水属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 123,
    "icon": "I_611686.png",
    "iid": 12050016,
    "name": "特殊コアⅤ[焔火の加撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "火属性へのダメージ+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_318_1",
        "label": "火属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 318,
        "statKey": "aid_318_1",
        "statLabel": "火属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 124,
    "icon": "I_611686.png",
    "iid": 12050017,
    "name": "特殊コアⅤ[深水の加撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性へのダメージ+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_321_1",
        "label": "闇属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 321,
        "statKey": "aid_321_1",
        "statLabel": "闇属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 125,
    "icon": "I_611686.png",
    "iid": 12050018,
    "name": "特殊コアⅤ[堅木の加撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "木属性へのダメージ+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_319_1",
        "label": "木属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 319,
        "statKey": "aid_319_1",
        "statLabel": "木属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 126,
    "icon": "I_611686.png",
    "iid": 12050019,
    "name": "特殊コアⅤ[閃光の加撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "光属性へのダメージ+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_320_1",
        "label": "光属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 320,
        "statKey": "aid_320_1",
        "statLabel": "光属性へのダメージ",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 127,
    "icon": "I_611687.png",
    "iid": 12050020,
    "name": "特殊コアⅤ[暗闇の防撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "水属性への耐性+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_327_1",
        "label": "水属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 327,
        "statKey": "aid_327_1",
        "statLabel": "水属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 128,
    "icon": "I_611687.png",
    "iid": 12050021,
    "name": "特殊コアⅤ[焔火の防撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "火属性への耐性+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_323_1",
        "label": "火属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 323,
        "statKey": "aid_323_1",
        "statLabel": "火属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 129,
    "icon": "I_611687.png",
    "iid": 12050022,
    "name": "特殊コアⅤ[深水の防撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性への耐性+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_326_1",
        "label": "闇属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 326,
        "statKey": "aid_326_1",
        "statLabel": "闇属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 130,
    "icon": "I_611687.png",
    "iid": 12050023,
    "name": "特殊コアⅤ[堅木の防撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "木属性への耐性+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_324_1",
        "label": "木属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 324,
        "statKey": "aid_324_1",
        "statLabel": "木属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 131,
    "icon": "I_611687.png",
    "iid": 12050024,
    "name": "特殊コアⅤ[閃光の防撃]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "光属性への耐性+5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_325_1",
        "label": "光属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 325,
        "statKey": "aid_325_1",
        "statLabel": "光属性への耐性",
        "unit": "%",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 132,
    "icon": "I_611683.png",
    "iid": 12010194,
    "name": "特殊コアⅠ[怪力の]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "POW+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 133,
    "icon": "I_611683.png",
    "iid": 12010195,
    "name": "特殊コアⅠ[賢才の]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "INT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 134,
    "icon": "I_611683.png",
    "iid": 12010196,
    "name": "特殊コアⅠ[強堅の]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "VIT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 135,
    "icon": "I_611683.png",
    "iid": 12020023,
    "name": "特殊コアⅡ[怪力の]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "POW+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 136,
    "icon": "I_611683.png",
    "iid": 12020024,
    "name": "特殊コアⅡ[賢才の]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "INT+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 137,
    "icon": "I_611683.png",
    "iid": 12020025,
    "name": "特殊コアⅡ[強堅の]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "VIT+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 138,
    "icon": "I_611683.png",
    "iid": 12030023,
    "name": "特殊コアⅢ[怪力の]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "POW+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 139,
    "icon": "I_611683.png",
    "iid": 12030024,
    "name": "特殊コアⅢ[賢才の]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "INT+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 140,
    "icon": "I_611683.png",
    "iid": 12030025,
    "name": "特殊コアⅢ[強堅の]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "VIT+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 141,
    "icon": "I_611684.png",
    "iid": 12050025,
    "name": "特殊コアⅤ[聖宝の]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+11 / INT+11 / VIT+11",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false
      },
      {
        "key": "vit_3",
        "label": "VIT",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 21,
        "statKey": "vit_3",
        "statLabel": "VIT",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 142,
    "icon": "I_611683.png",
    "iid": 12010197,
    "name": "特殊コアⅠ[上弦の月]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAX HP+861",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 861,
        "max": 861,
        "default": 861,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 861,
        "max": 861,
        "default": 861,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 143,
    "icon": "I_611683.png",
    "iid": 12010198,
    "name": "特殊コアⅠ[下弦の月]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAX SP+861",
    "hasRandom": false,
    "stats": [
      {
        "key": "mp_1",
        "label": "MAX SP",
        "unit": "",
        "min": 861,
        "max": 861,
        "default": 861,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 309,
        "statKey": "mp_1",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 861,
        "max": 861,
        "default": 861,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 144,
    "icon": "I_611685.png",
    "iid": 12010199,
    "name": "特殊コアⅠ[謹賀新年]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1〜2018",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2018,
        "default": 2018,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2018,
        "default": 2018,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 145,
    "icon": "I_611689.png",
    "iid": 12010200,
    "name": "特殊コアⅠ[初夢]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / SPD+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 146,
    "icon": "I_611685.png",
    "iid": 12010201,
    "name": "特殊コアⅠ[富士]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+10 / DEF+10 / MAT+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 147,
    "icon": "I_611685.png",
    "iid": 12020026,
    "name": "特殊コアⅡ[鷹]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+20 / DEF+20 / MAT+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 148,
    "icon": "I_611685.png",
    "iid": 12030026,
    "name": "特殊コアⅢ[茄子]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+30 / DEF+30 / MAT+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 149,
    "icon": "I_611684.png",
    "iid": 12040022,
    "name": "特殊コアⅣ[彷徨]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "PAT+50 / SPD+1〜10 / DEF+30",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_328_1",
        "label": "PAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 328,
        "statKey": "aid_328_1",
        "statLabel": "PAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 3,
        "condText": "デュアルスターの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 3,
        "condText": "デュアルスターの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 150,
    "icon": "I_611685.png",
    "iid": 12040023,
    "name": "特殊コアⅣ[震撼の狙撃手]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+20 / LUK+1〜10 / MAX HP+500",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 2,
        "condText": "アベンジスタの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "アベンジスタの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 151,
    "icon": "I_611687.png",
    "iid": 12010202,
    "name": "特殊コアⅠ[一喜一憂]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "ATK-1〜1",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": -1,
        "max": 1,
        "default": 1,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": -1,
        "max": 1,
        "default": 1,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 152,
    "icon": "I_611687.png",
    "iid": 12020027,
    "name": "特殊コアⅡ[二束三文]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+2〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 2,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 2,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 153,
    "icon": "I_611687.png",
    "iid": 12030027,
    "name": "特殊コアⅢ[三日天下]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+3〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 3,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 3,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 154,
    "icon": "I_611687.png",
    "iid": 12040024,
    "name": "特殊コアⅣ[百花繚乱]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+10 / MAX HP+1〜100",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 100,
        "default": 100,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 100,
        "default": 100,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 155,
    "icon": "I_611687.png",
    "iid": 12050026,
    "name": "特殊コアⅤ[千差万別]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+10 / MAX HP+1〜1000 / MAX SP+1〜1000",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 1000,
        "default": 1000,
        "isRandom": true
      },
      {
        "key": "mp_3",
        "label": "MAX SP",
        "unit": "",
        "min": 1,
        "max": 1000,
        "default": 1000,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 1000,
        "default": 1000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 309,
        "statKey": "mp_3",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1,
        "max": 1000,
        "default": 1000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 156,
    "icon": "I_611686.png",
    "iid": 12030028,
    "name": "特殊コアⅢ[千客万来]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+10 / MAX HP+1000 / MAX SP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "mp_3",
        "label": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 309,
        "statKey": "mp_3",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 157,
    "icon": "I_611685.png",
    "iid": 12050027,
    "name": "特殊コアⅤ[戦律の聖騎士]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500 / VIT+10 / DEF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 2,
        "condText": "シルドセイバーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "シルドセイバーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 2,
        "condText": "シルドセイバーの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 158,
    "icon": "I_611685.png",
    "iid": 12050028,
    "name": "特殊コアⅤ[戦律の指揮官]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500 / SPD+10 / PDF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "aid_329_3",
        "label": "PDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 2,
        "condText": "デュアルスターの\nLvが80以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "デュアルスターの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 329,
        "statKey": "aid_329_3",
        "statLabel": "PDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 2,
        "condText": "デュアルスターの\nLvが80以上のとき"
      }
    ]
  },
  {
    "no": 159,
    "icon": "I_611685.png",
    "iid": 12030029,
    "name": "特殊コアⅢ[栄誉の闘剣士]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜10 / ATK+10",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "ソードカイザーの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "ソードカイザーの\nLvが50以上のとき"
      }
    ]
  },
  {
    "no": 160,
    "icon": "I_611685.png",
    "iid": 12030030,
    "name": "特殊コアⅢ[栄誉の魔術師]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜10 / MAT+10",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "グランマギアーの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "グランマギアーの\nLvが50以上のとき"
      }
    ]
  },
  {
    "no": 161,
    "icon": "I_611685.png",
    "iid": 12030031,
    "name": "特殊コアⅢ[栄誉の狙撃手]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1〜10 / ATK+10",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "アベンジスタの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "アベンジスタの\nLvが50以上のとき"
      }
    ]
  },
  {
    "no": 162,
    "icon": "I_611685.png",
    "iid": 12030032,
    "name": "特殊コアⅢ[栄誉の聖騎士]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜10 / DEF+10",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "シルドセイバーの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "シルドセイバーの\nLvが50以上のとき"
      }
    ]
  },
  {
    "no": 163,
    "icon": "I_611685.png",
    "iid": 12030033,
    "name": "特殊コアⅢ[栄誉の指揮官]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜10 / PDF+10",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "aid_329_2",
        "label": "PDF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "デュアルスターの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 329,
        "statKey": "aid_329_2",
        "statLabel": "PDF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 2,
        "condText": "デュアルスターの\nLvが50以上のとき"
      }
    ]
  },
  {
    "no": 164,
    "icon": "I_611685.png",
    "iid": 12040025,
    "name": "特殊コアⅣ[震撼の聖騎士]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+20 / VIT+1〜10 / MAX HP+500",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 2,
        "condText": "シルドセイバーの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "シルドセイバーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 165,
    "icon": "I_611685.png",
    "iid": 12010203,
    "name": "特殊コアⅠ[訓練用1]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 166,
    "icon": "I_611685.png",
    "iid": 12020028,
    "name": "特殊コアⅡ[訓練用2]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 167,
    "icon": "I_611685.png",
    "iid": 12030034,
    "name": "特殊コアⅢ[訓練用3]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 168,
    "icon": "I_611686.png",
    "iid": 12010204,
    "name": "特殊コアⅠ[太公望]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 169,
    "icon": "I_611689.png",
    "iid": 12050029,
    "name": "特殊コアⅤ[仲間との絆]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+15 / INT+15 / MAX HP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が2〜6人のとき"
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が2〜6人のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が2〜6人のとき"
      }
    ]
  },
  {
    "no": 170,
    "icon": "I_611686.png",
    "iid": 12020029,
    "name": "特殊コアⅡ[社交的な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 171,
    "icon": "I_611687.png",
    "iid": 12020030,
    "name": "特殊コアⅡ[友好的な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 172,
    "icon": "I_611689.png",
    "iid": 12010205,
    "name": "特殊コアⅠ[修練用1]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MDF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "mdf_1",
        "label": "MDF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 43,
        "statKey": "mdf_1",
        "statLabel": "MDF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 173,
    "icon": "I_611689.png",
    "iid": 12020031,
    "name": "特殊コアⅡ[修練用2]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MDF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "mdf_1",
        "label": "MDF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 43,
        "statKey": "mdf_1",
        "statLabel": "MDF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 174,
    "icon": "I_611689.png",
    "iid": 12030035,
    "name": "特殊コアⅢ[修練用3]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MDF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "mdf_1",
        "label": "MDF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 43,
        "statKey": "mdf_1",
        "statLabel": "MDF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 175,
    "icon": "I_611689.png",
    "iid": 12040026,
    "name": "特殊コアⅣ[魔術の嗜み]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "INT+5 / VIT+5 / LUK+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 3,
        "condText": "メイジの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 3,
        "condText": "プリーストの\nLvが50以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 3,
        "condText": "ソーサラーの\nLvが50以上のとき"
      }
    ]
  },
  {
    "no": 176,
    "icon": "I_611683.png",
    "iid": 12010206,
    "name": "特殊コアⅠ[高速の]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "SPD+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 177,
    "icon": "I_611683.png",
    "iid": 12010207,
    "name": "特殊コアⅠ[開運の]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 178,
    "icon": "I_611683.png",
    "iid": 12020032,
    "name": "特殊コアⅡ[高速の]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "SPD+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 179,
    "icon": "I_611683.png",
    "iid": 12020033,
    "name": "特殊コアⅡ[開運の]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "LUK+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 180,
    "icon": "I_611683.png",
    "iid": 12030036,
    "name": "特殊コアⅢ[高速の]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "SPD+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 181,
    "icon": "I_611683.png",
    "iid": 12030037,
    "name": "特殊コアⅢ[開運の]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "LUK+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 182,
    "icon": "I_611684.png",
    "iid": 12040027,
    "name": "特殊コアⅣ[鋭斬]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+50 / LUK+1〜10 / MAX HP+500",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 3,
        "condText": "アベンジスタの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 3,
        "condText": "アベンジスタの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 183,
    "icon": "I_611689.png",
    "iid": 12040028,
    "name": "特殊コアⅣ[剣士の嗜み]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+5 / SPD+5 / LUK+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 3,
        "condText": "ファイターの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 3,
        "condText": "シーフの\nLvが50以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 3,
        "condText": "サムライの\nLvが50以上のとき"
      }
    ]
  },
  {
    "no": 184,
    "icon": "I_611691.png",
    "iid": 12010208,
    "name": "特殊コアⅠ[霧隠]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 1,
        "condText": "キャラクターLvが65以上のとき"
      }
    ]
  },
  {
    "no": 185,
    "icon": "I_611685.png",
    "iid": 12040029,
    "name": "特殊コアⅣ[震撃の闘剣士]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+20 / POW+1〜10 / MAX HP+500",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 2,
        "condText": "ソードカイザーの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "ソードカイザーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 186,
    "icon": "I_611685.png",
    "iid": 12040030,
    "name": "特殊コアⅣ[震撃の指揮官]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "PDF+20 / SPD+1〜10 / MAX HP+500",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_329_1",
        "label": "PDF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 329,
        "statKey": "aid_329_1",
        "statLabel": "PDF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 2,
        "condText": "デュアルスターの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "デュアルスターの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 187,
    "icon": "I_611685.png",
    "iid": 12010209,
    "name": "特殊コアⅠ[乱世]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "POW+5 / INT+5 / LUK+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 188,
    "icon": "I_611685.png",
    "iid": 12010210,
    "name": "特殊コアⅠ[泰平]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "POW+8 / INT+8 / LUK+8",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 189,
    "icon": "I_611689.png",
    "iid": 12010211,
    "name": "特殊コアⅠ[福徳]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / LUK+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 190,
    "icon": "I_611685.png",
    "iid": 12010212,
    "name": "特殊コアⅠ[平成]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+1〜31 / DEF+1〜31 / MAT+1〜31",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 31,
        "default": 31,
        "isRandom": true
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 31,
        "default": 31,
        "isRandom": true
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 1,
        "max": 31,
        "default": 31,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 31,
        "default": 31,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 31,
        "default": 31,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 1,
        "max": 31,
        "default": 31,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 191,
    "icon": "I_611685.png",
    "iid": 12010219,
    "name": "特殊コアⅠ[翼賛-都-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "無名尊王鎧への耐性+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_352_1",
        "label": "無名尊王鎧への耐性",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 352,
        "statKey": "aid_352_1",
        "statLabel": "無名尊王鎧への耐性",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 6,
        "condText": "無名尊王鎧と交戦時"
      }
    ]
  },
  {
    "no": 192,
    "icon": "I_611688.png",
    "iid": 12010220,
    "name": "特殊コアⅠ[令和]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 193,
    "icon": "I_611685.png",
    "iid": 12010221,
    "name": "特殊コアⅠ[翼賛-戯N-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "クロザーノン・ファントムへの耐性+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_352_1",
        "label": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 352,
        "statKey": "aid_352_1",
        "statLabel": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 6,
        "condText": "クロザーノン・ファントムと交戦時"
      }
    ]
  },
  {
    "no": 194,
    "icon": "I_611685.png",
    "iid": 12010222,
    "name": "特殊コアⅠ[翼賛-戯H-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "クロザーノン・ファントムへの耐性+5000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_352_1",
        "label": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 5000,
        "max": 5000,
        "default": 5000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 352,
        "statKey": "aid_352_1",
        "statLabel": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 5000,
        "max": 5000,
        "default": 5000,
        "isRandom": false,
        "condType": 6,
        "condText": "クロザーノン・ファントムと交戦時"
      }
    ]
  },
  {
    "no": 195,
    "icon": "I_611685.png",
    "iid": 12010223,
    "name": "特殊コアⅠ[翼賛-戯E-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "クロザーノン・ファントムへの耐性+7000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_352_1",
        "label": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 7000,
        "max": 7000,
        "default": 7000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 352,
        "statKey": "aid_352_1",
        "statLabel": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 7000,
        "max": 7000,
        "default": 7000,
        "isRandom": false,
        "condType": 6,
        "condText": "クロザーノン・ファントムと交戦時"
      }
    ]
  },
  {
    "no": 196,
    "icon": "I_611685.png",
    "iid": 12010224,
    "name": "特殊コアⅠ[翼賛-戯D-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "クロザーノン・ファントムへの耐性+10000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_352_1",
        "label": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 10000,
        "max": 10000,
        "default": 10000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 352,
        "statKey": "aid_352_1",
        "statLabel": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 10000,
        "max": 10000,
        "default": 10000,
        "isRandom": false,
        "condType": 6,
        "condText": "クロザーノン・ファントムと交戦時"
      }
    ]
  },
  {
    "no": 197,
    "icon": "I_611689.png",
    "iid": 12020034,
    "name": "特殊コアⅡ[親和的な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 198,
    "icon": "I_611691.png",
    "iid": 12020035,
    "name": "特殊コアⅡ[融和的な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 199,
    "icon": "I_611685.png",
    "iid": 12010225,
    "name": "特殊コアⅠ[翼賛-喰-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "セイラム・シルエットへの耐性+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_352_1",
        "label": "セイラム・シルエットへの耐性",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 352,
        "statKey": "aid_352_1",
        "statLabel": "セイラム・シルエットへの耐性",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 6,
        "condText": "セイラム・シルエットと交戦時"
      }
    ]
  },
  {
    "no": 200,
    "icon": "I_611683.png",
    "iid": 12010226,
    "name": "特殊コアⅠ[生命の]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAX HP+500",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 201,
    "icon": "I_611683.png",
    "iid": 12020036,
    "name": "特殊コアⅡ[生命の]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAX HP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 202,
    "icon": "I_611683.png",
    "iid": 12030038,
    "name": "特殊コアⅢ[生命の]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAX HP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 203,
    "icon": "I_611685.png",
    "iid": 12040031,
    "name": "特殊コアⅣ[震撼の魔術師]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+20 / INT+1〜10 / MAX HP+500",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 2,
        "condText": "グランマギアーの\nLvが50以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 2,
        "condText": "グランマギアーの\nLvが80以上のとき"
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 5,
        "condText": "錬成Lvが6以上のとき"
      }
    ]
  },
  {
    "no": 204,
    "icon": "I_611685.png",
    "iid": 12010227,
    "name": "特殊コアⅠ[翼賛-式-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "大鬼級オモカネへの耐性+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_352_1",
        "label": "大鬼級オモカネへの耐性",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 352,
        "statKey": "aid_352_1",
        "statLabel": "大鬼級オモカネへの耐性",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 6,
        "condText": "大鬼級オモカネと交戦時"
      }
    ]
  },
  {
    "no": 205,
    "icon": "I_611687.png",
    "iid": 12010228,
    "name": "特殊コアⅠ[波乗り]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+730 / MAX SP+73",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 730,
        "max": 730,
        "default": 730,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 73,
        "max": 73,
        "default": 73,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 730,
        "max": 730,
        "default": 730,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 73,
        "max": 73,
        "default": 73,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 206,
    "icon": "I_611691.png",
    "iid": 12010229,
    "name": "特殊コアⅠ[サマー]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+73 / MAX SP+730",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 73,
        "max": 73,
        "default": 73,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 730,
        "max": 730,
        "default": 730,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 73,
        "max": 73,
        "default": 73,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 730,
        "max": 730,
        "default": 730,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 207,
    "icon": "I_611684.png",
    "iid": 12010230,
    "name": "特殊コアⅠ[翼賛-百-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "風来丸へのダメージ+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_351_1",
        "label": "風来丸へのダメージ",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 351,
        "statKey": "aid_351_1",
        "statLabel": "風来丸へのダメージ",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 6,
        "condText": "風来丸と交戦時"
      }
    ]
  },
  {
    "no": 208,
    "icon": "I_611689.png",
    "iid": 12010231,
    "name": "特殊コアⅠ[トリック]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "HP自動回復+1.0〜4.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_33_1",
        "label": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 40,
        "default": 40,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 33,
        "statKey": "aid_33_1",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 40,
        "default": 40,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 209,
    "icon": "I_611686.png",
    "iid": 12010232,
    "name": "特殊コアⅠ[トリート]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "SP自動回復+1.0〜4.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_34_1",
        "label": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 40,
        "default": 40,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 34,
        "statKey": "aid_34_1",
        "statLabel": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 40,
        "default": 40,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 210,
    "icon": "I_611685.png",
    "iid": 12010233,
    "name": "特殊コアⅠ[寿春]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "妖怪系特防+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_334_1",
        "label": "妖怪系特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 334,
        "statKey": "aid_334_1",
        "statLabel": "妖怪系特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 211,
    "icon": "I_611689.png",
    "iid": 12010234,
    "name": "特殊コアⅠ[安寧]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / VIT+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 212,
    "icon": "I_611684.png",
    "iid": 12020037,
    "name": "特殊コアⅡ[協調的な]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 213,
    "icon": "I_611688.png",
    "iid": 12020038,
    "name": "特殊コアⅡ[ドライブ]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "PMT+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_330_1",
        "label": "PMT",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 330,
        "statKey": "aid_330_1",
        "statLabel": "PMT",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 214,
    "icon": "I_611684.png",
    "iid": 12010235,
    "name": "特殊コアⅠ[分解]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "物質系特攻+1〜8%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_333_1",
        "label": "物質系特攻",
        "unit": "%",
        "min": 1,
        "max": 8,
        "default": 8,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 333,
        "statKey": "aid_333_1",
        "statLabel": "物質系特攻",
        "unit": "%",
        "min": 1,
        "max": 8,
        "default": 8,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 215,
    "icon": "I_611684.png",
    "iid": 12030039,
    "name": "特殊コアⅢ[崩壊]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "物質系特攻+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_333_1",
        "label": "物質系特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 333,
        "statKey": "aid_333_1",
        "statLabel": "物質系特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 216,
    "icon": "I_611689.png",
    "iid": 12050030,
    "name": "特殊コアⅤ[悠遠の剣豪]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+22 / 光属性への耐性+3% / 水属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 22,
        "max": 22,
        "default": 22,
        "isRandom": false
      },
      {
        "key": "aid_325_2",
        "label": "光属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "aid_327_3",
        "label": "水属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 22,
        "max": 22,
        "default": 22,
        "isRandom": false,
        "condType": 3,
        "condText": "ソードカイザーの\nLvが99以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 325,
        "statKey": "aid_325_2",
        "statLabel": "光属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が2〜2人のとき"
      },
      {
        "slotIndex": 3,
        "aid": 327,
        "statKey": "aid_327_3",
        "statLabel": "水属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が2〜2人のとき"
      }
    ]
  },
  {
    "no": 217,
    "icon": "I_611689.png",
    "iid": 12050031,
    "name": "特殊コアⅤ[悠遠の賢豪]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "INT+22 / 光属性への耐性+3% / 水属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 22,
        "max": 22,
        "default": 22,
        "isRandom": false
      },
      {
        "key": "aid_325_2",
        "label": "光属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "aid_327_3",
        "label": "水属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 22,
        "max": 22,
        "default": 22,
        "isRandom": false,
        "condType": 3,
        "condText": "グランマギアーの\nLvが99以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 325,
        "statKey": "aid_325_2",
        "statLabel": "光属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が2〜2人のとき"
      },
      {
        "slotIndex": 3,
        "aid": 327,
        "statKey": "aid_327_3",
        "statLabel": "水属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 4,
        "condText": "ルーム人数が2〜2人のとき"
      }
    ]
  },
  {
    "no": 218,
    "icon": "I_611687.png",
    "iid": 12050032,
    "name": "特殊コアⅤ[深淵]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+10 / MAX HP+1〜1000 / MAX SP+1〜1000",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 1000,
        "default": 1000,
        "isRandom": true
      },
      {
        "key": "mp_3",
        "label": "MAX SP",
        "unit": "",
        "min": 1,
        "max": 1000,
        "default": 1000,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 1000,
        "default": 1000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 309,
        "statKey": "mp_3",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1,
        "max": 1000,
        "default": 1000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 219,
    "icon": "I_611687.png",
    "iid": 12010236,
    "name": "特殊コアⅠ[晴天]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+80〜800 / MAX SP+80",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 80,
        "max": 800,
        "default": 800,
        "isRandom": true
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 80,
        "max": 800,
        "default": 800,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 220,
    "icon": "I_611691.png",
    "iid": 12010237,
    "name": "特殊コアⅠ[青空]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+80 / MAX SP+80〜800",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 80,
        "max": 800,
        "default": 800,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 80,
        "max": 800,
        "default": 800,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 221,
    "icon": "I_611684.png",
    "iid": 12050033,
    "name": "特殊コアⅤ[神獣の闘気]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+12 / VIT+12 / ATK+15〜30",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 222,
    "icon": "I_611684.png",
    "iid": 12050034,
    "name": "特殊コアⅤ[神獣の賢才]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+12 / VIT+12 / MAT+15〜30",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 223,
    "icon": "I_611684.png",
    "iid": 12010238,
    "name": "特殊コアⅠ[南瓜]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "PAT+1〜31 / PDF+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_328_1",
        "label": "PAT",
        "unit": "",
        "min": 1,
        "max": 31,
        "default": 31,
        "isRandom": true
      },
      {
        "key": "aid_329_2",
        "label": "PDF",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 328,
        "statKey": "aid_328_1",
        "statLabel": "PAT",
        "unit": "",
        "min": 1,
        "max": 31,
        "default": 31,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 329,
        "statKey": "aid_329_2",
        "statLabel": "PDF",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 224,
    "icon": "I_611690.png",
    "iid": 12010239,
    "name": "特殊コアⅠ[良薬]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "HP自動回復+1.0% / SP自動回復+1.0〜2.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_33_1",
        "label": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "aid_34_2",
        "label": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 33,
        "statKey": "aid_33_1",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 34,
        "statKey": "aid_34_2",
        "statLabel": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 225,
    "icon": "I_611690.png",
    "iid": 12020039,
    "name": "特殊コアⅡ[名薬]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "HP自動回復+2.0% / SP自動回復+1.0〜4.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_33_1",
        "label": "HP自動回復",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "aid_34_2",
        "label": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 40,
        "default": 40,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 33,
        "statKey": "aid_33_1",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 34,
        "statKey": "aid_34_2",
        "statLabel": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 40,
        "default": 40,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 226,
    "icon": "I_611690.png",
    "iid": 12030040,
    "name": "特殊コアⅢ[妙薬]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "HP自動回復+4.0% / SP自動回復+1.0〜6.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_33_1",
        "label": "HP自動回復",
        "unit": "%",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false
      },
      {
        "key": "aid_34_2",
        "label": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 60,
        "default": 60,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 33,
        "statKey": "aid_33_1",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 34,
        "statKey": "aid_34_2",
        "statLabel": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 60,
        "default": 60,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 227,
    "icon": "I_611685.png",
    "iid": 12010240,
    "name": "特殊コアⅠ[運否天賦]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1〜2021 / LUK-15〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2021,
        "default": 2021,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": -15,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2021,
        "default": 2021,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": -15,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 228,
    "icon": "I_611689.png",
    "iid": 12010241,
    "name": "特殊コアⅠ[神妙]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / MDF+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 229,
    "icon": "I_611688.png",
    "iid": 12020040,
    "name": "特殊コアⅡ[ファング]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "PAT+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_328_1",
        "label": "PAT",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 328,
        "statKey": "aid_328_1",
        "statLabel": "PAT",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 230,
    "icon": "I_611689.png",
    "iid": 12050035,
    "name": "特殊コアⅤ[力の解放]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜5 / POW+1〜5 / POW+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "pow_3",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 18,
        "statKey": "pow_3",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 231,
    "icon": "I_611689.png",
    "iid": 12050036,
    "name": "特殊コアⅤ[魔の解放]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜5 / INT+1〜5 / INT+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "int_3",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 19,
        "statKey": "int_3",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 232,
    "icon": "I_611689.png",
    "iid": 12050037,
    "name": "特殊コアⅤ[体の解放]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜5 / VIT+1〜5 / VIT+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "vit_3",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 21,
        "statKey": "vit_3",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 233,
    "icon": "I_611689.png",
    "iid": 12050038,
    "name": "特殊コアⅤ[速の解放]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜5 / SPD+1〜5 / SPD+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "spd_3",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 20,
        "statKey": "spd_3",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 234,
    "icon": "I_611689.png",
    "iid": 12050039,
    "name": "特殊コアⅤ[運の解放]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1〜5 / LUK+1〜5 / LUK+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 235,
    "icon": "I_611690.png",
    "iid": 12010242,
    "name": "特殊コアⅠ[歌姫]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 236,
    "icon": "I_611691.png",
    "iid": 12010243,
    "name": "特殊コアⅠ[光耀]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 237,
    "icon": "I_611688.png",
    "iid": 12010244,
    "name": "特殊コアⅠ[心音]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 238,
    "icon": "I_611689.png",
    "iid": 12010245,
    "name": "特殊コアⅠ[朧気]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "INT+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 239,
    "icon": "I_611687.png",
    "iid": 12010246,
    "name": "特殊コアⅠ[清逸]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "MAX SP+500",
    "hasRandom": false,
    "stats": [
      {
        "key": "mp_1",
        "label": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 309,
        "statKey": "mp_1",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 240,
    "icon": "I_611686.png",
    "iid": 12010247,
    "name": "特殊コアⅠ[暗然]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 241,
    "icon": "I_611689.png",
    "iid": 12010248,
    "name": "特殊コアⅠ[大勇]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 242,
    "icon": "I_611689.png",
    "iid": 12010249,
    "name": "特殊コアⅠ[攻飾]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 243,
    "icon": "I_611689.png",
    "iid": 12010250,
    "name": "特殊コアⅠ[魔飾]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 244,
    "icon": "I_611689.png",
    "iid": 12010252,
    "name": "特殊コアⅠ[動飾]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MOV+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "mov_1",
        "label": "MOV",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 24,
        "statKey": "mov_1",
        "statLabel": "MOV",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 245,
    "icon": "I_611689.png",
    "iid": 12010251,
    "name": "特殊コアⅠ[防飾]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 246,
    "icon": "I_611689.png",
    "iid": 12010253,
    "name": "特殊コアⅠ[気充]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "SP自動回復+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_34_1",
        "label": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 34,
        "statKey": "aid_34_1",
        "statLabel": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 247,
    "icon": "I_611688.png",
    "iid": 12010254,
    "name": "特殊コアⅠ[想像]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 248,
    "icon": "I_611688.png",
    "iid": 12020041,
    "name": "特殊コアⅡ[夢想]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜2",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 249,
    "icon": "I_611688.png",
    "iid": 12030041,
    "name": "特殊コアⅢ[妄想]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 250,
    "icon": "I_611688.png",
    "iid": 12040032,
    "name": "特殊コアⅣ[空想]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 251,
    "icon": "I_611688.png",
    "iid": 12050040,
    "name": "特殊コアⅤ[幻想]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 252,
    "icon": "I_611684.png",
    "iid": 12030042,
    "name": "特殊コアⅢ[シンパシー]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+2.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 253,
    "icon": "I_611687.png",
    "iid": 12010255,
    "name": "特殊コアⅠ[菊]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+72〜871 / MAX SP+72",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 72,
        "max": 871,
        "default": 871,
        "isRandom": true
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 72,
        "max": 72,
        "default": 72,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 72,
        "max": 871,
        "default": 871,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 72,
        "max": 72,
        "default": 72,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 254,
    "icon": "I_611691.png",
    "iid": 12010256,
    "name": "特殊コアⅠ[牡丹]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+72 / MAX SP+72〜871",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 72,
        "max": 72,
        "default": 72,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 72,
        "max": 871,
        "default": 871,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 72,
        "max": 72,
        "default": 72,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 72,
        "max": 871,
        "default": 871,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 255,
    "icon": "I_611684.png",
    "iid": 12010257,
    "name": "特殊コアⅠ[迎火]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜5 / SPD+1〜5 / LUK+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 256,
    "icon": "I_611684.png",
    "iid": 12010258,
    "name": "特殊コアⅠ[送火]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜5 / SPD+1〜5 / LUK+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 257,
    "icon": "I_611685.png",
    "iid": 12010259,
    "name": "特殊コアⅠ[翼賛-戯U-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "クロザーノン・ファントムへの耐性+15000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_352_1",
        "label": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 15000,
        "max": 15000,
        "default": 15000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 352,
        "statKey": "aid_352_1",
        "statLabel": "クロザーノン・ファントムへの耐性",
        "unit": "",
        "min": 15000,
        "max": 15000,
        "default": 15000,
        "isRandom": false,
        "condType": 6,
        "condText": "クロザーノン・ファントムと交戦時"
      }
    ]
  },
  {
    "no": 258,
    "icon": "I_611685.png",
    "iid": 12010260,
    "name": "特殊コアⅠ[福始]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1〜2022 / SPD-15〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2022,
        "default": 2022,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": -15,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2022,
        "default": 2022,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": -15,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 259,
    "icon": "I_611689.png",
    "iid": 12010261,
    "name": "特殊コアⅠ[豊楽]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / MAT+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 260,
    "icon": "I_611688.png",
    "iid": 12020042,
    "name": "特殊コアⅡ[タワー]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "PDF+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_329_1",
        "label": "PDF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 329,
        "statKey": "aid_329_1",
        "statLabel": "PDF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 261,
    "icon": "I_611690.png",
    "iid": 12010262,
    "name": "特殊コアⅠ[発芽]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 262,
    "icon": "I_611690.png",
    "iid": 12020043,
    "name": "特殊コアⅡ[本葉]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 263,
    "icon": "I_611690.png",
    "iid": 12030043,
    "name": "特殊コアⅢ[開花]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+5〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 264,
    "icon": "I_611689.png",
    "iid": 12050041,
    "name": "特殊コアⅤ[珠光焔耀]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1〜7 / SPD+10",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 3,
        "condText": "アベンジスタの\nLvが99以上のとき"
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 3,
        "condText": "アベンジスタの\nLvが99以上のとき"
      }
    ]
  },
  {
    "no": 265,
    "icon": "I_611690.png",
    "iid": 12010263,
    "name": "特殊コアⅠ[初生］",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 266,
    "icon": "I_611690.png",
    "iid": 12020044,
    "name": "特殊コアⅡ[換羽]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 267,
    "icon": "I_611690.png",
    "iid": 12030044,
    "name": "特殊コアⅢ[羽搏]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+5〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 268,
    "icon": "I_611686.png",
    "iid": 12040033,
    "name": "特殊コアⅣ[宣告]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+5〜15 / MDF+5〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 269,
    "icon": "I_611686.png",
    "iid": 12050042,
    "name": "特殊コアⅤ[告解]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+10〜25 / MDF+10〜25",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 25,
        "default": 25,
        "isRandom": true
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 10,
        "max": 25,
        "default": 25,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 25,
        "default": 25,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 10,
        "max": 25,
        "default": 25,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 270,
    "icon": "I_611684.png",
    "iid": 12050043,
    "name": "特殊コアⅤ［百雷］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜5 / SPD+1〜5 / SPD+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "spd_3",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 20,
        "statKey": "spd_3",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 271,
    "icon": "I_611689.png",
    "iid": 12050044,
    "name": "特殊コアⅤ［雷光］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "光属性へのダメージ+3% / 光属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_320_1",
        "label": "光属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "aid_325_2",
        "label": "光属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 320,
        "statKey": "aid_320_1",
        "statLabel": "光属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 325,
        "statKey": "aid_325_2",
        "statLabel": "光属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 272,
    "icon": "I_611684.png",
    "iid": 12010264,
    "name": "特殊コアⅠ[生真面目]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 273,
    "icon": "I_611684.png",
    "iid": 12010265,
    "name": "特殊コアⅠ[活発]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 274,
    "icon": "I_611683.png",
    "iid": 12010266,
    "name": "特殊コアⅠ[夏照]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAX SP+500",
    "hasRandom": false,
    "stats": [
      {
        "key": "mp_1",
        "label": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 309,
        "statKey": "mp_1",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 276,
    "icon": "I_611683.png",
    "iid": 12010267,
    "name": "特殊コアⅠ[冬厚]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 277,
    "icon": "I_611684.png",
    "iid": 12010268,
    "name": "特殊コアⅠ[威秋風]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 278,
    "icon": "I_611683.png",
    "iid": 12010269,
    "name": "特殊コアⅠ[妖美な]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MDF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "mdf_1",
        "label": "MDF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 43,
        "statKey": "mdf_1",
        "statLabel": "MDF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 279,
    "icon": "I_611684.png",
    "iid": 12050045,
    "name": "特殊コアⅤ［豊樹］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜5 / VIT+1〜5 / VIT+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "vit_3",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 21,
        "statKey": "vit_3",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 280,
    "icon": "I_611689.png",
    "iid": 12050046,
    "name": "特殊コアⅤ［玄樹］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "木属性へのダメージ+3% / 木属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_319_1",
        "label": "木属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "aid_324_2",
        "label": "木属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 319,
        "statKey": "aid_319_1",
        "statLabel": "木属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 324,
        "statKey": "aid_324_2",
        "statLabel": "木属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 281,
    "icon": "I_611684.png",
    "iid": 12040034,
    "name": "特殊コアⅣ［新春］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+30 / MAT+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 282,
    "icon": "I_611683.png",
    "iid": 12040035,
    "name": "特殊コアⅣ［除夜］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "DEF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 283,
    "icon": "I_611683.png",
    "iid": 12040036,
    "name": "特殊コアⅣ［参詣］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MDF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "mdf_1",
        "label": "MDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 43,
        "statKey": "mdf_1",
        "statLabel": "MDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 284,
    "icon": "I_611684.png",
    "iid": 12030045,
    "name": "特殊コアⅢ［赤富士］",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+3 / INT+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 285,
    "icon": "I_611684.png",
    "iid": 12020045,
    "name": "特殊コアⅡ［お年玉］",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1 / INT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 286,
    "icon": "I_611683.png",
    "iid": 12020046,
    "name": "特殊コアⅡ［門松］",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "VIT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 287,
    "icon": "I_611683.png",
    "iid": 12020047,
    "name": "特殊コアⅡ［書初］",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "SPD+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 288,
    "icon": "I_611683.png",
    "iid": 12020048,
    "name": "特殊コアⅡ［七草］",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 289,
    "icon": "I_611685.png",
    "iid": 12010270,
    "name": "特殊コアⅠ[初詣]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1〜2023 / POW-15〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2023,
        "default": 2023,
        "isRandom": true
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": -15,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2023,
        "default": 2023,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": -15,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 290,
    "icon": "I_611684.png",
    "iid": 12050047,
    "name": "特殊コアⅤ［燎火］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "HP自動回復+1.0〜5.0% / SP自動回復+1.0〜5.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_33_1",
        "label": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 50,
        "default": 50,
        "isRandom": true
      },
      {
        "key": "aid_34_2",
        "label": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 50,
        "default": 50,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 33,
        "statKey": "aid_33_1",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 50,
        "default": 50,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 34,
        "statKey": "aid_34_2",
        "statLabel": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 50,
        "default": 50,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 291,
    "icon": "I_611689.png",
    "iid": 12050048,
    "name": "特殊コアⅤ［劫火］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "火属性へのダメージ+3% / 火属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_318_1",
        "label": "火属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "aid_323_2",
        "label": "火属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 318,
        "statKey": "aid_318_1",
        "statLabel": "火属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 323,
        "statKey": "aid_323_2",
        "statLabel": "火属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 292,
    "icon": "I_611689.png",
    "iid": 12040037,
    "name": "特殊コアⅣ[挑戦者]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+400 / MAX SP+400 / POW+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 400,
        "max": 400,
        "default": 400,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 400,
        "max": 400,
        "default": 400,
        "isRandom": false
      },
      {
        "key": "pow_3",
        "label": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 400,
        "max": 400,
        "default": 400,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 400,
        "max": 400,
        "default": 400,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 18,
        "statKey": "pow_3",
        "statLabel": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 293,
    "icon": "I_611689.png",
    "iid": 12040038,
    "name": "特殊コアⅣ[修練者]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+400 / MAX SP+400 / INT+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 400,
        "max": 400,
        "default": 400,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 400,
        "max": 400,
        "default": 400,
        "isRandom": false
      },
      {
        "key": "int_3",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 400,
        "max": 400,
        "default": 400,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 400,
        "max": 400,
        "default": 400,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 19,
        "statKey": "int_3",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 294,
    "icon": "I_611687.png",
    "iid": 12040039,
    "name": "特殊コアⅣ［画竜点睛］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+5 / DEF+5 / MAX HP+300",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 295,
    "icon": "I_611687.png",
    "iid": 12040040,
    "name": "特殊コアⅣ［如実知見］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+5 / MDF+5 / MAX SP+300",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "mp_3",
        "label": "MAX SP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 309,
        "statKey": "mp_3",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 296,
    "icon": "I_611689.png",
    "iid": 12060002,
    "name": "特殊コアⅥ［修羅］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+25 / ATK+15 / DEF+15",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 297,
    "icon": "I_611689.png",
    "iid": 12060003,
    "name": "特殊コアⅥ［御霊］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "INT+25 / MAT+15 / MDF+15",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      },
      {
        "key": "mdf_3",
        "label": "MDF",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 43,
        "statKey": "mdf_3",
        "statLabel": "MDF",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 298,
    "icon": "I_611687.png",
    "iid": 12060004,
    "name": "特殊コアⅥ［荒神］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+10 / MAX HP+1500 / HP自動回復+2.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      },
      {
        "key": "aid_33_3",
        "label": "HP自動回復",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 33,
        "statKey": "aid_33_3",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 299,
    "icon": "I_611687.png",
    "iid": 12060005,
    "name": "特殊コアⅥ［神祝］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+10 / MAX HP+1500 / HP自動回復+2.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      },
      {
        "key": "aid_33_3",
        "label": "HP自動回復",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 33,
        "statKey": "aid_33_3",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 300,
    "icon": "I_611689.png",
    "iid": 12050049,
    "name": "特殊コアⅤ[力の洗練]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+12",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 301,
    "icon": "I_611689.png",
    "iid": 12050050,
    "name": "特殊コアⅤ[魔の洗練]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "INT+12",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 12,
        "max": 12,
        "default": 12,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 302,
    "icon": "I_611684.png",
    "iid": 12050051,
    "name": "特殊コアⅤ[SLA-00]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜10 / DEF+10〜40 / MAX HP+1000",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 40,
        "default": 40,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 40,
        "default": 40,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 303,
    "icon": "I_611684.png",
    "iid": 12050052,
    "name": "特殊コアⅤ[SLA-01]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+8 / DEF+30 / MAX HP+800",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 800,
        "max": 800,
        "default": 800,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 800,
        "max": 800,
        "default": 800,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 304,
    "icon": "I_611688.png",
    "iid": 12010271,
    "name": "特殊コアⅠ[稲摘]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0% / MOV+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 305,
    "icon": "I_611688.png",
    "iid": 12020049,
    "name": "特殊コアⅡ[白秋]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0% / MOV+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 306,
    "icon": "I_611688.png",
    "iid": 12030046,
    "name": "特殊コアⅢ[季秋]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+1.0% / MOV+10〜20",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 307,
    "icon": "I_611684.png",
    "iid": 12020050,
    "name": "特殊コアⅡ[生真面目]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 308,
    "icon": "I_611684.png",
    "iid": 12020051,
    "name": "特殊コアⅡ[活発]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 309,
    "icon": "I_611683.png",
    "iid": 12020052,
    "name": "特殊コアⅡ[夏照]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAX SP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "mp_1",
        "label": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 309,
        "statKey": "mp_1",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 310,
    "icon": "I_611688.png",
    "iid": 12040044,
    "name": "特殊コアⅣ［出力最大］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+7 / MDF+7 / MAX SP+500",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "mp_3",
        "label": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 309,
        "statKey": "mp_3",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 311,
    "icon": "I_611688.png",
    "iid": 12040043,
    "name": "特殊コアⅣ［一刀両断］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+7 / DEF+7 / MAX HP+500",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 500,
        "default": 500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 312,
    "icon": "I_611690.png",
    "iid": 12040042,
    "name": "特殊コアⅣ［念導］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+3 / MAX SP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 313,
    "icon": "I_611690.png",
    "iid": 12040041,
    "name": "特殊コアⅣ［烙印］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+3 / MAX HP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 314,
    "icon": "I_611688.png",
    "iid": 12050056,
    "name": "特殊コアⅤ［絶脈］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+15 / INT+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 315,
    "icon": "I_611688.png",
    "iid": 12050055,
    "name": "特殊コアⅤ［無我］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+15 / POW+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 316,
    "icon": "I_611690.png",
    "iid": 12050054,
    "name": "特殊コアⅤ［瞳術］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+5 / MAX SP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 317,
    "icon": "I_611690.png",
    "iid": 12050053,
    "name": "特殊コアⅤ［残雪］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+5 / MAX HP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 318,
    "icon": "I_611688.png",
    "iid": 12060009,
    "name": "特殊コアⅥ［和光］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+25 / INT+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 319,
    "icon": "I_611688.png",
    "iid": 12060008,
    "name": "特殊コアⅥ［巫舞］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+25 / POW+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 320,
    "icon": "I_611690.png",
    "iid": 12060007,
    "name": "特殊コアⅥ［天帝］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+8 / MAX SP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 321,
    "icon": "I_611690.png",
    "iid": 12060006,
    "name": "特殊コアⅥ［蒼穹］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+8 / MAX HP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 322,
    "icon": "I_611691.png",
    "iid": 12010277,
    "name": "特殊コアⅠ［初雷］",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1 / LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 323,
    "icon": "I_611691.png",
    "iid": 12020053,
    "name": "特殊コアⅡ［雷雲］",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜2 / LUK+1〜2",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 324,
    "icon": "I_611691.png",
    "iid": 12030047,
    "name": "特殊コアⅢ［疾雷］",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜3 / LUK+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 325,
    "icon": "I_611691.png",
    "iid": 12040045,
    "name": "特殊コアⅣ［奔雷］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 80.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜4 / LUK+1〜4",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 326,
    "icon": "I_611691.png",
    "iid": 12050057,
    "name": "特殊コアⅤ［天雷］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜5 / LUK+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 327,
    "icon": "I_611691.png",
    "iid": 12060010,
    "name": "特殊コアⅥ［雷鳴轟如］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜6 / LUK+1〜6 / MAX HP+250〜500",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 250,
        "max": 500,
        "default": 500,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 250,
        "max": 500,
        "default": 500,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 328,
    "icon": "I_611684.png",
    "iid": 12050058,
    "name": "特殊コアⅤ[幻影]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+50 / ATK+35〜50 / ATK+15〜25",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 35,
        "max": 50,
        "default": 50,
        "isRandom": true
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 15,
        "max": 25,
        "default": 25,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 35,
        "max": 50,
        "default": 50,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 15,
        "max": 25,
        "default": 25,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 329,
    "icon": "I_611684.png",
    "iid": 12050059,
    "name": "特殊コアⅤ[夢幻]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+50 / MAT+35〜50 / MAT+15〜25",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 35,
        "max": 50,
        "default": 50,
        "isRandom": true
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 15,
        "max": 25,
        "default": 25,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 35,
        "max": 50,
        "default": 50,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 15,
        "max": 25,
        "default": 25,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 331,
    "icon": "I_611686.png",
    "iid": 12060011,
    "name": "特殊コアⅥ［威風］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+50 / VIT+6",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 332,
    "icon": "I_611686.png",
    "iid": 12060012,
    "name": "特殊コアⅥ［叡智］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+50 / INT+6",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 333,
    "icon": "I_611685.png",
    "iid": 12060013,
    "name": "特殊コアⅥ［気鋭］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+3000 / MAX SP-1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 3000,
        "max": 3000,
        "default": 3000,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": -1000,
        "max": -1000,
        "default": -1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 3000,
        "max": 3000,
        "default": 3000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": -1000,
        "max": -1000,
        "default": -1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 334,
    "icon": "I_611685.png",
    "iid": 12060014,
    "name": "特殊コアⅥ［怪傑］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX SP+3000 / MAX HP-1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "mp_1",
        "label": "MAX SP",
        "unit": "",
        "min": 3000,
        "max": 3000,
        "default": 3000,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": -1000,
        "max": -1000,
        "default": -1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 309,
        "statKey": "mp_1",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 3000,
        "max": 3000,
        "default": 3000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": -1000,
        "max": -1000,
        "default": -1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 335,
    "icon": "I_611686.png",
    "iid": 12050062,
    "name": "特殊コアⅤ［金剛］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+40 / VIT+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 336,
    "icon": "I_611686.png",
    "iid": 12050063,
    "name": "特殊コアⅤ［幻象］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+40 / INT+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 337,
    "icon": "I_611685.png",
    "iid": 12050064,
    "name": "特殊コアⅤ［豪放］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+2000 / MAX SP-500",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": -500,
        "max": -500,
        "default": -500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": -500,
        "max": -500,
        "default": -500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 338,
    "icon": "I_611685.png",
    "iid": 12050065,
    "name": "特殊コアⅤ［降魔］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX SP+2000 / MAX HP-500",
    "hasRandom": false,
    "stats": [
      {
        "key": "mp_1",
        "label": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": -500,
        "max": -500,
        "default": -500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 309,
        "statKey": "mp_1",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": -500,
        "max": -500,
        "default": -500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 339,
    "icon": "I_611686.png",
    "iid": 12040046,
    "name": "特殊コアⅣ［士魂］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+30 / VIT+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 340,
    "icon": "I_611686.png",
    "iid": 12040047,
    "name": "特殊コアⅣ［寂滅］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+30 / INT+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 341,
    "icon": "I_611685.png",
    "iid": 12040048,
    "name": "特殊コアⅣ［常勝］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000 / MAX SP-300",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": -300,
        "max": -300,
        "default": -300,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": -300,
        "max": -300,
        "default": -300,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 342,
    "icon": "I_611685.png",
    "iid": 12040049,
    "name": "特殊コアⅣ［呪縛］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX SP+1000 / MAX HP-300",
    "hasRandom": false,
    "stats": [
      {
        "key": "mp_1",
        "label": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": -300,
        "max": -300,
        "default": -300,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 309,
        "statKey": "mp_1",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": -300,
        "max": -300,
        "default": -300,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 343,
    "icon": "I_611684.png",
    "iid": 12060015,
    "name": "特殊コアⅥ［マリス］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+15〜20 / ATK+70〜100 / ATK+30〜50",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 15,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 70,
        "max": 100,
        "default": 100,
        "isRandom": true
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 50,
        "default": 50,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 15,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 70,
        "max": 100,
        "default": 100,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 50,
        "default": 50,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 344,
    "icon": "I_611684.png",
    "iid": 12060016,
    "name": "特殊コアⅥ［レーヴ］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+15〜20 / MAT+70〜100 / MAT+30〜50",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 15,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 70,
        "max": 100,
        "default": 100,
        "isRandom": true
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 30,
        "max": 50,
        "default": 50,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 15,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 70,
        "max": 100,
        "default": 100,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 30,
        "max": 50,
        "default": 50,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 345,
    "icon": "I_611687.png",
    "iid": 12060017,
    "name": "特殊コアⅥ［如月］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "POW+8 / ATK+15 / DEF+15",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 346,
    "icon": "I_611687.png",
    "iid": 12060018,
    "name": "特殊コアⅥ［明王］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "INT+8 / MAT+15 / MDF+15",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      },
      {
        "key": "mdf_3",
        "label": "MDF",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 43,
        "statKey": "mdf_3",
        "statLabel": "MDF",
        "unit": "",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 347,
    "icon": "I_611691.png",
    "iid": 12060019,
    "name": "特殊コアⅥ［福音］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "POW+5 / SPD+5 / LUK+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 348,
    "icon": "I_611691.png",
    "iid": 12060020,
    "name": "特殊コアⅥ［輪廻］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "INT+5 / SPD+5 / LUK+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 349,
    "icon": "I_611687.png",
    "iid": 12050066,
    "name": "特殊コアⅤ［矜持］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "POW+6 / ATK+10 / DEF+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 350,
    "icon": "I_611687.png",
    "iid": 12050067,
    "name": "特殊コアⅤ［独尊］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "INT+6 / MAT+10 / MDF+10",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mdf_3",
        "label": "MDF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 43,
        "statKey": "mdf_3",
        "statLabel": "MDF",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 351,
    "icon": "I_611691.png",
    "iid": 12050068,
    "name": "特殊コアⅤ［狂花］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "POW+4 / SPD+4 / LUK+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 352,
    "icon": "I_611691.png",
    "iid": 12050069,
    "name": "特殊コアⅤ［煌星］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "INT+4 / SPD+4 / LUK+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 353,
    "icon": "I_611687.png",
    "iid": 12040050,
    "name": "特殊コアⅣ［大鵬］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "POW+4 / ATK+5 / DEF+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 354,
    "icon": "I_611687.png",
    "iid": 12040051,
    "name": "特殊コアⅣ［崇高］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "INT+4 / MAT+5 / MDF+5",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "mdf_3",
        "label": "MDF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 43,
        "statKey": "mdf_3",
        "statLabel": "MDF",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 355,
    "icon": "I_611691.png",
    "iid": 12040052,
    "name": "特殊コアⅣ［炎天］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "POW+3 / SPD+3 / LUK+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 356,
    "icon": "I_611691.png",
    "iid": 12040053,
    "name": "特殊コアⅣ［月虹］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "INT+3 / SPD+3 / LUK+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 357,
    "icon": "I_611688.png",
    "iid": 12040054,
    "name": "特殊コアⅣ[宝燈]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+2.0% / MOV+10〜20",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 358,
    "icon": "I_611688.png",
    "iid": 12050060,
    "name": "特殊コアⅤ[籠城]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+2.0% / MOV+20〜30",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 20,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 20,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 359,
    "icon": "I_611690.png",
    "iid": 12060022,
    "name": "特殊コアⅥ［紫電］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "POW+8 / MAX HP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 360,
    "icon": "I_611690.png",
    "iid": 12060023,
    "name": "特殊コアⅥ［朧月］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+8 / MAX SP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 361,
    "icon": "I_611685.png",
    "iid": 12060024,
    "name": "特殊コアⅥ［玲瓏］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+10 / DEF+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 362,
    "icon": "I_611685.png",
    "iid": 12060025,
    "name": "特殊コアⅥ［斑鳩］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+10 / MDF+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 363,
    "icon": "I_611690.png",
    "iid": 12050071,
    "name": "特殊コアⅤ［霹靂］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "POW+6 / MAX HP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 364,
    "icon": "I_611690.png",
    "iid": 12050072,
    "name": "特殊コアⅤ［夕虹］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+6 / MAX SP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 365,
    "icon": "I_611685.png",
    "iid": 12050073,
    "name": "特殊コアⅤ［花影］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+8 / DEF+80",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 366,
    "icon": "I_611685.png",
    "iid": 12050074,
    "name": "特殊コアⅤ［翡翠］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+8 / MDF+80",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 8,
        "max": 8,
        "default": 8,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 367,
    "icon": "I_611690.png",
    "iid": 12040056,
    "name": "特殊コアⅣ［殲滅］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "POW+4 / MAX HP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 368,
    "icon": "I_611690.png",
    "iid": 12040057,
    "name": "特殊コアⅣ［慟哭］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+4 / MAX SP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 369,
    "icon": "I_611685.png",
    "iid": 12040058,
    "name": "特殊コアⅣ［勇士］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+6 / DEF+60",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 60,
        "max": 60,
        "default": 60,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 60,
        "max": 60,
        "default": 60,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 370,
    "icon": "I_611685.png",
    "iid": 12040059,
    "name": "特殊コアⅣ［鳳蝶］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+6 / MDF+60",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 60,
        "max": 60,
        "default": 60,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 60,
        "max": 60,
        "default": 60,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 371,
    "icon": "I_611686.png",
    "iid": 12010278,
    "name": "特殊コアⅠ［水禍］",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1 / VIT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 372,
    "icon": "I_611686.png",
    "iid": 12020054,
    "name": "特殊コアⅡ［逆波］",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜2 / VIT+1〜2",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 373,
    "icon": "I_611686.png",
    "iid": 12030048,
    "name": "特殊コアⅢ［渦潮］",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜3 / VIT+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 374,
    "icon": "I_611686.png",
    "iid": 12040055,
    "name": "特殊コアⅣ［千波］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜4 / VIT+1〜4",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 375,
    "icon": "I_611686.png",
    "iid": 12050070,
    "name": "特殊コアⅤ［凄雨］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜5 / VIT+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 376,
    "icon": "I_611686.png",
    "iid": 12060021,
    "name": "特殊コアⅥ［三尺秋水］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜6 / VIT+1〜6 / MAX HP+250〜500",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 250,
        "max": 500,
        "default": 500,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 250,
        "max": 500,
        "default": 500,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 377,
    "icon": "I_611688.png",
    "iid": 12060027,
    "name": "特殊コアⅥ[霊獣との絆]",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "経験値獲得率+3.0% / MOV+25〜40",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_35_1",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 25,
        "max": 40,
        "default": 40,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 35,
        "statKey": "aid_35_1",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 25,
        "max": 40,
        "default": 40,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 378,
    "icon": "I_611688.png",
    "iid": 12060028,
    "name": "特殊コアⅥ［一閃］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "POW+4 / SPD+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 379,
    "icon": "I_611688.png",
    "iid": 12060029,
    "name": "特殊コアⅥ［暁闇］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "INT+4 / SPD+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 380,
    "icon": "I_611686.png",
    "iid": 12060030,
    "name": "特殊コアⅥ［剣豪］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+30 / SPD+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 381,
    "icon": "I_611686.png",
    "iid": 12060031,
    "name": "特殊コアⅥ［輝光］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+30 / SPD+4",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 4,
        "max": 4,
        "default": 4,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 382,
    "icon": "I_611688.png",
    "iid": 12050076,
    "name": "特殊コアⅤ［一心］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "POW+3 / SPD+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 383,
    "icon": "I_611688.png",
    "iid": 12050077,
    "name": "特殊コアⅤ［怒涛］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "INT+3 / SPD+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 384,
    "icon": "I_611686.png",
    "iid": 12050078,
    "name": "特殊コアⅤ［泰然］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+20 / SPD+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 385,
    "icon": "I_611686.png",
    "iid": 12050079,
    "name": "特殊コアⅤ［凌駕］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+20 / SPD+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 386,
    "icon": "I_611688.png",
    "iid": 12040061,
    "name": "特殊コアⅣ［闘魂］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "POW+2 / SPD+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 387,
    "icon": "I_611688.png",
    "iid": 12040062,
    "name": "特殊コアⅣ［飛翔］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "INT+2 / SPD+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 388,
    "icon": "I_611686.png",
    "iid": 12040063,
    "name": "特殊コアⅣ［破戒］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+10 / SPD+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 389,
    "icon": "I_611686.png",
    "iid": 12040064,
    "name": "特殊コアⅣ［風雅］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+10 / SPD+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 390,
    "icon": "I_611684.png",
    "iid": 12050080,
    "name": "特殊コアⅤ［泉龍］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1〜5 / LUK+1〜5 / LUK+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 391,
    "icon": "I_611689.png",
    "iid": 12050081,
    "name": "特殊コアⅤ［龍水］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性へのダメージ+3% / 闇属性への耐性+3%",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_321_1",
        "label": "闇属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "aid_326_2",
        "label": "闇属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 321,
        "statKey": "aid_321_1",
        "statLabel": "闇属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 326,
        "statKey": "aid_326_2",
        "statLabel": "闇属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 392,
    "icon": "I_611690.png",
    "iid": 12010279,
    "name": "特殊コアⅠ[線香]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 393,
    "icon": "I_611690.png",
    "iid": 12020055,
    "name": "特殊コアⅡ[菊花]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜2",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 394,
    "icon": "I_611690.png",
    "iid": 12030049,
    "name": "特殊コアⅢ[花芯]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 395,
    "icon": "I_611690.png",
    "iid": 12040060,
    "name": "特殊コアⅣ[乱玉]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜4",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 396,
    "icon": "I_611690.png",
    "iid": 12050075,
    "name": "特殊コアⅤ[夏思出]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 397,
    "icon": "I_611690.png",
    "iid": 12060026,
    "name": "特殊コアⅥ[打上花火]",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜6 / LUK+1〜4",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 398,
    "icon": "I_611689.png",
    "iid": 12060032,
    "name": "特殊コアⅥ［鳳雛］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+25 / DEF+50 / MAX HP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 399,
    "icon": "I_611689.png",
    "iid": 12060033,
    "name": "特殊コアⅥ［閻王］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+25 / MDF+50 / MAX HP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 25,
        "max": 25,
        "default": 25,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 400,
    "icon": "I_611691.png",
    "iid": 12060034,
    "name": "特殊コアⅥ［叢雲］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+7 / DEF+50",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 401,
    "icon": "I_611691.png",
    "iid": 12060035,
    "name": "特殊コアⅥ［朧夜］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+7 / MDF+50",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 50,
        "max": 50,
        "default": 50,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 402,
    "icon": "I_611689.png",
    "iid": 12050082,
    "name": "特殊コアⅤ［白鷹］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+22 / DEF+40 / MAX HP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 22,
        "max": 22,
        "default": 22,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 22,
        "max": 22,
        "default": 22,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 403,
    "icon": "I_611689.png",
    "iid": 12050083,
    "name": "特殊コアⅤ［光芒］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+22 / MDF+40 / MAX HP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 22,
        "max": 22,
        "default": 22,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 22,
        "max": 22,
        "default": 22,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 404,
    "icon": "I_611691.png",
    "iid": 12050084,
    "name": "特殊コアⅤ［虎狼］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+6 / DEF+40",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 405,
    "icon": "I_611691.png",
    "iid": 12050085,
    "name": "特殊コアⅤ［駆逐］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+6 / MDF+40",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 6,
        "max": 6,
        "default": 6,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 40,
        "max": 40,
        "default": 40,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 406,
    "icon": "I_611689.png",
    "iid": 12040065,
    "name": "特殊コアⅣ［火天］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+19 / DEF+30 / MAX HP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 19,
        "max": 19,
        "default": 19,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 19,
        "max": 19,
        "default": 19,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 407,
    "icon": "I_611689.png",
    "iid": 12040066,
    "name": "特殊コアⅣ［永劫］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+19 / MDF+30 / MAX HP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 19,
        "max": 19,
        "default": 19,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 19,
        "max": 19,
        "default": 19,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 408,
    "icon": "I_611691.png",
    "iid": 12040067,
    "name": "特殊コアⅣ［鬼哭］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+5 / DEF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "def_2",
        "label": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 28,
        "statKey": "def_2",
        "statLabel": "DEF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 409,
    "icon": "I_611691.png",
    "iid": 12040068,
    "name": "特殊コアⅣ［異端］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+5 / MDF+30",
    "hasRandom": false,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false
      },
      {
        "key": "mdf_2",
        "label": "MDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 5,
        "max": 5,
        "default": 5,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 43,
        "statKey": "mdf_2",
        "statLabel": "MDF",
        "unit": "",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 410,
    "icon": "I_611685.png",
    "iid": 12010280,
    "name": "特殊コアⅠ[賀正]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1〜2100 / POW-15〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2100,
        "default": 2100,
        "isRandom": true
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": -15,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1,
        "max": 2100,
        "default": 2100,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": -15,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 411,
    "icon": "I_611687.png",
    "iid": 12050086,
    "name": "特殊コアⅤ［流動］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+7 / MAX HP+1000 / HP自動回復+1.5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "aid_33_3",
        "label": "HP自動回復",
        "unit": "%",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 33,
        "statKey": "aid_33_3",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 412,
    "icon": "I_611687.png",
    "iid": 12050087,
    "name": "特殊コアⅤ［円環］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+7 / MAX HP+1000 / HP自動回復+1.5%",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      },
      {
        "key": "aid_33_3",
        "label": "HP自動回復",
        "unit": "%",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 7,
        "max": 7,
        "default": 7,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 33,
        "statKey": "aid_33_3",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 15,
        "max": 15,
        "default": 15,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 413,
    "icon": "I_611683.png",
    "iid": 12010287,
    "name": "特殊コアⅠ[聖泉]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAT+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 414,
    "icon": "I_611685.png",
    "iid": 12010288,
    "name": "特殊コアⅠ[共棲]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 415,
    "icon": "I_611684.png",
    "iid": 12010289,
    "name": "特殊コアⅠ[魔女]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+5〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 416,
    "icon": "I_611683.png",
    "iid": 12020062,
    "name": "特殊コアⅡ[聖泉]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAT+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 417,
    "icon": "I_611685.png",
    "iid": 12020063,
    "name": "特殊コアⅡ[共棲]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+15〜30",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 418,
    "icon": "I_611684.png",
    "iid": 12020064,
    "name": "特殊コアⅡ[魔女]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+15〜35",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 15,
        "max": 35,
        "default": 35,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 15,
        "max": 35,
        "default": 35,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 419,
    "icon": "I_611684.png",
    "iid": 12010290,
    "name": "特殊コアⅠ[辰星]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 420,
    "icon": "I_611689.png",
    "iid": 12010291,
    "name": "特殊コアⅠ[明星]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 421,
    "icon": "I_611691.png",
    "iid": 12010292,
    "name": "特殊コアⅠ[大地]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 422,
    "icon": "I_611685.png",
    "iid": 12010293,
    "name": "特殊コアⅠ[炎星]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 423,
    "icon": "I_611686.png",
    "iid": 12010294,
    "name": "特殊コアⅠ[歳星]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 424,
    "icon": "I_611688.png",
    "iid": 12010295,
    "name": "特殊コアⅠ[鎮星]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 425,
    "icon": "I_611687.png",
    "iid": 12010296,
    "name": "特殊コアⅠ[天王]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 426,
    "icon": "I_611690.png",
    "iid": 12010297,
    "name": "特殊コアⅠ[海王]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 427,
    "icon": "I_611684.png",
    "iid": 12020065,
    "name": "特殊コアⅡ[辰星]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 428,
    "icon": "I_611689.png",
    "iid": 12020066,
    "name": "特殊コアⅡ[明星]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 429,
    "icon": "I_611691.png",
    "iid": 12020067,
    "name": "特殊コアⅡ[大地]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 430,
    "icon": "I_611685.png",
    "iid": 12020068,
    "name": "特殊コアⅡ[炎星]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 431,
    "icon": "I_611686.png",
    "iid": 12020069,
    "name": "特殊コアⅡ[歳星]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 432,
    "icon": "I_611688.png",
    "iid": 12020070,
    "name": "特殊コアⅡ[鎮星]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 433,
    "icon": "I_611687.png",
    "iid": 12020071,
    "name": "特殊コアⅡ[天王]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 434,
    "icon": "I_611690.png",
    "iid": 12020072,
    "name": "特殊コアⅡ[海王]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 435,
    "icon": "I_611684.png",
    "iid": 12030050,
    "name": "特殊コアⅢ[辰星]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 436,
    "icon": "I_611689.png",
    "iid": 12030051,
    "name": "特殊コアⅢ[明星]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 437,
    "icon": "I_611691.png",
    "iid": 12030052,
    "name": "特殊コアⅢ[大地]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 438,
    "icon": "I_611685.png",
    "iid": 12030053,
    "name": "特殊コアⅢ[炎星]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 439,
    "icon": "I_611686.png",
    "iid": 12030054,
    "name": "特殊コアⅢ[歳星]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 440,
    "icon": "I_611688.png",
    "iid": 12030055,
    "name": "特殊コアⅢ[鎮星]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 441,
    "icon": "I_611687.png",
    "iid": 12030056,
    "name": "特殊コアⅢ[天王]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 442,
    "icon": "I_611690.png",
    "iid": 12030057,
    "name": "特殊コアⅢ[海王]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+3",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 443,
    "icon": "I_611690.png",
    "iid": 12010298,
    "name": "特殊コアⅠ[樹木]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 444,
    "icon": "I_611690.png",
    "iid": 12020073,
    "name": "特殊コアⅡ[木葉]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜2",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 445,
    "icon": "I_611690.png",
    "iid": 12030058,
    "name": "特殊コアⅢ[運命]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 446,
    "icon": "I_611690.png",
    "iid": 12040069,
    "name": "特殊コアⅣ［鼓動］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜4",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 447,
    "icon": "I_611690.png",
    "iid": 12050088,
    "name": "特殊コアⅤ［一蓮托生］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 448,
    "icon": "I_611690.png",
    "iid": 12060036,
    "name": "特殊コアⅥ［生命の樹］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜6 / VIT+1〜4",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 449,
    "icon": "I_611687.png",
    "iid": 12010299,
    "name": "特殊コアⅠ[蒼海]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1 / LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 450,
    "icon": "I_611687.png",
    "iid": 12020074,
    "name": "特殊コアⅡ[絶海]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜2 / LUK+1〜2",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 451,
    "icon": "I_611687.png",
    "iid": 12030059,
    "name": "特殊コアⅢ[海淵]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜3 / LUK+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 452,
    "icon": "I_611687.png",
    "iid": 12040070,
    "name": "特殊コアⅣ[激浪]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜4 / LUK+1〜4",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 4,
        "default": 4,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 453,
    "icon": "I_611687.png",
    "iid": 12050089,
    "name": "特殊コアⅤ[水天]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜5 / LUK+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 454,
    "icon": "I_611687.png",
    "iid": 12060037,
    "name": "特殊コアⅥ[狂瀾怒濤]",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜6 / LUK+1〜6 / MAX HP+250〜500",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true
      },
      {
        "key": "hp_3",
        "label": "MAX HP",
        "unit": "",
        "min": 250,
        "max": 500,
        "default": 500,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 6,
        "default": 6,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 308,
        "statKey": "hp_3",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 250,
        "max": 500,
        "default": 500,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 455,
    "icon": "I_611683.png",
    "iid": 12010300,
    "name": "特殊コアⅠ[商都]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "ATK+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 456,
    "icon": "I_611685.png",
    "iid": 12010301,
    "name": "特殊コアⅠ[水都]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 457,
    "icon": "I_611684.png",
    "iid": 12010302,
    "name": "特殊コアⅠ[脱獄]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+5〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 458,
    "icon": "I_611683.png",
    "iid": 12020075,
    "name": "特殊コアⅡ[商都]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "ATK+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 459,
    "icon": "I_611685.png",
    "iid": 12020076,
    "name": "特殊コアⅡ[水都]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+15〜30",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 460,
    "icon": "I_611684.png",
    "iid": 12020077,
    "name": "特殊コアⅡ[脱獄]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+15〜35",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 15,
        "max": 35,
        "default": 35,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 15,
        "max": 35,
        "default": 35,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 461,
    "icon": "I_611683.png",
    "iid": 12010303,
    "name": "特殊コアⅠ[城塞]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "DEF+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 462,
    "icon": "I_611685.png",
    "iid": 12010304,
    "name": "特殊コアⅠ[国境]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 463,
    "icon": "I_611684.png",
    "iid": 12010305,
    "name": "特殊コアⅠ[楼閣]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+5〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 464,
    "icon": "I_611683.png",
    "iid": 12020078,
    "name": "特殊コアⅡ[城塞]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "DEF+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 465,
    "icon": "I_611685.png",
    "iid": 12020079,
    "name": "特殊コアⅡ[国境]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+15〜30",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 15,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 466,
    "icon": "I_611684.png",
    "iid": 12020080,
    "name": "特殊コアⅡ[楼閣]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+15〜35",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 15,
        "max": 35,
        "default": 35,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 15,
        "max": 35,
        "default": 35,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 467,
    "icon": "I_611685.png",
    "iid": 12060038,
    "name": "特殊コアⅥ［蒼波］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜12",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 12,
        "default": 12,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 12,
        "default": 12,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 468,
    "icon": "I_611685.png",
    "iid": 12060039,
    "name": "特殊コアⅥ［紅波］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜12",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 12,
        "default": 12,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 12,
        "default": 12,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 469,
    "icon": "I_611685.png",
    "iid": 12060040,
    "name": "特殊コアⅥ［翠波］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜12",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 12,
        "default": 12,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 12,
        "default": 12,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 470,
    "icon": "I_611684.png",
    "iid": 12060041,
    "name": "特殊コアⅥ［百雷-極-］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+5〜10 / SPD+5〜10 / SPD+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "spd_3",
        "label": "SPD",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 20,
        "statKey": "spd_3",
        "statLabel": "SPD",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 471,
    "icon": "I_611684.png",
    "iid": 12010315,
    "name": "特殊コアⅠ[友情]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+60〜75 / MAT+60〜75 / DEF+60〜75",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 60,
        "max": 75,
        "default": 75,
        "isRandom": true
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 60,
        "max": 75,
        "default": 75,
        "isRandom": true
      },
      {
        "key": "def_3",
        "label": "DEF",
        "unit": "",
        "min": 60,
        "max": 75,
        "default": 75,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 60,
        "max": 75,
        "default": 75,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 60,
        "max": 75,
        "default": 75,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 28,
        "statKey": "def_3",
        "statLabel": "DEF",
        "unit": "",
        "min": 60,
        "max": 75,
        "default": 75,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 472,
    "icon": "I_611685.png",
    "iid": 12020081,
    "name": "特殊コアⅡ[賀正]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1400〜2400 / POW+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1400,
        "max": 2400,
        "default": 2400,
        "isRandom": true
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1400,
        "max": 2400,
        "default": 2400,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 473,
    "icon": "I_611684.png",
    "iid": 12060042,
    "name": "特殊コアⅥ［豊樹-極-］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+5〜10 / VIT+5〜10 / VIT+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "vit_3",
        "label": "VIT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 21,
        "statKey": "vit_3",
        "statLabel": "VIT",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 474,
    "icon": "I_611689.png",
    "iid": 12050091,
    "name": "特殊コアⅤ[力魚]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜7 / POW+1〜7 / POW+1〜7",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "pow_2",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "pow_3",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 18,
        "statKey": "pow_2",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 18,
        "statKey": "pow_3",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 475,
    "icon": "I_611689.png",
    "iid": 12050092,
    "name": "特殊コアⅤ[知魚]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜7 / INT+1〜7 / INT+1〜7",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "int_2",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "int_3",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 19,
        "statKey": "int_2",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 19,
        "statKey": "int_3",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 476,
    "icon": "I_611689.png",
    "iid": 12050093,
    "name": "特殊コアⅤ[剛魚]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜7 / VIT+1〜7 / VIT+1〜7",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "vit_2",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "vit_3",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 21,
        "statKey": "vit_2",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 21,
        "statKey": "vit_3",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 477,
    "icon": "I_611689.png",
    "iid": 12050094,
    "name": "特殊コアⅤ[速魚]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜7 / SPD+1〜7 / SPD+1〜7",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "spd_3",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 20,
        "statKey": "spd_3",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 478,
    "icon": "I_611689.png",
    "iid": 12050095,
    "name": "特殊コアⅤ[運魚]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1〜7 / LUK+1〜7 / LUK+1〜7",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 479,
    "icon": "I_611691.png",
    "iid": 12060044,
    "name": "特殊コアⅥ［剛鎧］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+80 / MAX HP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 480,
    "icon": "I_611691.png",
    "iid": 12060045,
    "name": "特殊コアⅥ［霊鎧］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+80 / MAX SP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 481,
    "icon": "I_611685.png",
    "iid": 12060046,
    "name": "特殊コアⅥ［破砕］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+80 / MOV+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 482,
    "icon": "I_611685.png",
    "iid": 12060047,
    "name": "特殊コアⅥ［天光］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+80 / MOV+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 80,
        "max": 80,
        "default": 80,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 483,
    "icon": "I_611684.png",
    "iid": 12060043,
    "name": "特殊コアⅥ［燎火-極-］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "HP自動回復+5.0〜10.0% / SP自動回復+5.0〜10.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_33_1",
        "label": "HP自動回復",
        "unit": "%",
        "min": 50,
        "max": 100,
        "default": 100,
        "isRandom": true
      },
      {
        "key": "aid_34_2",
        "label": "SP自動回復",
        "unit": "%",
        "min": 50,
        "max": 100,
        "default": 100,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 33,
        "statKey": "aid_33_1",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 50,
        "max": 100,
        "default": 100,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 34,
        "statKey": "aid_34_2",
        "statLabel": "SP自動回復",
        "unit": "%",
        "min": 50,
        "max": 100,
        "default": 100,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 484,
    "icon": "I_611686.png",
    "iid": 12030060,
    "name": "特殊コアⅢ[実像]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 485,
    "icon": "I_611686.png",
    "iid": 12040072,
    "name": "特殊コアⅣ[鏡像]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+2",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 2,
        "max": 2,
        "default": 2,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 486,
    "icon": "I_611686.png",
    "iid": 12050090,
    "name": "特殊コアⅤ[虚像]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+3〜5 / SPD+3〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 487,
    "icon": "I_611684.png",
    "iid": 12060048,
    "name": "特殊コアⅥ［泉龍-極-］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+5〜10 / LUK+5〜10 / LUK+5〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 5,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 488,
    "icon": "I_611691.png",
    "iid": 12040071,
    "name": "特殊コアⅣ[鋼の闘志]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+2500〜3000 / MAX SP+2500〜3000",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 2500,
        "max": 3000,
        "default": 3000,
        "isRandom": true
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 2500,
        "max": 3000,
        "default": 3000,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 2500,
        "max": 3000,
        "default": 3000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 2500,
        "max": 3000,
        "default": 3000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 489,
    "icon": "I_611690.png",
    "iid": 12010316,
    "name": "特殊コアⅠ[恩寵-壱-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "MOV+1 / MOV+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "mov_1",
        "label": "MOV",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 24,
        "statKey": "mov_1",
        "statLabel": "MOV",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 490,
    "icon": "I_611690.png",
    "iid": 12020082,
    "name": "特殊コアⅡ[恩寵-弐-]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "MOV+1〜3 / MOV+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "mov_1",
        "label": "MOV",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 24,
        "statKey": "mov_1",
        "statLabel": "MOV",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 491,
    "icon": "I_611690.png",
    "iid": 12030061,
    "name": "特殊コアⅢ[恩寵-参-]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "MOV+1〜5 / MOV+1〜5",
    "hasRandom": true,
    "stats": [
      {
        "key": "mov_1",
        "label": "MOV",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 24,
        "statKey": "mov_1",
        "statLabel": "MOV",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 492,
    "icon": "I_611690.png",
    "iid": 12040073,
    "name": "特殊コアⅣ[恩寵-肆-]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "MOV+3〜8 / MOV+3〜8",
    "hasRandom": true,
    "stats": [
      {
        "key": "mov_1",
        "label": "MOV",
        "unit": "",
        "min": 3,
        "max": 8,
        "default": 8,
        "isRandom": true
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 3,
        "max": 8,
        "default": 8,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 24,
        "statKey": "mov_1",
        "statLabel": "MOV",
        "unit": "",
        "min": 3,
        "max": 8,
        "default": 8,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 3,
        "max": 8,
        "default": 8,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 493,
    "icon": "I_611690.png",
    "iid": 12050096,
    "name": "特殊コアⅤ[恩寵-伍-]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "MOV+3〜10 / MOV+3〜10 / 経験値獲得率+1.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "mov_1",
        "label": "MOV",
        "unit": "",
        "min": 3,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 3,
        "max": 10,
        "default": 10,
        "isRandom": true
      },
      {
        "key": "aid_35_3",
        "label": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 24,
        "statKey": "mov_1",
        "statLabel": "MOV",
        "unit": "",
        "min": 3,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 3,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 35,
        "statKey": "aid_35_3",
        "statLabel": "経験値獲得率",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 494,
    "icon": "I_611685.png",
    "iid": 12030063,
    "name": "特殊コアⅢ[悠久ノ力-華-]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+25〜40",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 25,
        "max": 40,
        "default": 40,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 25,
        "max": 40,
        "default": 40,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 495,
    "icon": "I_611685.png",
    "iid": 12030064,
    "name": "特殊コアⅢ[悠久ノ魔-華-]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+25〜40",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 25,
        "max": 40,
        "default": 40,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 25,
        "max": 40,
        "default": 40,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 496,
    "icon": "I_611685.png",
    "iid": 12030065,
    "name": "特殊コアⅢ[悠久ノ耐-華-]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611685",
    "category": "盾専用",
    "targetSlots": [
      "shield"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+25〜40",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 25,
        "max": 40,
        "default": 40,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 25,
        "max": 40,
        "default": 40,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 497,
    "icon": "I_611688.png",
    "iid": 12010317,
    "name": "特殊コアⅠ[息吹-壱-]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+100",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 100,
        "max": 100,
        "default": 100,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 498,
    "icon": "I_611688.png",
    "iid": 12020083,
    "name": "特殊コアⅡ[息吹-弐-]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+300",
    "hasRandom": false,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 300,
        "max": 300,
        "default": 300,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 499,
    "icon": "I_611688.png",
    "iid": 12030062,
    "name": "特殊コアⅢ[息吹-参-]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+500〜1000 / HP自動回復+1.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 1000,
        "default": 1000,
        "isRandom": true
      },
      {
        "key": "aid_33_2",
        "label": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 1000,
        "default": 1000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 33,
        "statKey": "aid_33_2",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 500,
    "icon": "I_611688.png",
    "iid": 12040074,
    "name": "特殊コアⅣ[息吹-肆-]",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 85.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+800〜1300 / HP自動回復+1.0〜2.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 800,
        "max": 1300,
        "default": 1300,
        "isRandom": true
      },
      {
        "key": "aid_33_2",
        "label": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 800,
        "max": 1300,
        "default": 1300,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 33,
        "statKey": "aid_33_2",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 501,
    "icon": "I_611688.png",
    "iid": 12050097,
    "name": "特殊コアⅤ[息吹-伍-]",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAX HP+1000〜1500 / HP自動回復+1.0〜3.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "hp_1",
        "label": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1500,
        "default": 1500,
        "isRandom": true
      },
      {
        "key": "aid_33_2",
        "label": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 308,
        "statKey": "hp_1",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 1000,
        "max": 1500,
        "default": 1500,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 33,
        "statKey": "aid_33_2",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 502,
    "icon": "I_611688.png",
    "iid": 12060049,
    "name": "特殊コアⅥ[無為自然]",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1〜5 / MAX SP+500〜1000 / SP自動回復+1.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 1000,
        "default": 1000,
        "isRandom": true
      },
      {
        "key": "aid_34_3",
        "label": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 5,
        "default": 5,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 500,
        "max": 1000,
        "default": 1000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 34,
        "statKey": "aid_34_3",
        "statLabel": "SP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 503,
    "icon": "I_611684.png",
    "iid": 12020084,
    "name": "特殊コアⅡ[精霊馬]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+3〜7 / SPD+3〜7 / LUK+3〜7",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 504,
    "icon": "I_611684.png",
    "iid": 12020085,
    "name": "特殊コアⅡ[精霊牛]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+3〜7 / SPD+3〜7 / LUK+3〜7",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true
      },
      {
        "key": "luk_3",
        "label": "LUK",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 22,
        "statKey": "luk_3",
        "statLabel": "LUK",
        "unit": "",
        "min": 3,
        "max": 7,
        "default": 7,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 505,
    "icon": "I_611683.png",
    "iid": 12030066,
    "name": "特殊コアⅢ[悠久ノ力-漠-]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "ATK+10〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 506,
    "icon": "I_611683.png",
    "iid": 12030067,
    "name": "特殊コアⅢ[悠久ノ魔-漠-]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "MAT+10〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 507,
    "icon": "I_611683.png",
    "iid": 12030068,
    "name": "特殊コアⅢ[悠久ノ耐-漠-]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611683",
    "category": "防具全般",
    "targetSlots": [
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": true,
    "effectsText": "DEF+10〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 10,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 10,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 508,
    "icon": "I_611688.png",
    "iid": 12060050,
    "name": "特殊コアⅥ［激潮］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性へのダメージ+3% / ATK+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_321_1",
        "label": "闇属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 321,
        "statKey": "aid_321_1",
        "statLabel": "闇属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 509,
    "icon": "I_611688.png",
    "iid": 12060051,
    "name": "特殊コアⅥ［断流］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性へのダメージ+3% / MAT+20",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_321_1",
        "label": "闇属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 321,
        "statKey": "aid_321_1",
        "statLabel": "闇属性へのダメージ",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 510,
    "icon": "I_611690.png",
    "iid": 12060052,
    "name": "特殊コアⅥ［水障］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性への耐性+3% / MAX HP+2500",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_326_1",
        "label": "闇属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 2500,
        "max": 2500,
        "default": 2500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 326,
        "statKey": "aid_326_1",
        "statLabel": "闇属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 2500,
        "max": 2500,
        "default": 2500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 511,
    "icon": "I_611690.png",
    "iid": 12060053,
    "name": "特殊コアⅥ［水幕］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "闇属性への耐性+3% / MAX SP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "aid_326_1",
        "label": "闇属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 326,
        "statKey": "aid_326_1",
        "statLabel": "闇属性への耐性",
        "unit": "%",
        "min": 3,
        "max": 3,
        "default": 3,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 512,
    "icon": "I_611689.png",
    "iid": 12010318,
    "name": "特殊コアⅠ[ティノ]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1 / SPD+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 513,
    "icon": "I_611688.png",
    "iid": 12010319,
    "name": "特殊コアⅠ[絶影]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1 / MOV+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 514,
    "icon": "I_611687.png",
    "iid": 12010320,
    "name": "特殊コアⅠ[最低最悪]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1 / HP自動回復+1.0%",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "aid_33_2",
        "label": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 33,
        "statKey": "aid_33_2",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 10,
        "max": 10,
        "default": 10,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 515,
    "icon": "I_611689.png",
    "iid": 12020086,
    "name": "特殊コアⅡ[ティノ]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜2 / SPD+1〜2",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 516,
    "icon": "I_611688.png",
    "iid": 12020087,
    "name": "特殊コアⅡ[絶影]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜2 / MOV+5〜15",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 5,
        "max": 15,
        "default": 15,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 517,
    "icon": "I_611687.png",
    "iid": 12020088,
    "name": "特殊コアⅡ[最低最悪]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜2 / HP自動回復+2.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "aid_33_2",
        "label": "HP自動回復",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 33,
        "statKey": "aid_33_2",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 20,
        "max": 20,
        "default": 20,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 518,
    "icon": "I_611689.png",
    "iid": 12030069,
    "name": "特殊コアⅢ[ティノ]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜3 / SPD+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "spd_2",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 20,
        "statKey": "spd_2",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 519,
    "icon": "I_611688.png",
    "iid": 12030070,
    "name": "特殊コアⅢ[絶影]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "SPD+1〜3 / MOV+10〜20",
    "hasRandom": true,
    "stats": [
      {
        "key": "spd_1",
        "label": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "mov_2",
        "label": "MOV",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 20,
        "statKey": "spd_1",
        "statLabel": "SPD",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 24,
        "statKey": "mov_2",
        "statLabel": "MOV",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 520,
    "icon": "I_611687.png",
    "iid": 12030071,
    "name": "特殊コアⅢ[最低最悪]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜3 / HP自動回復+3.0%",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "aid_33_2",
        "label": "HP自動回復",
        "unit": "%",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 33,
        "statKey": "aid_33_2",
        "statLabel": "HP自動回復",
        "unit": "%",
        "min": 30,
        "max": 30,
        "default": 30,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 521,
    "icon": "I_611684.png",
    "iid": 12010321,
    "name": "特殊コアⅠ[千剣]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1 / ATK+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 522,
    "icon": "I_611691.png",
    "iid": 12010322,
    "name": "特殊コアⅠ[不動不変]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1 / MAX HP+50〜100",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 50,
        "max": 100,
        "default": 100,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 50,
        "max": 100,
        "default": 100,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 523,
    "icon": "I_611686.png",
    "iid": 12010323,
    "name": "特殊コアⅠ[万象自在]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1 / MAT+1〜10",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 1,
        "max": 10,
        "default": 10,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 524,
    "icon": "I_611690.png",
    "iid": 12010324,
    "name": "特殊コアⅠ[千変万化]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 525,
    "icon": "I_611684.png",
    "iid": 12020089,
    "name": "特殊コアⅡ[千剣]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜2 / ATK+10〜20",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 526,
    "icon": "I_611691.png",
    "iid": 12020090,
    "name": "特殊コアⅡ[不動不変]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜2 / MAX HP+100〜500",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 100,
        "max": 500,
        "default": 500,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 100,
        "max": 500,
        "default": 500,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 527,
    "icon": "I_611686.png",
    "iid": 12020091,
    "name": "特殊コアⅡ[万象自在]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜2 / MAT+10〜20",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 528,
    "icon": "I_611690.png",
    "iid": 12020092,
    "name": "特殊コアⅡ[千変万化]",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 95.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1〜2 / LUK+1〜2",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 2,
        "default": 2,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 529,
    "icon": "I_611684.png",
    "iid": 12030072,
    "name": "特殊コアⅢ[千剣]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+1〜3 / ATK+20〜30",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 20,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 20,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 530,
    "icon": "I_611691.png",
    "iid": 12030073,
    "name": "特殊コアⅢ[不動不変]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611691",
    "category": "服専用",
    "targetSlots": [
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "VIT+1〜3 / MAX HP+500〜1000",
    "hasRandom": true,
    "stats": [
      {
        "key": "vit_1",
        "label": "VIT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "hp_2",
        "label": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 1000,
        "default": 1000,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 21,
        "statKey": "vit_1",
        "statLabel": "VIT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 308,
        "statKey": "hp_2",
        "statLabel": "MAX HP",
        "unit": "",
        "min": 500,
        "max": 1000,
        "default": 1000,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 531,
    "icon": "I_611686.png",
    "iid": 12030074,
    "name": "特殊コアⅢ[万象自在]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "INT+1〜3 / MAT+20〜30",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 20,
        "max": 30,
        "default": 30,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 20,
        "max": 30,
        "default": 30,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 532,
    "icon": "I_611690.png",
    "iid": 12030075,
    "name": "特殊コアⅢ[千変万化]",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 90.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "LUK+1〜3 / LUK+1〜3",
    "hasRandom": true,
    "stats": [
      {
        "key": "luk_1",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      },
      {
        "key": "luk_2",
        "label": "LUK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 22,
        "statKey": "luk_1",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 22,
        "statKey": "luk_2",
        "statLabel": "LUK",
        "unit": "",
        "min": 1,
        "max": 3,
        "default": 3,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 533,
    "icon": "I_611689.png",
    "iid": 12060054,
    "name": "特殊コアⅥ［黒闇］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611689",
    "category": "手専用",
    "targetSlots": [
      "arms"
    ],
    "isArmorAll": false,
    "effectsText": "ステータス354+10〜50",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_354_1",
        "label": "ステータス354",
        "unit": "",
        "min": 10,
        "max": 50,
        "default": 50,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 354,
        "statKey": "aid_354_1",
        "statLabel": "ステータス354",
        "unit": "",
        "min": 10,
        "max": 50,
        "default": 50,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 534,
    "icon": "I_611687.png",
    "iid": 12060055,
    "name": "特殊コアⅥ［星光］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611687",
    "category": "背専用",
    "targetSlots": [
      "back"
    ],
    "isArmorAll": false,
    "effectsText": "ステータス336+10〜20",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_336_1",
        "label": "ステータス336",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 336,
        "statKey": "aid_336_1",
        "statLabel": "ステータス336",
        "unit": "",
        "min": 10,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 535,
    "icon": "I_611690.png",
    "iid": 12060056,
    "name": "特殊コアⅥ［悉壊］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "POW+11 / MAX SP+2000",
    "hasRandom": false,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 2000,
        "max": 2000,
        "default": 2000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 536,
    "icon": "I_611690.png",
    "iid": 12060057,
    "name": "特殊コアⅥ［智慧］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611690",
    "category": "首専用",
    "targetSlots": [
      "neck"
    ],
    "isArmorAll": false,
    "effectsText": "INT+11 / MAX SP+2500",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 2500,
        "max": 2500,
        "default": 2500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 11,
        "max": 11,
        "default": 11,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 2500,
        "max": 2500,
        "default": 2500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 537,
    "icon": "I_611688.png",
    "iid": 12060058,
    "name": "特殊コアⅥ［悧巧］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "MAT+75 / MAX SP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "mat_1",
        "label": "MAT",
        "unit": "",
        "min": 75,
        "max": 75,
        "default": 75,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 42,
        "statKey": "mat_1",
        "statLabel": "MAT",
        "unit": "",
        "min": 75,
        "max": 75,
        "default": 75,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 538,
    "icon": "I_611688.png",
    "iid": 12060059,
    "name": "特殊コアⅥ［奮迅］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611688",
    "category": "靴専用",
    "targetSlots": [
      "boots"
    ],
    "isArmorAll": false,
    "effectsText": "ATK+75 / MAX SP+1500",
    "hasRandom": false,
    "stats": [
      {
        "key": "atk_1",
        "label": "ATK",
        "unit": "",
        "min": 75,
        "max": 75,
        "default": 75,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 27,
        "statKey": "atk_1",
        "statLabel": "ATK",
        "unit": "",
        "min": 75,
        "max": 75,
        "default": 75,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1500,
        "max": 1500,
        "default": 1500,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 539,
    "icon": "I_611686.png",
    "iid": 12060060,
    "name": "特殊コアⅥ［真理］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611686",
    "category": "頭専用",
    "targetSlots": [
      "head"
    ],
    "isArmorAll": false,
    "effectsText": "INT+9 / MAX SP+1000",
    "hasRandom": false,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 9,
        "max": 9,
        "default": 9,
        "isRandom": false
      },
      {
        "key": "mp_2",
        "label": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 9,
        "max": 9,
        "default": 9,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 309,
        "statKey": "mp_2",
        "statLabel": "MAX SP",
        "unit": "",
        "min": 1000,
        "max": 1000,
        "default": 1000,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 540,
    "icon": "I_611684.png",
    "iid": 12060061,
    "name": "特殊コアⅥ[紅玉]",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "POW+15〜25 / ATK+80〜120 / ATK+30〜60",
    "hasRandom": true,
    "stats": [
      {
        "key": "pow_1",
        "label": "POW",
        "unit": "",
        "min": 15,
        "max": 25,
        "default": 25,
        "isRandom": true
      },
      {
        "key": "atk_2",
        "label": "ATK",
        "unit": "",
        "min": 80,
        "max": 120,
        "default": 120,
        "isRandom": true
      },
      {
        "key": "atk_3",
        "label": "ATK",
        "unit": "",
        "min": 30,
        "max": 60,
        "default": 60,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 18,
        "statKey": "pow_1",
        "statLabel": "POW",
        "unit": "",
        "min": 15,
        "max": 25,
        "default": 25,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 27,
        "statKey": "atk_2",
        "statLabel": "ATK",
        "unit": "",
        "min": 80,
        "max": 120,
        "default": 120,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 27,
        "statKey": "atk_3",
        "statLabel": "ATK",
        "unit": "",
        "min": 30,
        "max": 60,
        "default": 60,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 541,
    "icon": "I_611684.png",
    "iid": 12060062,
    "name": "特殊コアⅥ[蒼玉]",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "INT+15〜25 / MAT+80〜120 / MAT+30〜60",
    "hasRandom": true,
    "stats": [
      {
        "key": "int_1",
        "label": "INT",
        "unit": "",
        "min": 15,
        "max": 25,
        "default": 25,
        "isRandom": true
      },
      {
        "key": "mat_2",
        "label": "MAT",
        "unit": "",
        "min": 80,
        "max": 120,
        "default": 120,
        "isRandom": true
      },
      {
        "key": "mat_3",
        "label": "MAT",
        "unit": "",
        "min": 30,
        "max": 60,
        "default": 60,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 19,
        "statKey": "int_1",
        "statLabel": "INT",
        "unit": "",
        "min": 15,
        "max": 25,
        "default": 25,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 42,
        "statKey": "mat_2",
        "statLabel": "MAT",
        "unit": "",
        "min": 80,
        "max": 120,
        "default": 120,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 42,
        "statKey": "mat_3",
        "statLabel": "MAT",
        "unit": "",
        "min": 30,
        "max": 60,
        "default": 60,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1000,
    "icon": "I_612161.png",
    "iid": 12200001,
    "name": "特殊コアⅠ［基礎］",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1001,
    "icon": "I_612161.png",
    "iid": 12200002,
    "name": "特殊コアⅡ［基礎］",
    "gradeNum": 2,
    "gradeStr": "Ⅱ",
    "rate": 100.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1002,
    "icon": "I_612161.png",
    "iid": 12200003,
    "name": "特殊コアⅢ［基礎］",
    "gradeNum": 3,
    "gradeStr": "Ⅲ",
    "rate": 100.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1003,
    "icon": "I_612161.png",
    "iid": 12200004,
    "name": "特殊コアⅣ［基礎］",
    "gradeNum": 4,
    "gradeStr": "Ⅳ",
    "rate": 100.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1004,
    "icon": "I_612161.png",
    "iid": 12200005,
    "name": "特殊コアⅤ［基礎］",
    "gradeNum": 5,
    "gradeStr": "Ⅴ",
    "rate": 80.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1005,
    "icon": "I_612161.png",
    "iid": 12200006,
    "name": "特殊コアⅥ［基礎］",
    "gradeNum": 6,
    "gradeStr": "Ⅵ",
    "rate": 50.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1006,
    "icon": "I_612161.png",
    "iid": 12200007,
    "name": "特殊コアⅦ［基礎］",
    "gradeNum": 7,
    "gradeStr": "Ⅶ",
    "rate": 40.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1007,
    "icon": "I_612161.png",
    "iid": 12200008,
    "name": "特殊コアⅧ［基礎］",
    "gradeNum": 8,
    "gradeStr": "Ⅷ",
    "rate": 30.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1008,
    "icon": "I_612161.png",
    "iid": 12200009,
    "name": "特殊コアⅨ［基礎］",
    "gradeNum": 9,
    "gradeStr": "Ⅸ",
    "rate": 20.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1009,
    "icon": "I_612161.png",
    "iid": 12200010,
    "name": "特殊コアALL［基礎］",
    "gradeNum": 10,
    "gradeStr": "Ⅹ",
    "rate": 5.0,
    "partCode": "612161",
    "category": "全部位（基礎）",
    "targetSlots": [
      "weapon",
      "shield",
      "head",
      "back",
      "boots",
      "arms",
      "neck",
      "clothes"
    ],
    "isArmorAll": false,
    "effectsText": "DEF+1",
    "hasRandom": false,
    "stats": [
      {
        "key": "def_1",
        "label": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 28,
        "statKey": "def_1",
        "statLabel": "DEF",
        "unit": "",
        "min": 1,
        "max": 1,
        "default": 1,
        "isRandom": false,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1010,
    "icon": "I_611684.png",
    "iid": 12010306,
    "name": "特殊コアⅠ[異層：壱]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特攻+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_333_1",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 333,
        "statKey": "aid_333_1",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1011,
    "icon": "I_611684.png",
    "iid": 12010307,
    "name": "特殊コアⅠ[異層：壱]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特防+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_334_1",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 334,
        "statKey": "aid_334_1",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1012,
    "icon": "I_611684.png",
    "iid": 12010308,
    "name": "特殊コアⅠ[異層：弐]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特攻+1〜20% / レイド特攻+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_333_1",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_333_2",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 333,
        "statKey": "aid_333_1",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 333,
        "statKey": "aid_333_2",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1013,
    "icon": "I_611684.png",
    "iid": 12010309,
    "name": "特殊コアⅠ[異層：弐]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特防+1〜20% / レイド特防+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_334_1",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_334_2",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 334,
        "statKey": "aid_334_1",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 334,
        "statKey": "aid_334_2",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1014,
    "icon": "I_611684.png",
    "iid": 12010310,
    "name": "特殊コアⅠ[異層：弐]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特攻+1〜20% / レイド特防+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_333_1",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_334_2",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 333,
        "statKey": "aid_333_1",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 334,
        "statKey": "aid_334_2",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1015,
    "icon": "I_611684.png",
    "iid": 12010311,
    "name": "特殊コアⅠ[異層：参]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特攻+1〜20% / レイド特攻+1〜20% / レイド特攻+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_333_1",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_333_2",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_333_3",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 333,
        "statKey": "aid_333_1",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 333,
        "statKey": "aid_333_2",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 333,
        "statKey": "aid_333_3",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1016,
    "icon": "I_611684.png",
    "iid": 12010312,
    "name": "特殊コアⅠ[異層：参]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特防+1〜20% / レイド特防+1〜20% / レイド特防+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_334_1",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_334_2",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_334_3",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 334,
        "statKey": "aid_334_1",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 334,
        "statKey": "aid_334_2",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 334,
        "statKey": "aid_334_3",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1017,
    "icon": "I_611684.png",
    "iid": 12010313,
    "name": "特殊コアⅠ[異層：参]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特攻+1〜20% / レイド特攻+1〜20% / レイド特防+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_333_1",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_333_2",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_334_3",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 333,
        "statKey": "aid_333_1",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 333,
        "statKey": "aid_333_2",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 334,
        "statKey": "aid_334_3",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  },
  {
    "no": 1018,
    "icon": "I_611684.png",
    "iid": 12010314,
    "name": "特殊コアⅠ[異層：参]",
    "gradeNum": 1,
    "gradeStr": "Ⅰ",
    "rate": 100.0,
    "partCode": "611684",
    "category": "武器専用",
    "targetSlots": [
      "weapon"
    ],
    "isArmorAll": false,
    "effectsText": "レイド特防+1〜20% / レイド特防+1〜20% / レイド特攻+1〜20%",
    "hasRandom": true,
    "stats": [
      {
        "key": "aid_334_1",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_334_2",
        "label": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      },
      {
        "key": "aid_333_3",
        "label": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true
      }
    ],
    "slots": [
      {
        "slotIndex": 1,
        "aid": 334,
        "statKey": "aid_334_1",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 2,
        "aid": 334,
        "statKey": "aid_334_2",
        "statLabel": "レイド特防",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      },
      {
        "slotIndex": 3,
        "aid": 333,
        "statKey": "aid_333_3",
        "statLabel": "レイド特攻",
        "unit": "%",
        "min": 1,
        "max": 20,
        "default": 20,
        "isRandom": true,
        "condType": 0,
        "condText": ""
      }
    ]
  }
];

  console.log('CHOCORTO_SPECIAL_CORES_DATA loaded: ' + window.CHOCORTO_SPECIAL_CORES_DATA.length + ' cores');
})(typeof window !== 'undefined' ? window : this);
