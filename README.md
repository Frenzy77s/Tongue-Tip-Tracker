# Tongue-Tip Tracker

《磕磕绊绊圆舞曲》（Waltz and Jam）的非官方舌尖纸条收集助手。

读取本地存档，对照全部 50 个舌尖纸条点位，显示每张地图的收集进度、未收集纸条的大概位置、具体位置、拿法、前置能力和位置截图。所有解析都在浏览器本地完成，只读存档，不会上传存档文件。

## 功能

- 每张地图的收集进度，按“还没收齐、已经收齐、区域未解锁”排序
- 点开地图后，显示该地图内未收集的纸条；已收集的纸条收在下方折叠里
- 每条纸条带有位置说明、拿法、前置能力和攻略里的全部位置截图
- 多张截图会在图片左下角显示（1/2）等数量标记，点开后可以左右切换
- 前置能力已解锁标为绿色，未解锁标为红色
- 优先排列能力齐全、现在就能收集的纸条
- 可以将未收集清单导出为 txt
- 支持当前存档槽与旧备份槽切换

## 使用

打开在线页面：

https://frenzy77s.github.io/Tongue-Tip-Tracker/

也可以直接把仓库里的 `index.html` 下载到本地双击打开。单文件版已经内含全部图片、样式和脚本。

导入存档：

1. 在文件资源管理器地址栏粘贴下面的路径，按回车：
   `%USERPROFILE%\AppData\LocalLow\Flyway Games\WaltzAndJam\Save\RELEASE`
2. 进入数字账号文件夹，再进入 `1` 文件夹。
3. 在页面中点击“选择文件夹”，选择 `1` 文件夹；也可以把整个 `1` 文件夹拖进方框。
4. 如果要把存档交给工具读取，先退出游戏，存档会更完整。

工具只读取 `.dat` 文件，不会修改游戏存档。

## 编译说明

本项目不需要安装依赖，也没有构建步骤。`index.html` 直接加载同目录下的 `guide-data.js`、`engine.js` 和 `app.js`。

## 译名

地图名、能力名、角色名等中文采用游戏内置官方中文；位置提示按公开攻略内容整理。

## 数据来源

- [Gamer Social Club《Special Informant Achievement Guide》](https://gamersocialclub.ca/2026/12/09/waltz-and-jam-special-informant-achievement-guide/)
- [Output Lag《Waltz and Jam 100% Guide》](https://outputlag.com/guides/waltz-and-jam-100-percent-guide-all-achievements-and-collectibles/)
- [Waltz and Jam Official Wiki](https://waltzandjam.player.gg/wiki)

地图照片和纸条照片来自公开攻略截图，仅用于帮助辨认游戏内位置。

## 作者

Bilibili：[作者主页](https://space.bilibili.com/3493256444775290)

本工具为非官方辅助工具，与游戏开发商、发行商无关。项目使用 MIT License。
