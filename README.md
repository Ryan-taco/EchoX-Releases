<p align="center"><img src="docs/echo.svg" width="86" alt="回响图标"></p>
<h1 align="center">回响（EchoX）</h1>
<p align="center">念念不忘，必有回响。</p>

**回响是一款面向 Windows 的桌面便签。** 按一下快捷键记下想法，写完把它收在屏幕边缘。需要提醒的事情，可以给每个子任务单独设置时间。

[访问官网](https://ryan-taco.github.io/EchoX-Releases/) · [下载 Windows x64 Preview 预览版](https://github.com/Ryan-taco/EchoX-Releases/releases/download/v0.9.2/EchoX-0.9.2-x64-setup.exe) · [使用教程](GUIDE.md) · [版本记录](CHANGELOG.md) · [问题反馈](https://github.com/Ryan-taco/EchoX-Releases/issues)

![回响主界面与分级待办](docs/preview.png)

## 第一次使用

1. 在 [v0.9.2 发布页](https://github.com/Ryan-taco/EchoX-Releases/releases/tag/v0.9.2) 下载以 setup.exe 结尾的安装程序。系统需要 WebView2。首次安装时可选择文件夹，或勾选「使用默认安装位置」。已提供更新签名，尚无 Windows 发行者签名，已在 Windows 11 测试主要操作，Windows 10 尚未实测。
2. 启动回响，按 **Ctrl + Alt + J** 新建第一张桌面便签。拖动左上角把手可贴边。点击调色盘选择模板，按 **F1** 在主界面查看教程。
3. 设置提醒后，关闭主界面时选择「最小化到托盘」。需要彻底退出时右键托盘图标。

## 0.9.2 Preview

重复启动会唤回主界面。便签贴边后移开鼠标即可收起，普通正文回车不带前缀。升级旧版前请先备份并退出重复实例。

新版界面｜飞燕图标和两栏主窗口，支持列表置顶、山景封面和独立纸张。
周期清单｜分级待办、刷新预览与撤销、日历复盘和日报导出。
专注花园｜选择待办专注，完成后获得水滴和点心。
手动同步｜通过可信文件夹传递便签，文件为明文，冲突保留副本。
应用内更新｜点击立即更新，自动下载、验签、备份并安装，重开后可查看变化。

1.0 前均为预览版。旧客户端可在更新设置中选择体验版通道，点击检查更新。

## 清单操作

在子待办中粘贴多行即可建立一组同级项。Enter 新建同级、Tab 归入上一条、行首 Backspace 或 Shift + Tab 提升一级。打开主窗口或桌面便签都可以直接编辑。按 Ctrl + Alt + Q 快速记录。

## 如何核对下载

在下载目录打开 PowerShell，运行下列命令，并将结果与发布页的 SHA-256 对照。校验值可以检查文件是否一致，不能替代发行者签名。

~~~powershell
Get-FileHash .\EchoX-0.9.2-x64-setup.exe -Algorithm SHA256
~~~

## 数据与支持

正文、任务和提醒保存在本机。手动更新前请备份并彻底退出，从 0.1.0 升级需手动安装一次。之后可以在设置中检查更新。参阅[数据与隐私说明](PRIVACY.md)。

这里公开提供官网、说明文档、安装包和问题反馈。应用源码未公开。GitHub 自动生成的 Source code 压缩包仅包含本仓库的公开资料。
