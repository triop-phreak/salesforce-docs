---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67d634302fb897cc6c53bb4f6bd3f0d54150dbf9674b86f912471d26d65c3368
title: 使用工作区扩展程序
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42851337c56f4acf7a5f686874aafaddd4a50f6437f053bb745e037b7c5dfdca
description: 工作区扩展程序在工作区级别而非单个工作簿内运行，允许您通过添加侧边窗格应用程序来自定义 Tableau Studio。
---
[跳转到主要内容](#main-content)

# 使用工作区扩展程序

工作区扩展程序在工作区级别而非单个工作簿内运行，允许您通过添加侧边窗格应用程序来自定义 Tableau Studio。

与适用于单个仪表板或工作表的仪表板扩展程序和可视化项扩展程序不同，工作区扩展程序允许您将外部工具连接到工作流并添加自定义制作功能。

## 添加工作区扩展程序

工作区扩展程序可以作为其他 Tableau 用户以 Tableau 打包文件形式共享的扩展程序或 DataApp 资源集合导入，也可以单独添加到您的“我的 Tableau 存储库”中的 Extensions 文件夹中。

### 独立的工作区扩展程序

1. 将扩展程序的 .trex 文件下载到您的“我的 Tableau 存储库”的 Extensions 文件夹中。
2. 在 Tableau Studio 中，选择“扩展程序”，然后选择“添加工作区扩展程序”。
3. 导航到您的 Tableau 存储库文件夹，选择扩展程序，然后按“打开”。

扩展程序将加载到您的工作区中，工具栏上会显示一个图标。

### 作为程序包一部分的工作区扩展程序

包允许您将 Web 内容与 DataApp 和扩展程序（例如工作区、可视化项和仪表板扩展程序）直接捆绑在 .tpkg 文件内，以简化共享。

1. 将包文件下载到您的 Tableau 存储库文件夹中。
2. 在 Tableau Studio 中，选择“文件”，然后选择“导入包”。
3. 导航到您的 Tableau 存储库文件夹，选择该包，然后按“打开”。

包会加载到您的工作区中，工具栏上会出现一个图标。

## 管理工作区扩展程序

您可以随时删除或禁用工作区扩展程序。

1. 在 Tableau Studio 中，选择“扩展程序”，然后选择“管理工作区扩展程序”。
2. 在打开的对话框中，找到工作区扩展程序。
3. 若要禁用扩展程序，请将“已启用”按钮切换到关闭状态，然后按“确定”。
4. 若要删除扩展程序，请选择扩展程序右侧的垃圾桶图标。
5. 在出现的确认对话框中，按“是”以确认删除。

**注意**：从您的工作区中移除扩展不会删除存储在您的 Tableau 存储库中的 .trex 或 .tpgk 文件。为了保持工作区井井有条，我们建议定期查看和清理此文件夹中的文件。