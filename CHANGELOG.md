# 版本记录

## 官网更新

采用飞燕图标与回响 EchoX 字标，增加可拖动的桌面体验与新版设计预览。公开下载仍为 v0.5.1，本次没有发布安装包或更改更新通道。

## [v0.5.1 · 分级待办与粘贴修正](https://github.com/Ryan-taco/EchoX-Releases/releases/tag/v0.5.1)

- 按 Enter 新建同级，空待办也保留层级。Tab 归入上一条任务，没有上一条时保持顶层。Shift + Enter 新建子待办。
- Shift + Tab 随时提升一级。光标在行首时也可以按 Backspace 提升，顶层继续按可清除编号、项目符号或复选框。正文中仍正常删字。
- 多行粘贴按非空行建立同级项，清理行首制表符与多余空白，保留词间空格和可点击网址。按 Ctrl + Z 可一次撤销整次粘贴。
- 操作按钮新增悬停提示。支持主窗口与桌面同步编辑、十二套模板、快速记录、组合搜索和本机完整备份。

Windows x64，需要 WebView2。建议先备份。手动安装前从托盘彻底退出旧版。已提供应用更新签名，尚无 Windows 发行者签名。Windows 10 尚未实机验证。

## [v0.2.1 · 安装目录修正](https://github.com/Ryan-taco/EchoX-Releases/releases/tag/v0.2.1)

修正默认和自选文件夹尚不存在时的路径校验。首次安装请选择本版，跳过 0.2.0。

SHA-256  `20bbc2d60e9fd2853b4f971af5cfaeda88844cd4cc63db0c6a2aad68285a921d`

## [v0.2.0 · Windows 体验版](https://github.com/Ryan-taco/EchoX-Releases/releases/tag/v0.2.0)

全新安装时，路径栏默认为空。可以浏览文件夹、输入完整路径，或勾选「使用默认安装位置（不知道如何选择目录时选此项）」。取消勾选后恢复原路径。升级会沿用识别到的现有安装目录。

在设置的「关于与更新」中手动检查，或每 24 小时自动检查。可切换稳定版和体验版，选择自动下载、稍后提醒或跳过版本。安装仍需确认。更新前会验证签名，并备份数据库和桌面偏好。

0.1.0 用户请先备份，从托盘彻底退出后手动运行本版安装程序。首次在线升级从 0.2.0 之后的版本开始。Windows x64，需要 WebView2。更新签名用于回响内部校验，安装程序尚无 Windows 发行者签名。

SHA-256  `07859813daaa611fae5e692d3f9a0e1de28d99b443859c9745cd22e5241de88f`

## [v0.1.0 · Windows 体验版](https://github.com/Ryan-taco/EchoX-Releases/releases/tag/v0.1.0)

回响（EchoX）首个 Windows x64 体验版。下载 **EchoX-0.1.0-x64-setup.exe**，无需下载 GitHub 自动生成的 Source code 压缩包。

## 这一版可以做什么

- 用 Ctrl + Alt + J 新建独立便签，在桌面直接输入文字、粘贴图片、设置提醒。
- 把便签拖到屏幕四边，收成标签、细线、图标或标题。中文输入和便签内编辑期间保持展开。
- 在八套模板之间切换，逐张调整配色、字体和窗口行为。通过托盘打开主界面、整理桌面或解除鼠标穿透。

## 安装前请读

面向 Windows 10 / 11 x64，依赖 WebView2。已在 Windows 11 验证主要交互，Windows 10 与全新系统的安装、卸载流程尚未实机验收。体验版未签名，请勿绕过系统安全策略。暂不支持自动更新或多设备同步。

旧版用户请先备份数据库，从托盘彻底退出原程序。数据库备份不含外观、布局等本机偏好。部分全局快捷键可能被其他应用占用，可在设置中更改。Win+D 后不保证置底窗口继续显示。

**SHA-256** `a45ba7fd071340e232d337ccf10c2b2894f3b845c1c8ed0d0a9c49e3c9e0f2b3`

[使用指南](https://github.com/Ryan-taco/EchoX-Releases/blob/main/GUIDE.md) · [反馈问题](https://github.com/Ryan-taco/EchoX-Releases/issues)
