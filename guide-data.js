/* 游戏《磕磕绊绊圆舞曲》（Waltz and Jam）舌尖纸条位置资料。
   官方中文译名取自游戏内置本地化表（stringKey / AREA_* / 物品表）。
   位置提示与截图参考 Gamer Social Club、Output Lag 和官方 Wiki。
   存档解析与只读分析都在本机浏览器中完成。 */
(function (global) {
  'use strict';
  var guide = {
  "areas": {
    "forest": {
      "name": "福戈森林",
      "en": "Forgo Forest",
      "subtitle": "A / B / C 区 · 共 5 张",
      "order": 1,
      "image": "images/maps/forest.jpg"
    },
    "station": {
      "name": "5号中央站",
      "en": "Central Station No.5",
      "subtitle": "A / E / F / I 区 · 共 5 张",
      "order": 2,
      "image": "images/maps/station.jpg"
    },
    "restaurant": {
      "name": "EATEAT餐厅",
      "en": "Restaurant EATEAT",
      "subtitle": "餐厅3楼与通风口 · 共 2 张",
      "order": 3,
      "image": "images/maps/restaurant.jpg"
    },
    "castle": {
      "name": "影之城",
      "en": "Shadow Castle",
      "subtitle": "寒栗之林 / 影之城 / 镜后之城 · 共 8 张",
      "order": 4,
      "image": "images/maps/castle.jpg"
    },
    "desert": {
      "name": "沙海",
      "en": "Sea Desert",
      "subtitle": "A / B 区与沙沙族村 · 共 7 张",
      "order": 5,
      "image": "images/maps/desert.jpg"
    },
    "temple": {
      "name": "俯伏神殿",
      "en": "Temple of the Prostrated",
      "subtitle": "俯伏神殿区域 · 共 3 张",
      "order": 6,
      "image": "images/maps/temple.jpg"
    },
    "paradise": {
      "name": "不醒乐园",
      "en": "Paradise of the Unawakened",
      "subtitle": "云朵与风扇区域 · 共 6 张",
      "order": 7,
      "image": "images/maps/paradise.jpg"
    },
    "tree": {
      "name": "沉睡者的树之宫殿",
      "en": "Tree Palace of the Unawakened",
      "subtitle": "树雕像与圆盘机关区域 · 共 4 张",
      "order": 8,
      "image": "images/maps/tree.jpg"
    },
    "james": {
      "name": "詹姆斯山",
      "en": "Mt. James",
      "subtitle": "淋巴温泉 / 胰脏 / 心房 · 共 7 张",
      "order": 9,
      "image": "images/maps/james.jpg"
    },
    "devil": {
      "name": "恶魔之口",
      "en": "Devil's Mouth",
      "subtitle": "含M的酒馆后的隐藏区 · 共 3 张",
      "order": 10,
      "image": "images/maps/devil.jpg"
    }
  },
  "areaOrder": [
    "forest",
    "station",
    "restaurant",
    "castle",
    "desert",
    "temple",
    "paradise",
    "tree",
    "james",
    "devil"
  ],
  "notes": [
    {
      "n": 1,
      "area": "forest",
      "title": "起点 · 卷叶桥对面",
      "hint": "在福戈森林起点附近，和卷起来的叶桥相对；用弹跳蘑菇跳到上方的叶子上。",
      "sectorLabel": "A-2 · 卷叶桥附近 / 叶屋顶",
      "mainFile": "MainLevel_Forest.dat",
      "objectPath": "SubLevel_Forest_A-2/Object/LeafRoof/Collider/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/01.jpg",
        "images/notes/01-2.jpg"
      ]
    },
    {
      "n": 2,
      "area": "forest",
      "title": "大空心树 · 瀑布后",
      "hint": "藏在可以进入的大空心树附近的小瀑布后面。",
      "sectorLabel": "A-2 · 大空心树瀑布后",
      "mainFile": "MainLevel_Forest.dat",
      "objectPath": "SubLevel_Forest_A-2/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/02.jpg",
        "images/notes/02-2.jpg"
      ]
    },
    {
      "n": 3,
      "area": "forest",
      "title": "圣所之林 · 荷叶瀑布",
      "hint": "在圣所之林踩着成排的荷叶过水，顺着荷叶方向走，纸条在瀑布后面。",
      "sectorLabel": "C-2 · 圣所之林深处",
      "mainFile": "MainLevel_Forest.dat",
      "objectPath": "SubLevel_Forest_C-1/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/03.jpg",
        "images/notes/03-2.jpg",
        "images/notes/03-3.jpg"
      ]
    },
    {
      "n": 4,
      "area": "forest",
      "title": "圣所之林入口 · 高台石洞",
      "hint": "在圣所之林入口附近，右边用弹跳蘑菇和玩具拳套过水到高台，走短叶桥；把榴弹敌人打到碎石里炸开洞，跳下去。",
      "sectorLabel": "B-2 · 圣所之林入口",
      "mainFile": "MainLevel_Forest.dat",
      "objectPath": "SubLevel_Forest_B-2/Object/FieldPickableItem_Collection",
      "requires": [
        "punch"
      ],
      "images": [
        "images/notes/04.jpg",
        "images/notes/04-4.jpg",
        "images/notes/04-2.jpg",
        "images/notes/04-3.jpg"
      ]
    },
    {
      "n": 5,
      "area": "forest",
      "title": "圣所之林 · 青蛙石柱",
      "hint": "拿到冲刺玩偶后回到圣所之林，到青蛙雕像吐水果的高处水区，用冲刺跳到最后一根石柱上。",
      "sectorLabel": "C-1 · 圣所之林高处水区",
      "mainFile": "MainLevel_Forest.dat",
      "objectPath": "SubLevel_Forest_C-2/Object/FieldPickableItem_Collection",
      "requires": [
        "dash"
      ],
      "images": [
        "images/notes/05.jpg",
        "images/notes/05-2.jpg",
        "images/notes/05-3.jpg",
        "images/notes/05-4.jpg"
      ]
    },
    {
      "n": 6,
      "area": "station",
      "title": "M的酒馆 · 点唱机墙边",
      "hint": "在5号中央站的M的酒馆里，纸条贴在点唱机旁边的墙上。",
      "sectorLabel": "E-1 · M的酒馆",
      "mainFile": "MainLevel_Station.dat",
      "objectPath": "SubLevel_Station_E-1/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/06.jpg",
        "images/notes/06-2.jpg",
        "images/notes/06-3.jpg"
      ]
    },
    {
      "n": 7,
      "area": "station",
      "title": "托伊玩具工坊 · 柜台旁",
      "hint": "在托伊玩具工坊里，柜台旁边。",
      "sectorLabel": "F-1 · 托伊玩具工坊",
      "mainFile": "MainLevel_Station.dat",
      "objectPath": "SubLevel_Station_F-1/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/07.jpg",
        "images/notes/07-2.jpg",
        "images/notes/07-3.jpg"
      ]
    },
    {
      "n": 8,
      "area": "station",
      "title": "5号中央站高层 · 紫色结构后",
      "hint": "到洛所在的高层、黑砂糖团大本营入口那一层，绕到大型紫色结构后面。",
      "sectorLabel": "A-1 · 5号中央站高层",
      "mainFile": "MainLevel_Station.dat",
      "objectPath": "SubLevel_Station_A-1/Object/FieldPickableItem_Collection (1)",
      "requires": [],
      "images": [
        "images/notes/08.jpg",
        "images/notes/08-2.jpg",
        "images/notes/08-3.jpg"
      ]
    },
    {
      "n": 9,
      "area": "station",
      "title": "黑砂糖团大本营 · 雕像与楼梯间",
      "hint": "进入黑砂糖团大本营后，看左边脚部雕像和楼梯之间。",
      "sectorLabel": "I-1 · 黑砂糖团大本营",
      "mainFile": "MainLevel_Station.dat",
      "objectPath": "SubLevel_Station_I-1/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/09.jpg",
        "images/notes/09-2.jpg"
      ]
    },
    {
      "n": 10,
      "area": "devil",
      "title": "M的酒馆隐藏区 · 可疑的场所",
      "hint": "拿到透镜玩偶后，在M的酒馆后墙打开暗门；坐希博到可疑的场所，跑到最里面。",
      "sectorLabel": "隐藏区 · 可疑的场所",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "lens"
      ],
      "images": [
        "images/notes/10.jpg",
        "images/notes/10-2.jpg",
        "images/notes/10-3.jpg",
        "images/notes/10-4.jpg"
      ]
    },
    {
      "n": 11,
      "area": "station",
      "title": "托伊玩具工坊外 · 排水管",
      "hint": "在托伊玩具工坊和爆料报外面的栏杆处，用透镜玩偶查看下方墙上的奇怪符号，会出现平台；纸条在排水管口。",
      "sectorLabel": "A-1 · 托伊玩具工坊外栏杆",
      "mainFile": "MainLevel_Station.dat",
      "objectPath": "SubLevel_Station_A-1/Object/LensHint_Collection/LensLevel/FieldPickableItem_Collection (1)",
      "requires": [
        "lens"
      ],
      "images": [
        "images/notes/11.jpg",
        "images/notes/11-2.jpg"
      ]
    },
    {
      "n": 12,
      "area": "restaurant",
      "title": "3楼 · 水槽",
      "hint": "在EATEAT餐厅3楼，纸条泡在水槽里的水中。",
      "sectorLabel": "3楼 · 水槽",
      "mainFile": "MainLevel_Restaurant.dat",
      "objectPath": "SubLevel_Restaurant_3F_Puzzle_02/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/12.jpg",
        "images/notes/12-2.jpg"
      ]
    },
    {
      "n": 13,
      "area": "restaurant",
      "title": "3楼–4楼 · 通风口",
      "hint": "在EATEAT餐厅3楼和4楼之间的通风口里，需要推箱子才能到达。",
      "sectorLabel": "3楼–4楼 · 通风口",
      "mainFile": "MainLevel_Restaurant.dat",
      "objectPath": "SubLevel_Restaurant_Vent_02/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/13.jpg",
        "images/notes/13-2.jpg"
      ]
    },
    {
      "n": 14,
      "area": "castle",
      "title": "寒栗之林 · 迷雾后的木坡道",
      "hint": "在寒栗之林，借助引路灯的力量穿过迷雾后，沿另一侧的木坡道上去。",
      "sectorLabel": "寒栗之林 · 迷雾区",
      "mainFile": "MainLevel_EnvyCastle.dat",
      "objectPath": "SubLevel_EnvyCastle_Outside/Hide/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/14.jpg",
        "images/notes/14-2.jpg",
        "images/notes/14-3.jpg"
      ]
    },
    {
      "n": 15,
      "area": "castle",
      "title": "托尼的钢琴房 · 桌上",
      "hint": "在托尼弹钢琴的房间里，纸条在一张桌子上。",
      "sectorLabel": "B-2 · 托尼的钢琴房",
      "mainFile": "MainLevel_EnvyCastle.dat",
      "objectPath": "SubLevel_EnvyCastle_B-2/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/15.jpg",
        "images/notes/15-2.jpg",
        "images/notes/15-3.jpg"
      ]
    },
    {
      "n": 16,
      "area": "castle",
      "title": "暗影221世战后 · 左侧盔甲",
      "hint": "击败暗影221世后，从房间后面的梯子上去，看左侧盔甲的脚边。",
      "sectorLabel": "B-6 · 暗影221世战后",
      "mainFile": "MainLevel_EnvyCastle.dat",
      "objectPath": "SubLevel_EnvyCastle_B-6/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/16.jpg",
        "images/notes/16-2.jpg",
        "images/notes/16-3.jpg"
      ]
    },
    {
      "n": 17,
      "area": "castle",
      "title": "主厅 · 吊灯",
      "hint": "在影之城主厅尽头爬梯子拿到眼球，带到另一端点亮；踩着显形的平台一路跳到吊灯上的纸条。",
      "sectorLabel": "主厅 · 吊灯",
      "mainFile": "MainLevel_EnvyCastle.dat",
      "objectPath": "SubLevel_EnvyCastle_Hall/Object/ChandelierWithItem/Model/FieldPickableItem_Collection",
      "requires": [
        "fling"
      ],
      "images": [
        "images/notes/17.jpg",
        "images/notes/17-2.jpg",
        "images/notes/17-3.jpg"
      ]
    },
    {
      "n": 18,
      "area": "castle",
      "title": "镜后之城 · T形走廊基座",
      "hint": "在镜后之城，爬上T形走廊的楼梯，纸条在基座上。",
      "sectorLabel": "镜后之城 · A-5",
      "mainFile": "MainLevel_EnvyCastle.dat",
      "objectPath": "SubLevel_EnvyCastle_Light_A-5/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/18.jpg",
        "images/notes/18-2.jpg"
      ]
    },
    {
      "n": 19,
      "area": "castle",
      "title": "影之城3楼 · 断楼梯前",
      "hint": "到达影之城3楼后，从屏幕下方的门口进去，沿路走到断掉的楼梯前。",
      "sectorLabel": "F-1 · 影之城3楼",
      "mainFile": "MainLevel_EnvyCastle.dat",
      "objectPath": "SubLevel_EnvyCastle_F-1/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/19.jpg",
        "images/notes/19-2.jpg",
        "images/notes/19-3.jpg"
      ]
    },
    {
      "n": 20,
      "area": "castle",
      "title": "镜后之城大厅 · 暗影平台",
      "hint": "拿到透镜玩偶后重返镜后之城，用透镜玩偶亮出更多暗影平台，沿主大厅走到另一边。",
      "sectorLabel": "镜后之城 · 大厅",
      "mainFile": "MainLevel_EnvyCastle.dat",
      "objectPath": "SubLevel_EnvyCastle_Light_Hall/Object/LensObjects/POC_Lensable/Model/FieldPickableItem_Collection",
      "requires": [
        "lens"
      ],
      "images": [
        "images/notes/20.jpg",
        "images/notes/20-2.jpg",
        "images/notes/20-3.jpg",
        "images/notes/20-4.jpg"
      ]
    },
    {
      "n": 21,
      "area": "castle",
      "title": "宴会场走廊 · 楼梯下石块",
      "hint": "拿到玩具锤后，回到通往宴会场的走廊，砸开楼梯下的石块。",
      "sectorLabel": "B-1 · 通往宴会场的走廊",
      "mainFile": "MainLevel_EnvyCastle.dat",
      "objectPath": "SubLevel_EnvyCastle_B-1/Object/FieldPickableItem_Collection",
      "requires": [
        "hammer"
      ],
      "images": [
        "images/notes/21.jpg",
        "images/notes/21-2.jpg",
        "images/notes/21-3.jpg"
      ]
    },
    {
      "n": 22,
      "area": "desert",
      "title": "沙漠起点 · 流沙池底",
      "hint": "刚到沙海时，沿沙坡往上，跳进有沙鲨的流沙池，在底部角落的干沙堆上。",
      "sectorLabel": "A-2 · 起点流沙池",
      "mainFile": "MainLevel_DesertField.dat",
      "objectPath": "SubLevel_DesertField_A-2/Object/FieldPickableItem_Collection (1)",
      "requires": [],
      "images": [
        "images/notes/22.jpg",
        "images/notes/22-2.jpg",
        "images/notes/22-3.jpg"
      ]
    },
    {
      "n": 23,
      "area": "desert",
      "title": "通往詹姆斯山的路旁",
      "hint": "在通往詹姆斯山的路上，露天放在路边的纸条。",
      "sectorLabel": "A-5 · 通往詹姆斯山主路",
      "mainFile": "MainLevel_DesertField.dat",
      "objectPath": "SubLevel_DesertField_A-5/SubLevel_DesertField_A-5_Child_01/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/23.jpg",
        "images/notes/23-2.jpg"
      ]
    },
    {
      "n": 24,
      "area": "desert",
      "title": "星之峡谷深处 · 毒液与蛤蜊植物",
      "hint": "在星之峡谷深处找到地面有绿色毒液和几株蛤蜊植物的区域，用贾姆清理毒液，纸条就在地上。",
      "sectorLabel": "B-4 · 星之峡谷深处",
      "mainFile": "MainLevel_DesertField.dat",
      "objectPath": "SubLevel_DesertField_B-4/Object/FieldPickableItem_Collection",
      "requires": [
        "jam"
      ],
      "images": [
        "images/notes/24.jpg",
        "images/notes/24-2.jpg",
        "images/notes/24-3.jpg"
      ]
    },
    {
      "n": 25,
      "area": "desert",
      "title": "星之峡谷 · 滑索下方",
      "hint": "在通往星之峡谷的滑索正下方。",
      "sectorLabel": "B-5 · 星之峡谷滑索下方",
      "mainFile": "MainLevel_DesertField.dat",
      "objectPath": "SubLevel_DesertField_B-5/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/25.jpg",
        "images/notes/25-2.jpg"
      ]
    },
    {
      "n": 26,
      "area": "desert",
      "title": "墨墨星巢穴外 · 彩色岩壁",
      "hint": "拿到透镜玩偶后，到墨墨星巢穴外的传送点，跳下有彩色可攀爬岩壁的地方，用透镜玩偶查看地上的奇怪符号。",
      "sectorLabel": "B-2 · 墨墨星巢穴外岩壁",
      "mainFile": "MainLevel_DesertField.dat",
      "objectPath": "SubLevel_DesertField_B-2/Object/POC_Lensable/Model/FieldPickableItem_Collection",
      "requires": [
        "lens"
      ],
      "images": [
        "images/notes/26.jpg",
        "images/notes/26-2.jpg",
        "images/notes/26-3.jpg"
      ]
    },
    {
      "n": 27,
      "area": "desert",
      "title": "沙沙族村 · 小池塘对岸",
      "hint": "击败噔宝后回到沙沙族村，到最下方的小池塘；用弹弓和贾姆把水排干，过到对面的帐篷前。",
      "sectorLabel": "沙沙族村 · 池塘",
      "mainFile": "MainLevel_DesertField.dat",
      "objectPath": "SubLevel_DesertField_Town/Object/FieldPickableItem_Collection",
      "requires": [
        "slingshot",
        "jam"
      ],
      "images": [
        "images/notes/27.jpg",
        "images/notes/27-2.jpg",
        "images/notes/27-3.jpg"
      ]
    },
    {
      "n": 28,
      "area": "desert",
      "title": "沙沙族村 · 高石碑顶",
      "hint": "从上一张纸条的位置，沿帐篷后面的沙坡往上再往左，纸条在高石碑顶上。",
      "sectorLabel": "沙沙族村 · 高石碑",
      "mainFile": "MainLevel_DesertField.dat",
      "objectPath": "SubLevel_DesertField_Town/Object/FieldPickableItem_Collection (2)",
      "requires": [],
      "images": [
        "images/notes/28.jpg",
        "images/notes/28-2.jpg",
        "images/notes/28-3.jpg"
      ]
    },
    {
      "n": 29,
      "area": "temple",
      "title": "俯伏神殿 · 齿轮销钉房间",
      "hint": "在俯伏神殿里需要拔出齿轮销钉才能继续深入的房间，纸条在地上。",
      "sectorLabel": "1楼-1 · 齿轮销钉房间",
      "mainFile": "MainLevel_Volcano.dat",
      "objectPath": "SubLevel_Volcano_1F_1/Object/FieldPickableItem_Collection (1)",
      "requires": [],
      "images": [
        "images/notes/29.jpg",
        "images/notes/29-2.jpg"
      ]
    },
    {
      "n": 30,
      "area": "temple",
      "title": "俯伏神殿 · 伸长平台小平台",
      "hint": "到达要用贾姆和弹弓通过的房间后，找屏幕边缘的可伸长平台，过去后在小平台上。",
      "sectorLabel": "俯伏神殿深处",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "slingshot",
        "jam"
      ],
      "images": [
        "images/notes/30.jpg",
        "images/notes/30-2.jpg",
        "images/notes/30-3.jpg"
      ]
    },
    {
      "n": 31,
      "area": "temple",
      "title": "俯伏神殿 · 栏杆下隐藏平台",
      "hint": "拿到透镜玩偶后快速传送回俯伏神殿，在栏杆旁用透镜玩偶查看下方奇怪符号，平台上有纸条。",
      "sectorLabel": "俯伏神殿 · 透镜隐藏点",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "lens"
      ],
      "images": [
        "images/notes/31.jpg",
        "images/notes/31-2.jpg"
      ]
    },
    {
      "n": 32,
      "area": "paradise",
      "title": "不醒乐园起点 · 路牌风扇云朵",
      "hint": "在不醒乐园起点附近，踩着可旋转风扇吹出的云朵；打一下路牌旁的风扇，乘云到平台。",
      "sectorLabel": "不醒乐园起点",
      "mainFile": null,
      "objectPath": null,
      "requires": [],
      "images": [
        "images/notes/32.jpg",
        "images/notes/32-2.jpg",
        "images/notes/32-3.jpg"
      ]
    },
    {
      "n": 33,
      "area": "paradise",
      "title": "不醒乐园 · 单洞层风扇小平台",
      "hint": "用贾姆飘过宽缺口后，到地面只有一个洞的那层，转动风扇，飘到小平台上。",
      "sectorLabel": "不醒乐园 · 单洞层",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "jam"
      ],
      "images": [
        "images/notes/33.jpg",
        "images/notes/33-2.jpg",
        "images/notes/33-3.jpg",
        "images/notes/33-4.jpg",
        "images/notes/33-5.jpg"
      ]
    },
    {
      "n": 34,
      "area": "paradise",
      "title": "安息所 · 桥前雪地边缘",
      "hint": "到达安息所后往右下走，在桥前跳到对面的雪地边缘。",
      "sectorLabel": "安息所",
      "mainFile": null,
      "objectPath": null,
      "requires": [],
      "images": [
        "images/notes/34.jpg",
        "images/notes/34-2.jpg",
        "images/notes/34-3.jpg"
      ]
    },
    {
      "n": 35,
      "area": "paradise",
      "title": "苏醒安息所 · 云堆旁",
      "hint": "击败咕噜噜后，华尔兹会掉进苏醒安息所，周围是睡着的朝圣者；纸条在云堆旁的地上。",
      "sectorLabel": "苏醒安息所",
      "mainFile": null,
      "objectPath": null,
      "requires": [],
      "images": [
        "images/notes/35.jpg",
        "images/notes/35-2.jpg"
      ]
    },
    {
      "n": 36,
      "area": "paradise",
      "title": "不醒乐园起点 · 浮空平台",
      "hint": "拿到玩具抓钩后回到不醒乐园起点，在保存点上方的钩子处钩住浮空平台，纸条在其中一个平台上。",
      "sectorLabel": "不醒乐园起点 · 保存点上方",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "hook"
      ],
      "images": [
        "images/notes/36.jpg",
        "images/notes/36-2.jpg",
        "images/notes/36-3.jpg"
      ]
    },
    {
      "n": 37,
      "area": "paradise",
      "title": "朝圣者桥右侧 · 风道与风扇",
      "hint": "从上一张继续走到有朝圣者站着的桥，往右用玩具抓钩钩浮空平台；尽头用贾姆炸弹打通风道，再转动浮空平台上的风扇。",
      "sectorLabel": "朝圣者桥右侧",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "hook",
        "jamBomb"
      ],
      "images": [
        "images/notes/37.jpg",
        "images/notes/37-2.jpg",
        "images/notes/37-3.jpg",
        "images/notes/37-4.jpg",
        "images/notes/37-5.jpg"
      ]
    },
    {
      "n": 38,
      "area": "tree",
      "title": "树之宫殿 · 树雕像绿钩",
      "hint": "进入沉睡者的树之宫殿后，到中央有树雕像的圆形平台（传送点处），用玩具抓钩钩附近绿色钩子，纸条在乐园的粉末云团里。",
      "sectorLabel": "树之宫殿 · 树雕像处",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "hook"
      ],
      "images": [
        "images/notes/38.jpg",
        "images/notes/38-2.jpg"
      ]
    },
    {
      "n": 39,
      "area": "tree",
      "title": "树之宫殿 · 橙钩平台",
      "hint": "回到树雕像，把地面最大圆盘转到最右；再用绿钩上平台，把乐园的粉末节点打出去减速橙色钩平台，过去找纸条。",
      "sectorLabel": "树之宫殿 · 最大圆盘在右",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "hook"
      ],
      "images": [
        "images/notes/39.jpg",
        "images/notes/39-2.jpg",
        "images/notes/39-3.jpg",
        "images/notes/39-4.jpg",
        "images/notes/39-5.jpg",
        "images/notes/39-6.jpg"
      ]
    },
    {
      "n": 40,
      "area": "tree",
      "title": "树之宫殿 · 橙叶隧道与发光植物",
      "hint": "回树雕像，把最大圆盘转到最左，沿坡道上行，砍掉橙色叶子进入隧道；到发光植物处让贾姆互动，用乐园的粉末通过。",
      "sectorLabel": "树之宫殿 · 最大圆盘在左",
      "mainFile": null,
      "objectPath": null,
      "requires": [],
      "images": [
        "images/notes/40.jpg",
        "images/notes/40-2.jpg",
        "images/notes/40-3.jpg",
        "images/notes/40-4.jpg",
        "images/notes/40-5.jpg",
        "images/notes/40-6.jpg",
        "images/notes/40-7.jpg",
        "images/notes/40-8.jpg",
        "images/notes/40-9.jpg",
        "images/notes/40-10.jpg"
      ]
    },
    {
      "n": 41,
      "area": "tree",
      "title": "树之宫殿 · 左侧平台",
      "hint": "回树雕像，把最大圆盘和中间圆盘都转到左边，沿坡道尽量往上，走左边平台到纸条。",
      "sectorLabel": "树之宫殿 · 最大圆盘和中间圆盘在左",
      "mainFile": null,
      "objectPath": null,
      "requires": [],
      "images": [
        "images/notes/41.jpg",
        "images/notes/41-2.jpg",
        "images/notes/41-3.jpg"
      ]
    },
    {
      "n": 42,
      "area": "james",
      "title": "拿到玩具锤后 · 岩浆石块下",
      "hint": "刚拿到玩具锤后，附近有几块可以砸开的大型岩浆石块，纸条就在其中一块下面。",
      "sectorLabel": "1楼-4 · 玩具锤岩浆石块",
      "mainFile": "MainLevel_Volcano.dat",
      "objectPath": "SubLevel_Volcano_1F_4/Object/FieldPickableItem_Collection",
      "requires": [
        "hammer"
      ],
      "images": [
        "images/notes/42.jpg",
        "images/notes/42-2.jpg",
        "images/notes/42-3.jpg"
      ]
    },
    {
      "n": 43,
      "area": "james",
      "title": "淋巴温泉 · 移动商店对面木桶",
      "hint": "到达淋巴温泉后，在波乌先生的移动商店对面的木桶里。",
      "sectorLabel": "2楼 · 淋巴温泉木桶",
      "mainFile": "MainLevel_Volcano.dat",
      "objectPath": "SubLevel_Volcano_2F_HotSpring/Object/FieldPickableItem_Collection (1)",
      "requires": [],
      "images": [
        "images/notes/43.jpg",
        "images/notes/43-2.jpg"
      ]
    },
    {
      "n": 44,
      "area": "james",
      "title": "拿詹姆斯胃钥匙后 · 瀑布高处平台",
      "hint": "掉进洞里拿到詹姆斯胃钥匙后，用玩具锤交换六边形平台、用玩具抓钩上巨石；走过岩浆陷阱并下瀑布，纸条在高处平台。",
      "sectorLabel": "詹姆斯的胃",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "hammer",
        "hook"
      ],
      "images": [
        "images/notes/44.jpg",
        "images/notes/44-2.jpg",
        "images/notes/44-3.jpg",
        "images/notes/44-4.jpg",
        "images/notes/44-5.jpg"
      ]
    },
    {
      "n": 45,
      "area": "james",
      "title": "詹姆斯的胰脏 · 黏合蜂蜜密室",
      "hint": "到詹姆斯的胰脏区域，学会用黏合蜂蜜爬墙；让贾姆和植物互动，爬上高台，在按钮附近放黏合蜂蜜再砸按钮，打开密室。",
      "sectorLabel": "2楼-5 · 詹姆斯的胰脏",
      "mainFile": "MainLevel_Volcano.dat",
      "objectPath": "SubLevel_Volcano_2F_5/Object/FieldPickableItem_Collection",
      "requires": [
        "hammer"
      ],
      "images": [
        "images/notes/45.jpg",
        "images/notes/45-2.jpg",
        "images/notes/45-3.jpg",
        "images/notes/45-4.jpg"
      ]
    },
    {
      "n": 46,
      "area": "james",
      "title": "淋巴温泉 · 蜂巢下保存点旁",
      "hint": "摧毁淋巴温泉的蜂巢后，推着巨石下几段熔岩瀑布；到底部保存点旁的角落，镜头会转向墙上的奇怪符号，用透镜玩偶查看。",
      "sectorLabel": "2楼 · 淋巴温泉透镜隐藏点",
      "mainFile": "MainLevel_Volcano.dat",
      "objectPath": "SubLevel_Volcano_2F_HotSpring/Object/POC_Lensable/Model/FieldPickableItem_Collection",
      "requires": [
        "hammer",
        "lens"
      ],
      "images": [
        "images/notes/46.jpg",
        "images/notes/46-2.jpg",
        "images/notes/46-3.jpg",
        "images/notes/46-4.jpg"
      ]
    },
    {
      "n": 47,
      "area": "james",
      "title": "詹姆斯的心房 · 熔岩喷口凸台",
      "hint": "在詹姆斯的心房需要跳岩浆池、踩平台到巨石的房间，把巨石沿原路推回；经过岩浆陷阱，到角落里有熔岩喷口的凸起平台。",
      "sectorLabel": "3楼-2 · 詹姆斯的心房",
      "mainFile": "MainLevel_Volcano.dat",
      "objectPath": "SubLevel_Volcano_3F_2/Object/FieldPickableItem_Collection",
      "requires": [
        "power"
      ],
      "images": [
        "images/notes/47.jpg",
        "images/notes/47-2.jpg",
        "images/notes/47-3.jpg"
      ]
    },
    {
      "n": 48,
      "area": "james",
      "title": "詹姆斯的心房 · 岩浆涨落房间",
      "hint": "在詹姆斯的心房岩浆左右涨落的房间，跳浮空平台、用六边形平台到另一侧，再躲开红色烫杆，到纸条处。",
      "sectorLabel": "3楼-4 · 心房岩浆房",
      "mainFile": "MainLevel_Volcano.dat",
      "objectPath": "SubLevel_Volcano_3F_4/Object/FieldPickableItem_Collection",
      "requires": [],
      "images": [
        "images/notes/48.jpg",
        "images/notes/48-2.jpg",
        "images/notes/48-3.jpg",
        "images/notes/48-4.jpg",
        "images/notes/48-5.jpg"
      ]
    },
    {
      "n": 49,
      "area": "devil",
      "title": "恶魔之口 · 两个小拱门之间",
      "hint": "进入5号中央站下方的恶魔之口后，绕边缘走到两个小拱门之间的地上。",
      "sectorLabel": "恶魔之口 · 下层",
      "mainFile": null,
      "objectPath": null,
      "requires": [],
      "images": [
        "images/notes/49.jpg",
        "images/notes/49-2.jpg",
        "images/notes/49-3.jpg",
        "images/notes/49-4.jpg"
      ]
    },
    {
      "n": 50,
      "area": "devil",
      "title": "恶魔之口 · 第二座拱门顶",
      "hint": "用二段跳上放着宝箱的台子，再跳一次用玩具抓钩钩住上方绿色钩子，连续荡过缺口到第二座拱门顶上。",
      "sectorLabel": "恶魔之口 · 第二座拱门",
      "mainFile": null,
      "objectPath": null,
      "requires": [
        "doubleJump",
        "hook"
      ],
      "images": [
        "images/notes/50.jpg",
        "images/notes/50-2.jpg",
        "images/notes/50-3.jpg",
        "images/notes/50-4.jpg",
        "images/notes/50-5.jpg"
      ]
    }
  ],
  "abilities": {
    "dash": {
      "name": "冲刺玩偶",
      "en": "Dash Figurine"
    },
    "power": {
      "name": "力量玩偶",
      "en": "Power Figurine"
    },
    "fling": {
      "name": "投掷玩偶",
      "en": "Fling Figurine"
    },
    "punch": {
      "name": "玩具拳套",
      "en": "Toy Punch"
    },
    "slingshot": {
      "name": "玩具弹弓",
      "en": "Toy Slingshot"
    },
    "hammer": {
      "name": "玩具锤",
      "en": "Toy Hammer"
    },
    "hook": {
      "name": "玩具抓钩",
      "en": "Toy Hook"
    },
    "lens": {
      "name": "透镜玩偶",
      "en": "Omni-Lens Figurine"
    },
    "jam": {
      "name": "贾姆",
      "en": "Jam"
    },
    "jamBomb": {
      "name": "贾姆炸弹",
      "en": "Jam Bomb"
    },
    "doubleJump": {
      "name": "二段跳",
      "en": "Double Jump"
    }
  },
  "sources": [
    {
      "name": "Gamer Social Club",
      "url": "https://gamersocialclub.ca/2026/12/09/waltz-and-jam-special-informant-achievement-guide/"
    },
    {
      "name": "Output Lag",
      "url": "https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/"
    },
    {
      "name": "Waltz and Jam Official Wiki",
      "url": "https://waltzandjam.player.gg/wiki"
    }
  ]
};
  global.WaltzGuide = guide;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.WaltzGuide;
  }
})(typeof window !== 'undefined' ? window : globalThis);
