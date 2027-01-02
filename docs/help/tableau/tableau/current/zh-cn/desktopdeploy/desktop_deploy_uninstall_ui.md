---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b53860d8b1dcb2e5b7a8632a71e2e23e99122de92514dfa9c651d2f19dc778ec
title: 使用用户界面卸载程序
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63d1ae18546f7e29ef6de77d897cc5640f8625a62fa3cca26eca3298bdda72a7
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 使用用户界面卸载程序

您可以在计算机上安装多个 Tableau Desktop 和 Tableau Prep Builder。如果您想移除旧版本或使用默认设置执行全新安装，您可以完全移除产品，包括首选项、保存的应用程序状态和示例文件。

**Windows**

1. 转到“控制面板”\>“程序”\>“程序和功能”。
2. 从程序列表中，右键单击 Tableau 产品并选择“卸载/更改”。
3. 从“修改设置”菜单中，选择“卸载”。
4. 导航到 C:/Program Files/Tableau。
5. 删除您卸载的 Tableau 产品版本的 Tableau <版本\> 文件夹。

**Mac**

1. 从 Applications 文件夹中，删除 Tableau 应用程序。
2. 从您的 Documents 文件夹中，删除“我的 Tableau 存储库”。请务必保留任何用户创建的文件。作为删除“我的 Tableau 存储库”的替代方法，您可以重命名该文件夹。例如：_我的 Tableau 存储库备份_。
3. 从 Library 文件夹中的 Preferences 中，删除名称以 com.tableau 开头的所有文件。
4. 从 Library 文件夹中的 Saved Application State 中，删除名称以 com.tableau 开头的所有文件夹。

有些文件夹在 Mac 上是隐藏的。

- 若要显示隐藏的文件夹，请按 Command+Shift+Dot。
- 若要导航到隐藏的文件夹，请执行以下操作：
    1. 在访达中，选择“Go”（前往）>“Go To Folder...”（前往文件夹...）(Command+Shift+G)。
    2. 在对话框中，键入文件夹名称，例如 ~/Library/Preferences。

> ~ 是当前用户主目录的快捷方式，位于 /Users/<_用户名_\>。如果受影响计算机上的多个用户使用 Tableau Desktop 或 Tableau Prep，请为每个用户重复步骤 2 到 4。