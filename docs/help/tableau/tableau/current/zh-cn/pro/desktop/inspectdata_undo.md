---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42591b3eff6a364da0c9296d287101e3da660d95047b739897f844cc6f3ce7ab
title: 撤消和重做
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/inspectdata_undo.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/inspectdata_undo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 712304c5bf94548fe30e2e30f51564c8720a5aa4933658f643e7d2857d323b32
description: Use undo and redo to step through actions in Tableau Desktop and the web.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 撤消和重做

您可以对 Tableau Desktop 中的几乎所有操作，以及 Tableau Cloud 和 Tableau Server 的内容查看和制作模式执行无限制的撤消和重做。例如，您可以快速返回到刚刚查看的工作表，也可以循环查看对正在编辑的数据源的更改。

Tableau 会在所有工作表中保存撤消和重做历史记录，直至您退出为止；历史记录不会在会话之间保存。

## 键盘快捷方式

若要快速撤消或重做更改，请使用以下键盘快捷方式：

- 在 Windows 上，按 Ctrl+Z 撤消，按 Ctrl+Y 重做。
- 在 macOS 上，按 Command+Z 撤消，按 Command+Shift+Z 重做。

## “撤消”和“重做”按钮

在 Tableau Desktop、Tableau Cloud 和 Tableau Server 的左上角，您可以单击“撤消”和“重做”按钮。

以下是这些按钮在 Tableau Desktop 中的显示方式：

![“撤消”和“重做”按钮在“编辑”工具栏中突出显示。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/undo_desktop.png)

以下是它们在 Tableau Cloud 和 Tableau Server 中的显示方式：

![水平条形图。“撤消”和“重做”按钮突出显示。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/undo_browser.png)

如果您的浏览器窗口较窄，则这些按钮如下所示：

![水平条形图。用箭头表示的“撤消”和“重做”按钮突出显示。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/undo_browser_collapsed.png)

## 我看不到这些按钮的工具栏

嗯，您有几个选择。使用上面的 [键盘快捷方式](#Keyboard)，或者执行以下操作：

- 对于 Tableau Desktop，选择“窗口”\>“显示工具栏”。
- 对于 Tableau Cloud 或 Tableau Server 中的嵌入式视图，请内容所有者使用“toolbar”[URL 参数](https://help.tableau.com/current/pro/desktop/zh-cn/embed_list.htm)取消隐藏工具栏。

现在开始在 Tableau 中进行一些疯狂的更改，这样您就可以随心所欲地撤销和重做它们了！