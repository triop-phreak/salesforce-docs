---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43f3143bad2399d6ccc12d1348b59c973ecb8c27493b2fbf11ff5c8f7ae26bab
title: 创建或打开工作簿
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e11f624dc285b9b783efa348d1b6f44be44dc19529bcc5d72573abb637f87768
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 创建或打开工作簿

工作簿包含一个或多个工作表，每个工作表都可以是工作表、仪表板或故事。您可以使用工作簿组织、保存、共享和发布您的结果。

- [创建或打开工作簿](#open-workbook-windows)
- [打开数据连接在 Mac 上不受支持的工作簿](#open-workbook-mac)

## 创建或打开工作簿

打开 Tableau 时，一个新的空白工作簿将自动打开。

**若要创建新工作簿**，请选择“文件”\>“新建”。

**若要打开现有工作簿**，请单击开始页面上的工作簿缩略图图像。

可同时打开多个工作簿。每个工作簿均显示在其自己的窗口中。

**注意：**当您在 Mac 上从 Tableau Desktop 中打开多个工作簿时，将创建应用程序的多个实例，每个实例的图标都显示在 Dock 中。这不同于典型的 Mac 应用程序行为，其中应用程序的一个实例处理所有打开的文档。

## 打开数据连接在 Mac 上不受支持的工作簿

在 Mac 上的 Tableau Desktop 中工作时，您可能需要打开 Windows 工作簿，其中包含 Mac 上的 Tableau Desktop 不支持的数据源。为此，请按以下步骤进行操作：

1. 在 Windows 上的 Tableau Desktop 中，将工作簿另存为数据提取。若要创建和保存数据提取，请在“数据”菜单中选择一个数据源，然后选择“提取数据”。

![Mac OS 上的数据提取数据路径。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/extract_data_macQSG.png)

3. 打开在 Mac 上的 Tableau Desktop 中保存的数据提取文件 (.hyper)。