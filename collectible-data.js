/* 游戏安装资源、官方 Wiki 与 Output Lag 全收集攻略。 */
(function (global) {
  "use strict";
  var catalog = {
  "levels": {
    "Cradle": "摇篮",
    "Forest": "福戈森林",
    "Station": "5号中央站",
    "Restaurant": "EATEAT餐厅",
    "EnvyCastle": "影之城",
    "DesertField": "沙海",
    "DesertTemple": "俯伏神殿",
    "Dumbo": "噔宝的腹中",
    "Island": "不醒乐园",
    "HighTree": "沉睡者的树之宫殿",
    "Volcano": "詹姆斯山",
    "Arena": "恶魔之口",
    "House": "华尔兹的家"
  },
  "categories": {
    "heart": [
      {
        "id": 2,
        "type": 3,
        "name": "爱心碎片",
        "points": [
          { "level": "Arena", "path": "SubLevel_Arena_B-1/Object/Chest/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "DesertField", "path": "SubLevel_DesertField_A-1/Object/DryWaterPlantMaster/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "DesertField", "path": "SubLevel_DesertField_A-2/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "DesertField", "path": "SubLevel_DesertField_A-6/SubLevel_DesertField_A-6_Child_02/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "DesertTemple", "path": "SubLevel_DesertTemple_Room_02/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_Outside/Hide/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "Forest", "path": "SubLevel_Forest_A-4/SubLevel_Forest_A-4_Child_03/NPC/_Fogo/Fogos/WaterFallEvent/WaterFallForgos/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "Forest", "path": "SubLevel_Forest_D-1/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "Forest", "path": "SubLevel_Forest_D-1/Object/NormalChest02", "component": "TreasureChest", "quantity": 1 },
          { "level": "DesertTemple", "path": "SubLevel_Greed_Temple_Hall/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "HighTree", "path": "SubLevel_HighTree_A-3/StairObjects/FirstFloor/HiddenPlace/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "HighTree", "path": "SubLevel_HighTree_A-3/StairObjects/SecondFloor/NormalChest (1)", "component": "TreasureChest", "quantity": 1 },
          { "level": "Island", "path": "SubLevel_Island_D-1/Object/Lens/POC_Lensable/Model/NormalChest", "component": "TreasureChest", "quantity": 200 },
          { "level": "Volcano", "path": "SubLevel_Volcano_2F_2/Object/NormalChest (1)", "component": "TreasureChest", "quantity": 1 },
          { "level": "Volcano", "path": "SubLevel_Volcano_2F_4/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "Volcano", "path": "SubLevel_Volcano_MainPassage/Object/POC_Lensable/Model/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [
          {
            "level": "Station",
            "place": "蓝夜商会",
            "price": 150
          },
          {
            "level": "Forest",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "EnvyCastle",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "DesertField",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "Island",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "Volcano",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "Arena",
            "place": "波乌商店",
            "price": 150
          }
        ],
        "noteReward": 5
      }
    ],
    "syrup": [
      {
        "id": 4,
        "type": 3,
        "name": "糖浆碎片",
        "points": [
          { "level": "Arena", "path": "SubLevel_Arena_B-1/Object/POC_Lensable/Model/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "DesertField", "path": "SubLevel_DesertField_B-4/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "DesertField", "path": "SubLevel_DesertField_B-4/Object/NormalChest (1)", "component": "TreasureChest", "quantity": 1 },
          { "level": "DesertTemple", "path": "SubLevel_DesertTemple_Hall/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_B-7/Object/Envy_BasketBallGame/Reward/NormalChest", "component": "TreasureChest", "quantity": 200 },
          { "level": "Island", "path": "SubLevel_Island_B-1/Object/Chest/NormalChest", "component": "TreasureChest", "quantity": 150 },
          { "level": "Island", "path": "SubLevel_Island_B-2/SubLevel_Island_B-2_Child_02/Lens/POC_Lensable/Model/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "Island", "path": "SubLevel_Island_E-1/Object/Chest/NormalChest (3)", "component": "TreasureChest", "quantity": 1 },
          { "level": "Volcano", "path": "SubLevel_Volcano_3F_4/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "Volcano", "path": "SubLevel_WrathSub_2/Object/NormalChest (1)", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [
          {
            "level": "Station",
            "place": "蓝夜商会",
            "price": 150
          },
          {
            "level": "Forest",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "EnvyCastle",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "DesertField",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "Island",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "Volcano",
            "place": "波乌商店",
            "price": 150
          },
          {
            "level": "Arena",
            "place": "波乌商店",
            "price": 150
          }
        ],
        "noteReward": 20
      }
    ],
    "records": [
      {
        "id": 1,
        "type": 202,
        "name": "欢迎来到M的酒馆",
        "points": [],
        "level": "Station",
        "place": "M的酒馆 · 点唱机默认曲目"
      },
      {
        "id": 101,
        "type": 202,
        "name": "福戈森林唱片",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_E-1/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：E-1。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 102,
        "type": 202,
        "name": "EATEAT餐厅唱片",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_4F_Puzzle_05/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：4F Puzzle 05。修好M的酒馆的点唱机后即可播放。",
        "media": {
          "src": "images/攻略/restaurant-entrance.jpg",
          "caption": "Output Lag · EATEAT餐厅入口参考图",
          "icon": false
        }
      },
      {
        "id": 201,
        "type": 202,
        "name": "影之城唱片",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_D-5/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：D-5。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 202,
        "type": 202,
        "name": "镜后之城唱片",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_Light_B-4/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：镜后之城 B-4。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 301,
        "type": 202,
        "name": "沙海唱片",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_A-5/SubLevel_DesertField_A-5_Child_02/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：A-5 的 Child 02。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 302,
        "type": 202,
        "name": "俯伏神殿唱片",
        "points": [
          { "level": "DesertTemple", "path": "SubLevel_DesertTemple_Room_02/Object/GearGroup/GearPlatform_M_New/Model/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：Room 02 的齿轮平台。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 303,
        "type": 202,
        "name": "噔宝的腹中唱片",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_Town/NPC/sandman_after_killdumbo/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：沙沙族村，完成噔宝剧情后找村民。修好M的酒馆的点唱机后即可播放。",
        "media": {
          "src": "images/攻略/desert-village.jpg",
          "caption": "Output Lag · 沙沙族村地形参考图",
          "icon": false
        }
      },
      {
        "id": 401,
        "type": 202,
        "name": "不醒乐园唱片",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_Town/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：安息所。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 402,
        "type": 202,
        "name": "沉睡者的树之宫殿唱片",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_A-3/StairObjects/ThirdFloor/Deco_Third/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：A-3，第三层楼梯布景附近。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 501,
        "type": 202,
        "name": "竞技场唱片",
        "points": [
          { "level": "Arena", "path": "SubLevel_Arena_B-1/Object/FieldPickableItem_LP", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：竞技场 B-1。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 601,
        "type": 202,
        "name": "詹姆斯山唱片",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_MainPassage/Object/FieldPickableItem_MusicSheet", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "usage": "获取位置：Main Passage 主通道。修好M的酒馆的点唱机后即可播放。"
      },
      {
        "id": 701,
        "type": 202,
        "name": "家唱片",
        "points": [],
        "level": "House"
      }
    ],
    "parts": [
      {
        "id": 11,
        "type": 201,
        "name": "玩具剑部件",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_Town/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Station", "path": "SubLevel_Station_F-1/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "needed": 7,
        "usage": "带回5号中央站托伊玩具工坊，和灵币一起用于升级对应的武器。",
        "media": {
          "src": "images/攻略/toy-sword.webp",
          "caption": "官方 Wiki · 对应武器示意图",
          "icon": true
        }
      },
      {
        "id": 12,
        "type": 201,
        "name": "玩具拳套部件",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_E-1/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "Forest", "path": "SubLevel_Forest_C-1/Object/Lens01/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "needed": 3,
        "usage": "带回5号中央站托伊玩具工坊，和灵币一起用于升级对应的武器。",
        "media": {
          "src": "images/攻略/punch-glove.webp",
          "caption": "官方 Wiki · 对应武器示意图",
          "icon": true
        }
      },
      {
        "id": 13,
        "type": 201,
        "name": "玩具弹弓部件",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_A-5/Object/NormalChest", "component": "TreasureChest", "quantity": 1 },
          { "level": "Island", "path": "SubLevel_Island_B-1/Object/Chest/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "needed": 3,
        "usage": "带回5号中央站托伊玩具工坊，和灵币一起用于升级对应的武器。",
        "media": {
          "src": "images/攻略/toy-slingshot.webp",
          "caption": "官方 Wiki · 对应武器示意图",
          "icon": true
        }
      },
      {
        "id": 14,
        "type": 201,
        "name": "玩具抓钩部件",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_B-4/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "needed": 3,
        "usage": "带回5号中央站托伊玩具工坊，和灵币一起用于升级对应的武器。",
        "media": {
          "src": "images/攻略/hook.webp",
          "caption": "官方 Wiki · 对应武器示意图",
          "icon": true
        }
      },
      {
        "id": 15,
        "type": 201,
        "name": "玩具锤部件",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_D-1/Object/ETC/FieldPickableItem_UpgradeHammer", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Volcano", "path": "SubLevel_Volcano_3F_Battle/Monster/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "needed": 3,
        "usage": "带回5号中央站托伊玩具工坊，和灵币一起用于升级对应的武器。",
        "media": {
          "src": "images/攻略/toy-hammer.webp",
          "caption": "官方 Wiki · 对应武器示意图",
          "icon": true
        }
      }
    ],
    "items": [
      {
        "id": 1,
        "type": 201,
        "name": "门票",
        "points": [],
        "guide": {
          "level": "Cradle",
          "place": "摇篮",
          "hint": "完成摇篮早期流程后领取进中央站的门票。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        }
      },
      {
        "id": 3,
        "type": 201,
        "name": "托尼的乐谱",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_B-1/Object/FieldPickableItem(FPI_MusicSheet)", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 4,
        "type": 201,
        "name": "吃剩的苹果",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_Town/Feedback_Dither/Dithering/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "media": {
          "src": "images/攻略/desert-village.jpg",
          "caption": "Output Lag · 沙沙族村地形参考图",
          "icon": false
        }
      },
      {
        "id": 5,
        "type": 201,
        "name": "硬壳藤壶",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_B-5/Object/DionaeaClam_Killer/Gre_RocknutPalm_FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 7,
        "type": 201,
        "name": "寒栗之林之钟",
        "points": [],
        "guide": {
          "level": "Station",
          "place": "蓝夜商会",
          "hint": "在蓝夜商会查看首批货品。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        }
      },
      {
        "id": 10,
        "type": 201,
        "name": "EATEAT优惠券",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_2F_Puzzle_01/Object/FieldPickableItem(Coupon)", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Restaurant", "path": "SubLevel_Restaurant_3F_Puzzle_01/Object/FieldPickableItem(Coupon)", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Restaurant", "path": "SubLevel_Restaurant_Backyard/Object/FieldPickableItem(Coupon)", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 16,
        "type": 201,
        "name": "丢失的心爱玩偶",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_B-1/Object/ETC/FieldPickableItem_ComfortDoll", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Island", "path": "SubLevel_Island_B-2/SubLevel_Island_B-2_Child_02/Object/ETC/FieldPickableItem_ComfortDoll", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Island", "path": "SubLevel_Island_D-1/Object/ETC/FieldPickableItem_ComfortDoll", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Island", "path": "SubLevel_Island_D-1/Object/ETC/FieldPickableItem_ComfortDoll (1)", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Island", "path": "SubLevel_Island_Town/Object/FieldPickableItem_ComfortDoll", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 17,
        "type": 201,
        "name": "有味的空画框",
        "points": [
          { "level": "Station", "path": "SubLevel_Station_B-1/Object/FieldPickableItem02", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 18,
        "type": 201,
        "name": "闪亮的画框",
        "points": [],
        "noteReward": 15
      },
      {
        "id": 19,
        "type": 201,
        "name": "旧齿轮",
        "points": [],
        "noteReward": 10
      },
      {
        "id": 20,
        "type": 201,
        "name": "无名的游戏卡带",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_A-6/Object/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ]
      },
      {
        "id": 21,
        "type": 201,
        "name": "新鲜的舌尖",
        "points": [],
        "guide": {
          "level": "Station",
          "place": "爆料报",
          "hint": "向海斯接种植任务。拿到后分别去黑砂糖团大本营和不醒乐园A/S团基地。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        }
      },
      {
        "id": 22,
        "type": 201,
        "name": "纸板剑图纸",
        "points": [],
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 23,
        "type": 201,
        "name": "激光剑图纸",
        "points": [],
        "noteReward": 25,
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 24,
        "type": 201,
        "name": "布谷拳套图纸",
        "points": [],
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 25,
        "type": 201,
        "name": "小丑拳套图纸",
        "points": [],
        "noteReward": 30,
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 26,
        "type": 201,
        "name": "花束弹弓图纸",
        "points": [],
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 27,
        "type": 201,
        "name": "丘比特弹弓图纸",
        "points": [],
        "noteReward": 35,
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 28,
        "type": 201,
        "name": "吸盘抓钩图纸",
        "points": [],
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 29,
        "type": 201,
        "name": "机械抓钩图纸",
        "points": [],
        "noteReward": 40,
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 30,
        "type": 201,
        "name": "印章锤图纸",
        "points": [],
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 31,
        "type": 201,
        "name": "独角兽锤图纸",
        "points": [],
        "noteReward": 45,
        "usage": "拿到图纸后交给5号中央站的托伊玩具工坊，可解锁对应武器外观。"
      },
      {
        "id": 32,
        "type": 201,
        "name": "帽子和鞋",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_B-7/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 33,
        "type": 201,
        "name": "暖暖的福戈汤",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_Hall_01/Conveyor_Deco/Item_Soup (1)/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 34,
        "type": 201,
        "name": "黑砂糖团大本营通行证",
        "points": [],
        "guide": {
          "level": "Station",
          "place": "黑砂糖团大本营",
          "hint": "与大本营支线相关，具体取得步骤待核对。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        }
      },
      {
        "id": 1,
        "type": 101,
        "name": "福戈村仓库钥匙",
        "points": [],
        "guide": {
          "level": "Forest",
          "place": "福戈村",
          "hint": "检查与村中仓库及玩具拳套有关的剧情。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        }
      },
      {
        "id": 2,
        "type": 101,
        "name": "福戈监狱钥匙",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_2F_Puzzle_02/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 3,
        "type": 101,
        "name": "3楼仓库门卡",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_2F_ForgoStorage/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 4,
        "type": 101,
        "name": "拉福的房间门卡",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_4F_BossRoom/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 5,
        "type": 101,
        "name": "蓝夜商会钥匙",
        "points": [
          { "level": "Station", "path": "SubLevel_Station_A-1/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 8888881,
        "type": 101,
        "name": "神殿把手",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_B-6/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 9999991,
        "type": 101,
        "name": "仓库钥匙",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_A-1/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 9999992,
        "type": 101,
        "name": "书房钥匙",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_A-2/Object/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ]
      },
      {
        "id": 9999993,
        "type": 101,
        "name": "地下墓地钥匙",
        "points": [],
        "guide": {
          "level": "EnvyCastle",
          "place": "地下墓地",
          "hint": "用于开启地下墓地相关通道，具体取得位置待核对。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        }
      },
      {
        "id": 9999995,
        "type": 101,
        "name": "破碎的镜子碎片",
        "points": [],
        "guide": {
          "level": "EnvyCastle",
          "place": "影之城",
          "hint": "与镜子机关和城主路线相关，具体取得位置待核对。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        }
      },
      {
        "id": 9999999,
        "type": 101,
        "name": "闭手钥匙",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_B-3/Object/Slo_MovingPlatform_SET/Slo_MovingPlatform/Model/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 9999000,
        "type": 101,
        "name": "第一个圆盘把手",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_A-3/Object/FieldPickableItem_FirstLeverKey", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 9999001,
        "type": 101,
        "name": "第二个圆盘把手",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_B-1/Object/FieldPickableItem_SecondLeverKey", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 9999002,
        "type": 101,
        "name": "第三个圆盘把手",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_C-2/Object/FieldPickableItem_ThirdLeverKey", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 9999101,
        "type": 101,
        "name": "詹姆斯胃钥匙",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_1F_1/Object/FieldPickableItem_Wra_2F_Key", "component": "FieldPickableItem", "quantity": 1 },
          { "level": "Volcano", "path": "SubLevel_Volcano_2F_1/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 9999102,
        "type": 101,
        "name": "通通器",
        "points": [
          { "level": "Volcano", "path": "SubLevel_WrathSub_2/Object/FieldPickableItem", "component": "FieldPickableItem", "quantity": 1 }
        ]
      },
      {
        "id": 1,
        "type": 302,
        "name": "冲刺玩偶",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_D-2/Object/FieldPickableItem_Dash", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "media": {
          "src": "images/攻略/dash-figure.webp",
          "caption": "官方 Wiki · 玩偶图",
          "icon": true
        }
      },
      {
        "id": 24,
        "type": 302,
        "name": "力量玩偶",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_3F_Storage/Object/FieldPickableItem_Power", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "media": {
          "src": "images/攻略/power-figure.webp",
          "caption": "官方 Wiki · 玩偶图",
          "icon": true
        }
      },
      {
        "id": 29,
        "type": 302,
        "name": "投掷玩偶",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_B-5/Object/FieldPickableItem_Throw", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "media": {
          "src": "images/攻略/toss-figure.webp",
          "caption": "官方 Wiki · 玩偶图",
          "icon": true
        }
      },
      {
        "id": 30,
        "type": 302,
        "name": "空气头盔玩偶",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_E-1/Object/Chest/FieldPickableItem_Mask", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "media": {
          "src": "images/攻略/air-helmet-figure.webp",
          "caption": "官方 Wiki · 玩偶图",
          "icon": true
        }
      },
      {
        "id": 31,
        "type": 302,
        "name": "透镜玩偶",
        "points": [],
        "guide": {
          "level": "DesertField",
          "place": "沙海章节",
          "hint": "推进第三章获取透镜玩偶，回到带有奇怪符号的墙面、地面或镜子前使用。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        },
        "media": {
          "src": "images/攻略/lens-figure.webp",
          "caption": "官方 Wiki · 玩偶图",
          "icon": true
        }
      },
      {
        "id": 32,
        "type": 302,
        "name": "疫苗玩偶",
        "points": [],
        "guide": {
          "level": "Station",
          "place": "蓝夜商会",
          "hint": "先把仓库钥匙交回蓝夜商会，再从补货清单购买。进入詹姆斯山前准备好。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        },
        "media": {
          "src": "images/攻略/vaccine-figure.webp",
          "caption": "官方 Wiki · 玩偶图",
          "icon": true
        }
      },
      {
        "id": 2,
        "type": 303,
        "name": "玩具剑",
        "points": [],
        "guide": {
          "level": "Cradle",
          "place": "摇篮",
          "hint": "在序章推进主线获得。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        },
        "media": {
          "src": "images/攻略/toy-sword.webp",
          "caption": "官方 Wiki · 武器图",
          "icon": true
        }
      },
      {
        "id": 3,
        "type": 303,
        "name": "玩具弹弓",
        "points": [],
        "guide": {
          "level": "DesertField",
          "place": "沙海章节",
          "hint": "随第三章主线取得，可远程命中开关。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        },
        "media": {
          "src": "images/攻略/toy-slingshot.webp",
          "caption": "官方 Wiki · 武器图",
          "icon": true
        }
      },
      {
        "id": 9,
        "type": 303,
        "name": "玩具锤",
        "points": [],
        "guide": {
          "level": "Volcano",
          "place": "詹姆斯山",
          "hint": "随詹姆斯山主线取得，用于破岩和触发重击机关。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        },
        "media": {
          "src": "images/攻略/toy-hammer.webp",
          "caption": "官方 Wiki · 武器图",
          "icon": true
        }
      },
      {
        "id": 23,
        "type": 303,
        "name": "玩具拳套",
        "points": [],
        "guide": {
          "level": "Forest",
          "place": "福戈村",
          "hint": "推进第一章福戈村的流程，检查仓库钥匙和仓库路线。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        },
        "media": {
          "src": "images/攻略/punch-glove.webp",
          "caption": "官方 Wiki · 武器图",
          "icon": true
        }
      },
      {
        "id": 27,
        "type": 303,
        "name": "玩具抓钩",
        "points": [],
        "guide": {
          "level": "Island",
          "place": "不醒乐园章节",
          "hint": "随第四章主线取得，用抓钩跨越有挂点的间隙。",
          "url": "https://waltzandjam.player.gg/wiki/items"
        },
        "media": {
          "src": "images/攻略/hook.webp",
          "caption": "官方 Wiki · 武器图",
          "icon": true
        }
      }
    ],
    "stones": [
      {
        "id": 11,
        "type": 301,
        "name": "灵币磁石",
        "points": [],
        "shops": [],
        "guide": {
          "level": "Cradle",
          "place": "开局辅助",
          "hint": "官方页面未注明具体获取点。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/obol-magnet"
        },
        "media": {
          "src": "images/攻略/obol-magnet.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 6,
        "type": 301,
        "name": "坚韧之心",
        "points": [],
        "shops": [
          {
            "level": "Forest",
            "place": "波乌商店",
            "price": 250
          }
        ],
        "guide": {
          "level": "Forest",
          "place": "波乌商店",
          "hint": "第一章从波乌处购买。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/resilient-heart"
        },
        "media": {
          "src": "images/攻略/resilient-heart.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 14,
        "type": 301,
        "name": "沉重坠块",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_D-4/Object/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "Forest",
          "place": "D-4",
          "hint": "在福戈森林 D-4 找宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/heavy-weight"
        },
        "media": {
          "src": "images/攻略/heavy-weight.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 31,
        "type": 301,
        "name": "压缩气流",
        "points": [],
        "shops": [],
        "guide": {
          "level": "Forest",
          "place": "第一章战斗挑战",
          "hint": "完成战斗挑战后检查奖励宝箱。具体挑战点待核对。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/condensed-airflow"
        },
        "media": {
          "src": "images/攻略/condensed-airflow.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 4,
        "type": 301,
        "name": "敏捷身法",
        "points": [],
        "shops": [],
        "guide": {
          "level": "EnvyCastle",
          "place": "托尼丢失的乐谱",
          "hint": "把从画像处找到的乐谱交还给托尼。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/nimble-footwork"
        },
        "media": {
          "src": "images/攻略/nimble-footwork.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 3,
        "type": 301,
        "name": "长刃",
        "points": [],
        "shops": [
          {
            "level": "EnvyCastle",
            "place": "波乌商店",
            "price": 300
          }
        ],
        "guide": {
          "level": "EnvyCastle",
          "place": "波乌商店",
          "hint": "到影之城章节的波乌商店购买。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/long-blade"
        },
        "media": {
          "src": "images/攻略/long-blade.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 5,
        "type": 301,
        "name": "猛烈冲撞",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_E-4/Object/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "EnvyCastle",
          "place": "E-4",
          "hint": "完成茧相关事件后，检查 E-4 的宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/fierce-dash"
        },
        "media": {
          "src": "images/攻略/fierce-dash.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 32,
        "type": 301,
        "name": "连锁冲击",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_E-1/Object/NormalChest (1)", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "EnvyCastle",
          "place": "E-1",
          "hint": "带透镜玩偶回到影之城 E-1，找透镜机关和机关后的宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/chain-shock"
        },
        "media": {
          "src": "images/攻略/chain-shock.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 20,
        "type": 301,
        "name": "蓄势待发",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_A-5/SubLevel_DesertField_A-5_Child_02/Object/FieldPickableItem (1)", "component": "FieldPickableItem", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "DesertField",
          "place": "A-5",
          "hint": "去沙海 A-5 的易塌沙地附近找。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/prepared-movement"
        },
        "media": {
          "src": "images/攻略/prepared-movement.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 16,
        "type": 301,
        "name": "灵币战士",
        "points": [],
        "shops": [],
        "guide": {
          "level": "DesertField",
          "place": "沙沙族村",
          "hint": "完成村里健忘的沙沙人的委托。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/warrior-of-obols"
        },
        "media": {
          "src": "images/攻略/warrior-of-obols.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 7,
        "type": 301,
        "name": "生命之韵",
        "points": [],
        "shops": [
          {
            "level": "DesertField",
            "place": "波乌商店",
            "price": 300
          }
        ],
        "guide": {
          "level": "DesertField",
          "place": "波乌商店",
          "hint": "到沙海章节的波乌商店购买。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/lingering-life"
        },
        "media": {
          "src": "images/攻略/lingering-life.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 18,
        "type": 301,
        "name": "小机灵鬼",
        "points": [
          { "level": "DesertTemple", "path": "SubLevel_DesertTemple_Room_04/Object/Gre_SpinningWheelPuzzle/Pusher_4Cubes_Greed/Model/Cube_3/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "DesertTemple",
          "place": "Room 04",
          "hint": "完成神殿小游戏，检查轮盘推块附近的奖励宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/trickster"
        },
        "media": {
          "src": "images/攻略/trickster.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 38,
        "type": 301,
        "name": "剧毒幼虫",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_Town/Object/NormalChest", "component": "TreasureChest", "quantity": 150 }
        ],
        "shops": [],
        "guide": {
          "level": "DesertField",
          "place": "沙沙族村",
          "hint": "在村内湖中找宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/venomous-larva"
        },
        "media": {
          "src": "images/攻略/venomous-larva.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 15,
        "type": 301,
        "name": "天罚回响",
        "points": [],
        "shops": [
          {
            "level": "Island",
            "place": "波乌商店",
            "price": 300
          }
        ],
        "guide": {
          "level": "Island",
          "place": "波乌商店",
          "hint": "不醒乐园章节探索时检查波乌商店。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/echo-of-wrath"
        },
        "media": {
          "src": "images/攻略/echo-of-wrath.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 35,
        "type": 301,
        "name": "收藏家的灵币磁石",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_D-1/Object/ETC/NormalChest (2)", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "Island",
          "place": "D-1",
          "hint": "在不醒乐园 D-1 找宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/collectors-obol-magnet"
        },
        "media": {
          "src": "images/攻略/collectors-obol-magnet.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 27,
        "type": 301,
        "name": "轻快节奏",
        "points": [],
        "shops": [],
        "guide": {
          "level": "Island",
          "place": "安息所",
          "hint": "找回五个心爱玩偶并交回，领取任务奖励。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/upbeat-rhythm"
        },
        "media": {
          "src": "images/攻略/upbeat-rhythm.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 39,
        "type": 301,
        "name": "身心的活力",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_A-2/Object/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "Island",
          "place": "A-2",
          "hint": "在不醒乐园 A-2 找宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/vitality-of-mind-and-body"
        },
        "media": {
          "src": "images/攻略/vitality-of-mind-and-body.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 28,
        "type": 301,
        "name": "无尽渴求",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_C-2/Object/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "HighTree",
          "place": "C-2",
          "hint": "到树之宫殿 C-2 推开挡路物体，查看后面的宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/endless-thirst"
        },
        "media": {
          "src": "images/攻略/endless-thirst.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 29,
        "type": 301,
        "name": "守护者的祝福",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_A-7/Object/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "HighTree",
          "place": "A-7",
          "hint": "在树之宫殿完成转把手机关，找 A-7 的奖励宝箱。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/guardians-blessing"
        },
        "media": {
          "src": "images/攻略/guardians-blessing.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 23,
        "type": 301,
        "name": "提取糖浆",
        "points": [],
        "shops": [],
        "guide": {
          "level": "Volcano",
          "place": "詹姆斯山1楼",
          "hint": "完成1楼的小游戏并领取奖励。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/syrup-extraction"
        },
        "media": {
          "src": "images/攻略/syrup-extraction.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 30,
        "type": 301,
        "name": "过量服用",
        "points": [],
        "shops": [
          {
            "level": "Volcano",
            "place": "波乌商店",
            "price": 300
          }
        ],
        "guide": {
          "level": "Volcano",
          "place": "波乌商店",
          "hint": "在詹姆斯山章节的波乌商店购买。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/overdose"
        },
        "media": {
          "src": "images/攻略/overdose.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 34,
        "type": 301,
        "name": "洞穿的视线",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_2F_Outside_2/Object/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "Volcano",
          "place": "2F Outside 2",
          "hint": "在詹姆斯山2楼外围找宝箱。装备后可探测附近的宝箱、灵币矿和收集品。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/piercing-gaze"
        },
        "media": {
          "src": "images/攻略/piercing-gaze.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 19,
        "type": 301,
        "name": "凶恶龅牙",
        "points": [],
        "shops": [],
        "guide": {
          "level": "Volcano",
          "place": "迷宫",
          "hint": "走完詹姆斯山的迷宫并领取通关奖励。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/ferocious-fang"
        },
        "media": {
          "src": "images/攻略/ferocious-fang.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 26,
        "type": 301,
        "name": "坚固外壳",
        "points": [],
        "shops": [
          {
            "level": "Arena",
            "place": "波乌商店",
            "price": 500
          }
        ],
        "guide": {
          "level": "Arena",
          "place": "恶魔之口",
          "hint": "探索竞技场章节并检查该章波乌商店。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/sturdy-shell"
        },
        "media": {
          "src": "images/攻略/sturdy-shell.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 12,
        "type": 301,
        "name": "爆裂一击",
        "points": [],
        "shops": [
          {
            "level": "Station",
            "place": "蓝夜商会",
            "price": 300
          }
        ],
        "guide": {
          "level": "Station",
          "place": "蓝夜商会",
          "hint": "在商会的首批货品中购买。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/explosive-strike"
        },
        "media": {
          "src": "images/攻略/explosive-strike.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 8,
        "type": 301,
        "name": "坚硬外壳",
        "points": [],
        "shops": [
          {
            "level": "Station",
            "place": "蓝夜商会",
            "price": 350
          }
        ],
        "guide": {
          "level": "Station",
          "place": "蓝夜商会",
          "hint": "在商会的首批货品中购买。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/hard-shell"
        },
        "media": {
          "src": "images/攻略/hard-shell.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 10,
        "type": 301,
        "name": "额外战利品",
        "points": [],
        "shops": [
          {
            "level": "Station",
            "place": "蓝夜商会",
            "price": 250
          }
        ],
        "guide": {
          "level": "Station",
          "place": "蓝夜商会",
          "hint": "在商会的首批货品中购买。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/more-loot"
        },
        "media": {
          "src": "images/攻略/more-loot.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 41,
        "type": 301,
        "name": "连击大师",
        "points": [],
        "shops": [
          {
            "level": "Station",
            "place": "蓝夜商会",
            "price": 250
          }
        ],
        "guide": {
          "level": "Station",
          "place": "蓝夜商会",
          "hint": "先归还仓库钥匙，再查看补货。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/combo-master"
        },
        "media": {
          "src": "images/攻略/combo-master.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 40,
        "type": 301,
        "name": "纵斩大师",
        "points": [],
        "shops": [
          {
            "level": "Station",
            "place": "蓝夜商会",
            "price": 250
          }
        ],
        "guide": {
          "level": "Station",
          "place": "蓝夜商会",
          "hint": "先归还仓库钥匙，再查看补货。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/vertical-slash-master"
        },
        "media": {
          "src": "images/攻略/vertical-slash-master.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 9,
        "type": 301,
        "name": "轻盈身法",
        "points": [],
        "shops": [
          {
            "level": "Station",
            "place": "蓝夜商会",
            "price": 500
          }
        ],
        "guide": {
          "level": "Station",
          "place": "蓝夜商会",
          "hint": "先归还仓库钥匙，再查看补货。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/swift-gesture"
        },
        "media": {
          "src": "images/攻略/swift-gesture.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 37,
        "type": 301,
        "name": "爆料报情报员",
        "points": [],
        "shops": [],
        "noteReward": 50,
        "guide": {
          "level": "Station",
          "place": "爆料报",
          "hint": "把50张舌尖纸条全部交给海斯。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/mistakes-informant"
        },
        "media": {
          "src": "images/攻略/mistakes-informant.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      },
      {
        "id": 1,
        "type": 301,
        "name": "审判之握",
        "points": [
          { "level": "Station", "path": "SubLevel_Station_I-1_MM/DeleteNeddedLevel/NormalChest", "component": "TreasureChest", "quantity": 1 }
        ],
        "shops": [],
        "guide": {
          "level": "Station",
          "place": "A房间 · 后门积分商店",
          "hint": "完成后门游戏赚取积分，再来兑换。",
          "url": "https://waltzandjam.player.gg/wiki/holymoly-stones/arbiters-grasp"
        },
        "media": {
          "src": "images/攻略/arbiters-grasp.webp",
          "caption": "官方 Wiki · 魔力石图标",
          "icon": true
        }
      }
    ],
    "arcade": [
      {
        "id": "CLEAR_ARCADE_01",
        "name": "游戏机 01",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_A-2/Object/ArcadeMachine_GluttonyForest", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_02",
        "name": "游戏机 02",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_A-4/SubLevel_Forest_A-4_Child_03/Object/ArcadeMachine_GluttonyForest", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_03",
        "name": "游戏机 03",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_B-1/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_04",
        "name": "游戏机 04",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_B-2/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_05",
        "name": "游戏机 05",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_C-2/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_06",
        "name": "游戏机 06",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_D-1/Object/ArcadeMachine_GluttonyForest", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_07",
        "name": "游戏机 07",
        "points": [
          { "level": "Forest", "path": "SubLevel_Forest_D-3/Object/ArcadeMachine_GluttonyForest", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_08",
        "name": "游戏机 08",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_Hall_01/ArcadeMachine_Gluttony", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_09",
        "name": "游戏机 09",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_Vent_02/Object/ArcadeMachine_Gluttony", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_10",
        "name": "游戏机 10",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_2F_Storage/Object/ArcadeMachine_Gluttony", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_11",
        "name": "游戏机 11",
        "points": [
          { "level": "Restaurant", "path": "SubLevel_Restaurant_4F_Puzzle_01/Object/ArcadeMachine_Gluttony", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_12",
        "name": "游戏机 12",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_Hall/Object/ArcadeMachine_Envy", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_13",
        "name": "游戏机 13",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_B-1/Object/ArcadeMachine_Envy", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_14",
        "name": "游戏机 14",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_B-4/Object/ArcadeMachine_Envy", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_15",
        "name": "游戏机 15",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_D-1/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_16",
        "name": "游戏机 16",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_E-1/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_17",
        "name": "游戏机 17",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_E-1/Object/ArcadeMachine (1)", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_18",
        "name": "游戏机 18",
        "points": [
          { "level": "EnvyCastle", "path": "SubLevel_EnvyCastle_F-2/Object/======ETC======/ArcadeMachine_Envy", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_19",
        "name": "游戏机 19",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_A-2/Object/ArcadeMachine_Greed", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_20",
        "name": "游戏机 20",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_A-3/SubLevel_DesertField_A-3_Child_03/Object/ArcadeMachine_Greed", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_21",
        "name": "游戏机 21",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_A-4/Object/ArcadeMachine_Greed", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_22",
        "name": "游戏机 22",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_A-7/Object/ArcadeMachine_Greed", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_23",
        "name": "游戏机 23",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_B-1/Object/ArcadeMachine_Greed", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_24",
        "name": "游戏机 24",
        "points": [
          { "level": "DesertField", "path": "SubLevel_DesertField_B-5/Object/ArcadeMachine_Greed", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_25",
        "name": "游戏机 25",
        "points": [
          { "level": "DesertTemple", "path": "SubLevel_DesertTemple_Entrance_02/Object/ArcadeMachine_Greed", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_26",
        "name": "游戏机 26",
        "points": [
          { "level": "DesertTemple", "path": "SubLevel_DesertTemple_Room_02/Object/ArcadeMachine_Greed (1)", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_27",
        "name": "游戏机 27",
        "points": [
          { "level": "DesertTemple", "path": "SubLevel_DesertTemple_Room_04/Object/ArcadeMachine_Greed", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_28",
        "name": "游戏机 28",
        "points": [
          { "level": "Dumbo", "path": "SubLevel_Dumbo_A-1/Object/SaveAndLoad_Mutant/SaveAndLoad_Mutant/Model/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_29",
        "name": "游戏机 29",
        "points": [
          { "level": "Dumbo", "path": "SubLevel_Dumbo_B-2/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_30",
        "name": "游戏机 30",
        "points": [
          { "level": "Dumbo", "path": "SubLevel_Dumbo_C-1/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_31",
        "name": "游戏机 31",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_A-1/Object/ETC/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_32",
        "name": "游戏机 32",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_A-1/Object/ETC/ArcadeMachine (1)", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_33",
        "name": "游戏机 33",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_B-1/Object/ETC/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_34",
        "name": "游戏机 34",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_B-1/Object/ETC/ArcadeMachine02", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_35",
        "name": "游戏机 35",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_B-1/Object/ETC/ArcadeMachine03", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_36",
        "name": "游戏机 36",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_B-2/SubLevel_Island_B-2_Child_02/Object/ETC/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_37",
        "name": "游戏机 37",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_B-2/SubLevel_Island_B-2_Child_02/Object/ArcadeMachine_Set/Models/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_38",
        "name": "游戏机 38",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_B-3/SubLevel_Island_B-3_Child_01/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_39",
        "name": "游戏机 39",
        "points": [
          { "level": "Island", "path": "SubLevel_Island_D-1/Object/ETC/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_40",
        "name": "游戏机 40",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_A-3/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_41",
        "name": "游戏机 41",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_A-3/Object/ArcadeMachine (1)", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_42",
        "name": "游戏机 42",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_B-1/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_43",
        "name": "游戏机 43",
        "points": [
          { "level": "HighTree", "path": "SubLevel_HighTree_C-1/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_44",
        "name": "游戏机 44",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_MainPassage/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_45",
        "name": "游戏机 45",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_MainPassage/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_46",
        "name": "游戏机 46",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_1F_1/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_47",
        "name": "游戏机 47",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_1F_4/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_48",
        "name": "游戏机 48",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_2F_HotSpring/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_49",
        "name": "游戏机 49",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_2F_4/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_50",
        "name": "游戏机 50",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_2F_7/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_51",
        "name": "游戏机 51",
        "points": [
          { "level": "Volcano", "path": "SubLevel_Volcano_3F_5/Object/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_52",
        "name": "游戏机 52",
        "points": [
          { "level": "Arena", "path": "SubLevel_Arena_B-1/Object/ETC/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_53",
        "name": "游戏机 53",
        "points": [
          { "level": "Station", "path": "SubLevel_Station_A-1/ArcadeMachine_Gluttony", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_54",
        "name": "游戏机 54",
        "points": [
          { "level": "Cradle", "path": "SubLevel_Cradle_A-3/SavePoint/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_55",
        "name": "游戏机 55",
        "points": [
          { "level": "Cradle", "path": "SubLevel_Cradle_B-1/SubLevel_Cradle_B-1_Child_01/Level/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_56",
        "name": "游戏机 56",
        "points": [
          { "level": "Cradle", "path": "SubLevel_Cradle_E-1/ArcadeMachine (1)", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_57",
        "name": "游戏机 57",
        "points": [
          { "level": "Cradle", "path": "SubLevel_Cradle_C-1/SubLevel_Cradle_C-1_Child_02/Level/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      },
      {
        "id": "CLEAR_ARCADE_58",
        "name": "游戏机 58",
        "points": [
          { "level": "Cradle", "path": "SubLevel_Cradle_D-2/SavePoint/ArcadeMachine", "component": "ArcadeMachine" }
        ]
      }
    ],
    "quests": [
      {
        "id": "MiniQuest_Gluttony_Abo",
        "name": "“丢脸”的森林朝圣者",
        "steps": [
          {
            "id": "MiniQuest_Gluttony_Abo",
            "place": "福戈森林",
            "hint": "在福戈森林遇见的阿沃。\n弄丢的脑袋和身体正在焦急地互相寻找。\n\n找到阿沃的头，带回到身体那里吧。"
          },
          {
            "id": "MiniQuest_Gluttony_Abo#END",
            "place": "福戈森林",
            "hint": "帮阿沃找回了弄丢的脑袋。\n阿沃得以继续平安地踏上寻找图章的朝圣之路。"
          }
        ],
        "guide": {
          "place": "福戈森林",
          "hint": "在阿沃的身体附近往高处找，拿到头后搬回给身体。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Gluttony_SurpriseClub",
        "name": "恶作剧社团",
        "steps": [
          {
            "id": "MiniQuest_Gluttony_SurpriseClub",
            "place": "福戈森林",
            "hint": "在福戈森林入口遇到了恶作剧社团社员树宝。据树宝所说，其他社员应该知道关于图章的传闻。可为什么没有人按照约定来到集合地点与树宝会合呢？\n\n去寻找另外2名恶作剧社团社员，告诉他们树宝正在福戈森林入口等候。"
          },
          {
            "id": "MiniQuest_Gluttony_SurpriseClub#Step1",
            "place": "福戈森林",
            "hint": "遇到了恶作剧社团的头目石头。据石头所说，约定的集合地点并不是福戈森林前，而是福戈村前的标记站点。石头希望去通知位于5号中央站的最后1名社员……\n\n前往5号中央站寻找那名社员吧。前往码头与航海家签订契约后，即可前往5号中央站。"
          },
          {
            "id": "MiniQuest_Gluttony_SurpriseClub#Step2",
            "place": "福戈森林",
            "hint": "遇到了恶作剧社团最炙手可热的人物火炎，并告知了社团的集合地点。现在或许可以从石头那里获得关于图章的情报了……\n\n使用标记站点，前往最初遇到石头的福戈村前标记站点吧。"
          },
          {
            "id": "MiniQuest_Gluttony_SurpriseClub#END",
            "place": "福戈森林",
            "hint": "恶作剧社团已经全部集合。作为帮忙的回报，得知了位于福戈森林码头附近、寒栗之林彼端的巨大城堡的情报。据说那座城堡里藏着图章……\n\n穿过寒栗之林，去找找那座巨大城堡吧。"
          }
        ],
        "guide": {
          "place": "福戈森林入口",
          "hint": "在入口接到邀请。先去福戈村前的传送点找一名成员，再去5号中央站找另一名，最后回福戈村外集合。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Gluttony_Snale",
        "name": "寻找EATEAT优惠券",
        "steps": [
          {
            "id": "MiniQuest_Gluttony_Snale",
            "place": "EATEAT餐厅",
            "hint": "在EATEAT餐厅遇见的美食家斯奈尔，为了喝到真正超级无敌美味的福戈汤，正在收集EATEAT优惠券。据说只要再集齐3张，就能兑换真正超级无敌美味的福戈汤了……\n\n去寻找藏在餐厅某处的3张EATEAT优惠券吧。\n已找到的优惠券：…张"
          },
          {
            "id": "MiniQuest_Gluttony_Snale#END",
            "place": "EATEAT餐厅",
            "hint": "帮斯奈尔找到了3张EATEAT优惠券。\n终于能喝到真正超级无敌美味的福戈汤了，斯奈尔看起来非常开心。"
          }
        ],
        "guide": {
          "place": "EATEAT餐厅",
          "hint": "收集三张优惠券：2楼解谜房、3楼解谜房、餐厅后方各一张，然后交回给委托人。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        },
        "media": {
          "src": "images/攻略/restaurant-entrance.jpg",
          "caption": "Output Lag · EATEAT餐厅入口参考图",
          "icon": false
        }
      },
      {
        "id": "MiniQuest_Envy_Abo",
        "name": "“丢脸”的影之城朝圣者",
        "steps": [
          {
            "id": "MiniQuest_Envy_Abo",
            "place": "影之城",
            "hint": "在影之城遇见的阿沃。\n弄丢的脑袋和身体正在焦急地互相寻找。\n\n找到阿沃的头，带回到身体那里吧。"
          },
          {
            "id": "MiniQuest_Envy_Abo#END",
            "place": "影之城",
            "hint": "帮阿沃找回了弄丢的脑袋。\n阿沃得以继续平安地踏上寻找图章的朝圣之路。"
          }
        ],
        "guide": {
          "place": "影之城",
          "hint": "去书房找到阿沃的头，搬回给身体。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Envy_TreasureHunter",
        "name": "隐藏的宝物仓库",
        "steps": [
          {
            "id": "MiniQuest_Envy_TreasureHunter",
            "place": "地下墓地",
            "hint": "据在镜后之城遇见的可可恩所说，影之城某处有一个隐藏的宝物仓库。要进入那里，据说需要喊出“影子越长，光就越近”这句暗号……\n\n去影之城地下监狱寻找隐藏的宝物仓库吧。"
          },
          {
            "id": "MiniQuest_Envy_TreasureHunter#END",
            "place": "地下墓地",
            "hint": "发现了影之城的隐藏的宝物仓库。这到底是什么样的仓库呢……？"
          }
        ],
        "guide": {
          "place": "镜后之城 → 影之城地下区域",
          "hint": "从镜后之城的角色处问到暗号，再到影之城地下区域报出暗号。角色身旁的金锁可以略过。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Envy_Tony",
        "name": "托尼丢失的乐谱",
        "steps": [
          {
            "id": "MiniQuest_Envy_Tony",
            "place": "影之城",
            "hint": "郁郁寡欢的钢琴家托尼说乐谱丢了。到底丢哪里去了呢？\n\n去找找托尼的乐谱吧。"
          },
          {
            "id": "MiniQuest_Envy_Tony#END",
            "place": "影之城",
            "hint": "帮托尼找回了乐谱。始作俑者是一幅因为嫌托尼的演奏太吵而满腹怨气的画。\n\n找回乐谱后，托尼重振精神，再次开始了演奏。"
          }
        ],
        "guide": {
          "place": "影之城 B-1",
          "hint": "经过通往2楼的台阶，把在火边取暖的画框搬到浴室画像旁，拿到画像藏着的乐谱，再交给托尼。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Envy_Pipo",
        "name": "碧波的杰作",
        "steps": [
          {
            "id": "MiniQuest_Envy_Pipo",
            "place": "影之城",
            "hint": "碧波完成了一幅名为《白衣朝圣者》的杰作。但据说影之城里已经没有配得上这幅杰作的画框了。\n碧波希望在无所不有的5号中央站找到一个配得上这个杰作的画框……\n\n为了恳切的碧波，去5号中央站找找画框吧。"
          },
          {
            "id": "MiniQuest_Envy_Pipo#DirtyFrame",
            "place": "影之城",
            "hint": "将在5号中央站发现的有味的空画框交给了碧波。但碧波似乎不怎么满意……\n\n也许能在别处找到更好的画框？"
          },
          {
            "id": "MiniQuest_Envy_Pipo#END",
            "place": "影之城",
            "hint": "将从海斯那里得到的闪亮的画框交给了碧波。\n碧波似乎非常满意。"
          }
        ],
        "guide": {
          "place": "影之城 · 碧波的画室",
          "hint": "到5号中央站爆料报交15张舌尖纸条，拿闪亮的画框交给碧波。托伊玩具工坊左下方下水道里的有味空画框需要力量玩偶才能拿到，碧波会拒收。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Greed_Abo",
        "name": "“丢脸”的沙漠朝圣者",
        "steps": [
          {
            "id": "MiniQuest_Greed_Abo",
            "place": "沙海",
            "hint": "在沙海遇见的阿沃。\n弄丢的脑袋和身体正在焦急地互相寻找。\n\n找到阿沃的头，带回到身体那里吧。"
          },
          {
            "id": "MiniQuest_Greed_Abo#END",
            "place": "沙海",
            "hint": "帮阿沃找回了弄丢的脑袋。\n阿沃得以继续平安地踏上寻找图章的朝圣之路。"
          }
        ],
        "guide": {
          "place": "沙海",
          "hint": "在阿沃的身体附近找头，拿到后搬回给身体。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Greed_ForgottenStuff",
        "name": "沙沙人的珍贵之物",
        "steps": [
          {
            "id": "MiniQuest_Greed_ForgottenStuff",
            "place": "沙沙族村",
            "hint": "一名沙沙人在沙沙族村中来回踱步，苦思冥想。终于想起自己把珍贵之物遗落在高处的岩石上。\n\n有没有办法帮忙找回沙沙人的珍贵之物呢？"
          },
          {
            "id": "MiniQuest_Greed_ForgottenStuff#END",
            "place": "沙沙族村",
            "hint": "已将珍贵之物归还给沙沙人。\n看起来或许有些莫名其妙，但对某个人来说，这确实是珍贵之物。"
          }
        ],
        "guide": {
          "place": "沙海 · 沙沙族村",
          "hint": "上到村子上方的高岩石，打开宝箱拿到吃剩的苹果，再拿回去交给沙沙人。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        },
        "media": {
          "src": "images/攻略/desert-village.jpg",
          "caption": "Output Lag · 沙沙族村地形参考图",
          "icon": false
        }
      },
      {
        "id": "MiniQuest_Hub_Eatchu",
        "name": "沙海的美味",
        "steps": [
          {
            "id": "MiniQuest_Hub_Eatchu",
            "place": "星之峡谷",
            "hint": "在5号中央站遇到的伊丘，正在寻找位于星之峡谷某处的硬壳藤壶。据说那是藏在坚硬无比的硬壳果实外壳中的美味……\n\n去帮伊丘找来硬壳藤壶吧。"
          },
          {
            "id": "MiniQuest_Hub_Eatchu#END",
            "place": "星之峡谷",
            "hint": "已将硬壳藤壶交给伊丘。\n终于得到这道沙海的美味，伊丘显得十分高兴。"
          }
        ],
        "guide": {
          "place": "5号中央站 → 星之峡谷",
          "hint": "在中央站接伊丘的委托，到星之峡谷弄开硬壳果实，拿到硬壳藤壶后回去交给伊丘。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Sloth_Abo",
        "name": "“丢脸”的乐园朝圣者",
        "steps": [
          {
            "id": "MiniQuest_Sloth_Abo",
            "place": "不醒乐园",
            "hint": "在不醒乐园遇见的阿沃。\n弄丢的脑袋和身体正在焦急地互相寻找。\n\n找到阿沃的头，带回到身体那里吧。"
          },
          {
            "id": "MiniQuest_Sloth_Abo#END",
            "place": "不醒乐园",
            "hint": "帮阿沃找回了弄丢的脑袋。\n阿沃得以继续平安地踏上寻找图章的朝圣之路。"
          }
        ],
        "guide": {
          "place": "不醒乐园 · 危险区域",
          "hint": "阿沃的头和身体都在地图上不显示的危险区域，进去后把头搬回给身体。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Sloth_SleepingMan",
        "name": "丢失的心爱玩偶",
        "steps": [
          {
            "id": "MiniQuest_Sloth_SleepingMan",
            "place": "安息所",
            "hint": "在所有人都沉浸于甜美梦境的乐园安息所中，遇到了一位无法入睡的居民。\n听说为了入睡所需的心爱玩偶不慎遗失了……\n\n在乐园中找回5个心爱玩偶吧。"
          },
          {
            "id": "MiniQuest_Sloth_SleepingMan#END",
            "place": "安息所",
            "hint": "已将5个心爱玩偶全部找回。\n现在，那位居民终于可以沉入甜美的梦乡了。"
          }
        ],
        "guide": {
          "place": "不醒乐园 · 安息所",
          "hint": "在安息所接任务，找齐5个心爱玩偶。两只在地图上不显示的危险区域；其他点位可在「道具 → 丢失的心爱玩偶」展开查看。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Sloth_WindRoad",
        "name": "风之路的朋友",
        "steps": [
          {
            "id": "MiniQuest_Sloth_WindRoad",
            "place": "不醒乐园",
            "hint": "遇到了一位居民，说什么希望找回被困在风之路的朋友。虽然想把朋友找回来，但本人却懒得亲自行动……\n\n为了让云端上的朋友能够回来，尝试改变风之路吧。"
          },
          {
            "id": "MiniQuest_Sloth_WindRoad#END",
            "place": "不醒乐园",
            "hint": "顺利将云端上的朋友带了回来。\n两位朋友为了庆祝重逢，决定什么也不做。"
          }
        ],
        "guide": {
          "place": "不醒乐园 · 风之路",
          "hint": "切换风之路的方向，为困在云上的朋友接通回来的路线。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Wrath_Abo",
        "name": "“丢脸”的火山朝圣者",
        "steps": [
          {
            "id": "MiniQuest_Wrath_Abo",
            "place": "詹姆斯山2楼",
            "hint": "在詹姆斯山遇见的阿沃。\n弄丢的脑袋和身体正在焦急地互相寻找。\n\n找到阿沃的头，带回到身体那里吧。"
          },
          {
            "id": "MiniQuest_Wrath_Abo#END",
            "place": "詹姆斯山2楼",
            "hint": "帮阿沃找回了弄丢的脑袋。\n阿沃得以继续平安地踏上寻找图章的朝圣之路。"
          }
        ],
        "guide": {
          "place": "詹姆斯的胃",
          "hint": "进去找阿沃的头，再搬回给身体。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Wrath_LookingForFriend",
        "name": "弄丢朋友的朝圣者",
        "steps": [
          {
            "id": "MiniQuest_Wrath_LookingForFriend",
            "place": "詹姆斯山2楼",
            "hint": "在詹姆斯山遇到的朝圣者说自己弄丢了朋友。那位朋友似乎一直想去高处……\n\n把被黏结在高处的朝圣者带回朋友身边吧。"
          },
          {
            "id": "MiniQuest_Wrath_LookingForFriend#END",
            "place": "詹姆斯山2楼",
            "hint": "被黏在高处的朝圣者已经被带回了朋友身边。\n\n两位朋友决定今后再也不分开了。"
          }
        ],
        "guide": {
          "place": "詹姆斯的胃入口",
          "hint": "在胃入口接委托。抬头查看同一房间的高处，把被黏住的朋友带回委托人身边。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Wrath_HealthyBomber",
        "name": "充满活力又炽热的宠物怪物",
        "steps": [
          {
            "id": "MiniQuest_Wrath_HealthyBomber",
            "place": "淋巴温泉",
            "hint": "遇到一个在淋巴温泉感到困扰的白细胞。原本应该炽热燃烧的宠物怪物砰砰，似乎因为身体不适而显得没什么力气。\n\n想办法让砰砰重新炽热起来吧。"
          },
          {
            "id": "MiniQuest_Wrath_HealthyBomber#END",
            "place": "淋巴温泉",
            "hint": "砰砰在炽热的熔岩中被加热后恢复了健康。\n砰砰以及它的主人看起来都十分开心。"
          }
        ],
        "guide": {
          "place": "詹姆斯山 · 淋巴温泉",
          "hint": "找到没精神的砰砰，用附近的岩浆把它暖起来。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Hub_JukeBox",
        "name": "给M的酒馆来点音乐！",
        "steps": [
          {
            "id": "MiniQuest_Hub_JukeBox",
            "place": "5号中央站M的酒馆",
            "hint": "M的酒馆里有一台坏掉的点唱机。如果能找到合适的部件，说不定能让它重新运转。\n\n去寻找能修理点唱机的部件吧。"
          },
          {
            "id": "MiniQuest_Hub_JukeBox#END",
            "place": "5号中央站M的酒馆",
            "hint": "找到了M的酒馆里点唱机所需的部件。\n\n现在可以在M的酒馆里听歌了。"
          }
        ],
        "guide": {
          "place": "5号中央站 · M的酒馆",
          "hint": "向爆料报交10张舌尖纸条，拿到旧齿轮；带到M的酒馆修复点唱机，之后可播放已找到的唱片。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Hub_Arcade",
        "name": "寻找无名的秘密收藏游戏卡带",
        "steps": [
          {
            "id": "MiniQuest_Hub_Arcade",
            "place": "5号中央站A房间",
            "hint": "接受了A房间的无名的委托，要帮对方找回藏在沉睡者的树之宫殿里的秘密收藏游戏卡带。\n\n去寻找无名的游戏卡带吧。"
          },
          {
            "id": "MiniQuest_Hub_Arcade#END",
            "place": "5号中央站A房间",
            "hint": "帮无名找回了藏在沉睡者的树之宫殿里的无名的游戏卡带。\n\n现在可以在A房间的2楼玩到更多的游戏了。"
          }
        ],
        "guide": {
          "place": "5号中央站 · A房间 → 沉睡者的树之宫殿",
          "hint": "在A房间接委托，去树之宫殿 A-6 的宝箱拿游戏卡带，交还后开放A房间二楼的更多游戏。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Hub_Collection",
        "name": "收集海斯的舌尖！",
        "steps": [
          {
            "id": "MiniQuest_Hub_Collection",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step1",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step2",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step3",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。\n送去15个舌尖后，获得了闪亮的画框。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step4",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。\n送去15个舌尖后，获得了闪亮的画框。\n送去20个舌尖后，获得了糖浆碎片。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step5",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。\n送去15个舌尖后，获得了闪亮的画框。\n送去20个舌尖后，获得了糖浆碎片。\n送去25个舌尖后，获得了激光剑图纸。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step6",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。\n送去15个舌尖后，获得了闪亮的画框。\n送去20个舌尖后，获得了糖浆碎片。\n送去25个舌尖后，获得了激光剑图纸。\n送去30个舌尖后，获得了小丑拳套图纸。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step7",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。\n送去15个舌尖后，获得了闪亮的画框。\n送去20个舌尖后，获得了糖浆碎片。\n送去25个舌尖后，获得了激光剑图纸。\n送去30个舌尖后，获得了小丑拳套图纸。\n送去35个舌尖后，获得了丘比特弹弓图纸。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step8",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。\n送去15个舌尖后，获得了闪亮的画框。\n送去20个舌尖后，获得了糖浆碎片。\n送去25个舌尖后，获得了激光剑图纸。\n送去30个舌尖后，获得了小丑拳套图纸。\n送去35个舌尖后，获得了丘比特弹弓图纸。\n送去40个舌尖后，获得了机械抓钩图纸。"
          },
          {
            "id": "MiniQuest_Hub_Collection#Step9",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n再送去…个舌尖，就能获得下一份礼物。\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。\n送去15个舌尖后，获得了闪亮的画框。\n送去20个舌尖后，获得了糖浆碎片。\n送去25个舌尖后，获得了激光剑图纸。\n送去30个舌尖后，获得了小丑拳套图纸。\n送去35个舌尖后，获得了丘比特弹弓图纸。\n送去40个舌尖后，获得了机械抓钩图纸。\n送去45个舌尖后，获得了独角兽锤图纸。"
          },
          {
            "id": "MiniQuest_Hub_Collection#END",
            "place": "5号中央站爆料报",
            "hint": "到目前为止，已经送去了…个舌尖。\n找到了所有舌尖！\n送去5个舌尖后，获得了爱心碎片。\n送去10个舌尖后，获得了旧齿轮。\n送去15个舌尖后，获得了闪亮的画框。\n送去20个舌尖后，获得了糖浆碎片。\n送去25个舌尖后，获得了激光剑图纸。\n送去30个舌尖后，获得了小丑拳套图纸。\n送去35个舌尖后，获得了丘比特弹弓图纸。\n送去40个舌尖后，获得了机械抓钩图纸。\n送去45个舌尖后，获得了独角兽锤图纸。\n送去50个舌尖后，获得了爆料报情报员。"
          }
        ],
        "guide": {
          "place": "5号中央站 · 爆料报",
          "hint": "把50张舌尖纸条交给海斯。每交5张会获得一份奖励，全部点位在「舌尖纸条」页。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Hub_CollectionHint",
        "name": "种下海斯的新鲜的舌尖",
        "steps": [
          {
            "id": "MiniQuest_Hub_CollectionHint",
            "place": "5号中央站爆料报",
            "hint": "海斯拜托你将新鲜的舌尖分别种在5号中央站的黑砂糖团大本营和位于不醒乐园的A/S团基地里。在这两个地方找到合适的位置种下新鲜的舌尖后，向海斯报告吧。"
          },
          {
            "id": "MiniQuest_Hub_CollectionHint#END",
            "place": "5号中央站爆料报",
            "hint": "按照海斯的嘱托，将新鲜的舌尖种在了5号中央站的黑砂糖团大本营和位于不醒乐园的A/S团基地里。海斯作为感谢，给了一本记录着可以找到舌尖地方的记事本。"
          }
        ],
        "guide": {
          "place": "爆料报 → 黑砂糖团大本营 / A/S团基地",
          "hint": "找海斯接任务，把新鲜的舌尖分别种在中央站黑砂糖团大本营及不醒乐园A/S团基地，再向海斯报告。",
          "url": ""
        }
      },
      {
        "id": "MiniQuest_Lust_Abo",
        "name": "“丢脸”的竞技场朝圣者",
        "steps": [
          {
            "id": "MiniQuest_Lust_Abo",
            "place": "恶魔之口竞技场",
            "hint": "在竞技场遇见的阿沃。\n弄丢的脑袋和身体正在焦急地互相寻找。\n\n找到阿沃的头，带回到身体那里吧。"
          },
          {
            "id": "MiniQuest_Lust_Abo#END",
            "place": "恶魔之口竞技场",
            "hint": "帮阿沃找回了弄丢的脑袋。\n阿沃得以继续平安地踏上寻找图章的朝圣之路。"
          }
        ],
        "guide": {
          "place": "恶魔之口竞技场",
          "hint": "头在场内表演杂耍的角色手上。追上去拿到头，搬回给阿沃。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Gluttony_MissingForgo",
        "name": "寻找迷路的福戈",
        "steps": [
          {
            "id": "MiniQuest_Gluttony_MissingForgo",
            "place": "寒栗之林",
            "hint": "听说有一只福戈像福戈&伙伴们一样外出寻找福戈球，结果迷路了。大概是在寒栗之林里迷了路……\n\n如果在寒栗之林中发现了迷路的福戈，救救那家伙吧。"
          },
          {
            "id": "MiniQuest_Gluttony_MissingForgo#END",
            "place": "福戈森林",
            "hint": "将迷路的福戈带回了福戈森林。\n\n迷路的福戈似乎已经安全回到了村庄。"
          }
        ],
        "guide": {
          "place": "寒栗之林 → 福戈森林",
          "hint": "到寒栗之林找到迷路的小福戈，把它带回福戈森林。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      },
      {
        "id": "MiniQuest_Hub_BlueNightShop",
        "name": "蓝夜商会的仓库钥匙",
        "steps": [
          {
            "id": "MiniQuest_Hub_BlueNightShop",
            "place": "5号中央站蓝夜商会",
            "hint": "5号中央站的蓝夜商会丢失了仓库钥匙，导致他们无法出售珍贵的商品。\n\n去寻找可能遗失在5号中央站某处的蓝夜商会仓库钥匙吧。"
          },
          {
            "id": "MiniQuest_Hub_BlueNightShop#END",
            "place": "5号中央站蓝夜商会",
            "hint": "帮忙找回了蓝夜商会的仓库钥匙。\n现在似乎可以买到新商品了。"
          }
        ],
        "guide": {
          "place": "5号中央站 · 蓝夜商会",
          "hint": "在商会接任务，去中央站 A-1 的高处找仓库钥匙。归还后商店追加第二批商品。",
          "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
        }
      }
    ]
  },
  "references": {
    "heart": {
      "total": 32,
      "url": "https://waltzandjam.player.gg/wiki/items",
      "text": "官方 Wiki 列出 32 个爱心碎片，每 4 个合成一颗爱心。"
    },
    "syrup": {
      "total": 28,
      "url": "https://waltzandjam.player.gg/wiki/items",
      "text": "官方 Wiki 列出 28 个糖浆碎片，每 4 个合成一份糖浆。"
    },
    "records": {
      "url": "https://waltzandjam.player.gg/wiki/items",
      "text": "收集唱片后可在M的酒馆点唱，点唱机需要先用旧齿轮修好。"
    },
    "parts": {
      "total": 12,
      "url": "https://waltzandjam.player.gg/wiki/items",
      "text": "官方 Wiki 列出 12+ 个玩具零件；零件可在托伊玩具工坊用来升级武器，升级会扣除背包数量。"
    },
    "items": {
      "url": "https://waltzandjam.player.gg/wiki/items",
      "text": "任务道具可能在交付后离开背包。可展开查看取得途径和用途。"
    },
    "stones": {
      "total": 32,
      "url": "https://waltzandjam.player.gg/wiki/holymoly-stones",
      "text": "本页追踪 32 枚常规魔力石。最终试炼里的临时魔力石有独立清单。"
    },
    "arcade": {
      "url": "https://waltzandjam.player.gg/wiki/backdoor-arcade",
      "text": "本页追踪各区域可互动的游戏机。后门街机有 22 个独立关卡。"
    },
    "quests": {
      "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/",
      "text": "包含攻略列出的 16 条支线、6 次找阿沃的头，以及游戏日志中的舌尖种植委托。"
    }
  },
  "categoryPhotos": {
    "arcade": {
      "src": "images/攻略/arcade-clouds.jpg",
      "caption": "Output Lag · 不醒乐园的游戏机示例",
      "icon": false
    }
  },
  "levelPhotos": {
    "Cradle": {
      "src": "images/攻略/cradle-graveyard.webp",
      "caption": "官方 Wiki · 摇篮墓地战斗截图",
      "icon": false
    },
    "House": {
      "src": "images/攻略/pride-chapter.webp",
      "caption": "官方 Wiki · 第7章章节图",
      "icon": false
    }
  }
};
  global.WaltzCollectibleData = catalog;
  if (typeof module !== "undefined" && module.exports) module.exports = catalog;
})(typeof window !== "undefined" ? window : globalThis);
