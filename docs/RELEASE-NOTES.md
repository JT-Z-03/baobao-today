# 更新记录

## 1.2.3 / code 11 · 源码更新

- 奶量输入框用较小字号显示“填写本次奶量”，输入后的毫升数仍用大字显示。
- 首页和睡眠详情点一次“醒了”即可记录醒来时间。补记时可自行选择时间；已有未完成编辑时，可继续处理草稿。
- 恢复完整备份时，分批写入记录，缩短大库覆盖恢复的等待时间。

<!-- published-release:start -->

## 2026-11-19 · 1.2.2 / code 10

[下载 Android 安装包](https://github.com/JT-Z-03/baobao-today/releases/download/v1.2.2/baobao-today-1.2.2-code10.apk) · [SHA256SUMS.txt](https://github.com/JT-Z-03/baobao-today/releases/download/v1.2.2/SHA256SUMS.txt) · [发布页](https://github.com/JT-Z-03/baobao-today/releases/tag/v1.2.2)

- 完整备份支持更大的记录库，恢复前准备备份时，点返回能更快收到处理提示。
- 改进恢复完成、撤销和照片清理失败时的提示，支持重试后续处理。
- 已安装 1.2.1 的用户可直接覆盖安装，保留本机记录与照片。新版备份中若 `records.json` 超过 5 MiB，请用 1.2.2 或更新版本恢复。

<!-- published-release:end -->

## 2026-10-10 · 1.2.1 / code 9

[下载 Android 安装包](https://github.com/JT-Z-03/baobao-today/releases/download/v1.2.1/baobao-today-1.2.1-code9.apk) · [SHA256SUMS.txt](https://github.com/JT-Z-03/baobao-today/releases/download/v1.2.1/SHA256SUMS.txt) · [发布页](https://github.com/JT-Z-03/baobao-today/releases/tag/v1.2.1)

修复了一些已知bug

## 2026-09-20 · 1.2.0 · 更顺手的日常照护记录

- 喝奶记录的奶量默认留空，可点上次用量快捷填写；奶粉与瓶喂母乳分别处理，减少误存默认值。
- 记录时间可选现在、10 分钟前或 30 分钟前，补记跨天时会明确日期。
- 五类记录支持本机草稿，保存后可直接查看或修改刚保存的内容。
- 首页直接展示排泄次数、上次喝奶信息与亲喂摘要；亲喂分钟数不计入奶量。
- 亲喂支持左右计时、暂停、继续与退出后恢复，结束后核对分钟数再保存。
- 完整备份可选择目录保存到手机，写入后读回校验，并保留可再次核对的保存状态。
- 更新 Expo SDK 57 兼容补丁；设置页显示实际安装版本 **1.2.0 (8)**，构建时检查版本一致性。

### 下载与升级

[下载 Android APK](https://github.com/JT-Z-03/baobao-today/releases/download/v1.2.0/baobao-today-1.2.0-code8.apk)。支持 Android 7.0 及以上，通用包包含 ARM 和 x86 架构。已安装旧版可直接覆盖升级，请不要先卸载；应用不会因 GitHub 发布而自动更新。

草稿、草稿照片和未保存的计时只在本机保留，不进入 CSV 或完整备份。恢复会替换正式资料并清理本机未完成草稿。需要保留的记录请先保存，再创建并保存 ZIP 备份。

### 验证范围

105 组、621 项自动测试、类型、lint、schema、两套素材检查、Expo Doctor 21/21、公开配置和 Android export 通过。六项功能经过 API 36 模拟器代表流程验证，使用者确认 code 7 功能测试无问题；正式 code 8 完成同签名覆盖安装及设置页版本核对。这里不把 code 7 的反馈当作 code 8 的完整真机回归。iOS、Web 尚未完成产品验收。

业务 SQLite schema 9、备份写格式 2 / 读取 1、2、CSV 33 列保持兼容；未增加账号、服务器或云同步。

附件仅含 APK 和 SHA256SUMS.txt；源码压缩包不能直接安装。


## 2026-09-12 · 1.1.1 / code 6

[下载 Android 安装包](https://github.com/JT-Z-03/baobao-today/releases/download/v1.1.1/baobao-today-1.1.1-code6.apk) · [发布页与 SHA-256 校验文件](https://github.com/JT-Z-03/baobao-today/releases/tag/v1.1.1)

- 小便记录页移除“更多信息”折叠入口，打开即可填写尿量、颜色和备注，与大便记录页一致。
- 三项仍为选填，只记时间也能保存；已有记录可正常编辑，已选项目可再次点击取消。
- 沿用原包名和正式签名，支持覆盖升级；已有用户无需卸载。

修复已通过使用者在 Android 14 手机上的测试。正式发布包更新版本号和版本代码，功能源码沿用测试通过的版本。验证范围见 [测试说明](TESTING.md)。本次不调整依赖、SQLite schema9、备份格式或CSV33列。

## 2026-09-12 · 1.1.0 / code 5

[下载 Android 安装包](https://github.com/JT-Z-03/baobao-today/releases/download/v1.1.0/baobao-today-1.1.0-code5.apk) · [发布页与 SHA-256 校验文件](https://github.com/JT-Z-03/baobao-today/releases/tag/v1.1.0)

- 首次提供可直接安装的正式签名 APK，支持 Android 7.0及以上，包含 ARM 与 x86 架构。
- 淡桃粉界面覆盖首页、喝奶、记录、设置、大便、小便和睡眠；保留幸福手写文案、宝宝插画及统一的直立图标，支持浅色、深色和跟随系统。
- 首页使用“奶量”，合计奶粉和瓶喂母乳的毫升数；支持奶粉、亲喂母乳、瓶喂母乳和混合四种喂养方式。
- 对齐 Expo SDK 57 补丁与 React Native 0.86.3，修复此前源码预览的 Hermes 已知内存回归和依赖不匹配。
- 沿用原包名和签名，已完成 Android 14 真机 code 4→5 覆盖安装。已有用户直接安装更新，不要先卸载；资料和记录仍保存在当前手机。

97组573项自动测试、schema9、类型、lint、素材检查及 Expo Doctor 21/21通过。真机检查覆盖安装、宝宝资料与设置保留、页面导航、喝奶表单、键盘弹出和冷启动；此次没有新增测试记录或执行恢复，不代表全部设备及完整产品回归。详见 [测试说明](TESTING.md)。

SQLite schema9、备份格式和CSV33列保持不变；没有账号、云同步或产品服务器。iOS/Web 尚未完成产品验收。

下面保留历史源码预览记录，其版本和依赖提醒仅反映当时状态。

## 2026-09-09 · 淡桃粉 UI 源码预览版

首页、喝奶、历史、设置、大便、小便和睡眠七页采用新的淡桃粉界面，并统一其他事项、宝宝资料、导出、备份恢复及异常状态的控件。首页保留幸福手写文案和宝宝插画，摘要、时间线及快捷记录共用竖直奶瓶与方底图标；浅色、深色和跟随系统均可用。

- 首页“奶量”合计奶粉与瓶喂母乳的毫升数，亲喂时长不换算为毫升。进行中睡眠单独显示，“醒了”仍需确认。
- 表单统一日期时间、滚动、键盘避让与底部安全区；小屏和大字下关键内容重排，保存入口可滚动访问。
- 修复 Android 页面返回与切后台时普通文字选择引发的原生崩溃；普通展示文字不再长按复制，输入框仍支持手动编辑和选择。
- 修复 Android 奶量框自动全选覆盖第一位数字的问题，避免输入120变成20；保留手动修改和加减操作。
- 12张透明运行素材、独立素材检查与七页浅深色虚构示例截图一并提供。来源见 [UI 素材说明](UI-ASSETS.md)，效果见 [截图索引](screenshots/soft-rose/README.md)。

业务合同保持为 SQLite `user_version=9`、完整备份2写/1与2读、CSV33列及四种喂养方式。此UI更新没有新增迁移，不改变照片管理、睡眠归属或本地提醒规则。

实现经过API 36模拟器走查。公开文件在干净目录重新执行 `npm ci` 后，97组573项测试、schema9、类型、lint、两套素材检查、Expo公开配置和Android export全部通过；65个打包素材包含全部12张UI PNG。

本次发布是源码快照，应用配置保持 Android `1.0.1` / `versionCode=4`；不提供APK/AAB，也不表示完成新的签名构建、真机覆盖升级或商店发布。iOS、Web、完整TalkBack和中文IME流程尚未完成产品验收。


### 已知基础依赖问题

最新Expo Doctor为19/21：当前Expo 57.0.4 / React Native 0.86.0的Hermes存在官方已确认的内存回归，另有29个包与当前建议版本不匹配。这些依赖本次没有变更。发布标记为源码预览版；正式构建前需升级依赖、重建并完成设备回归。详见 [测试说明](TESTING.md) 和 [Expo官方已知回归](https://expo.dev/changelog/sdk-57#known-regressions)。
