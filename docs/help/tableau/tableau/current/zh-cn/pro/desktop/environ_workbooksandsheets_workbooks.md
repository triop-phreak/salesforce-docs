---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e899aeac2d8eaeec0235f748bc1c2c74c93d249916c3cd93e831e9bd9e5bd4e1
title: 创建或打开工作簿
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a362c4ef772989c45563afc200fb815eac21efdd0eb2656aabddcc081a9de4fe
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 创建或打开工作簿

工作簿包含一个或多个工作表，每个工作表都可以是工作表、仪表板或故事。您可以使用工作簿组织、保存、共享和发布您的结果。

- [创建或打开工作簿](#open-workbook-windows)
- [打开数据连接在 Mac 上不受支持的工作簿](#open-workbook-mac)
- 在本地[从服务器打开发布的工作簿](#open-from-server)

## 创建或打开工作簿

打开 Tableau 时，一个新的空白工作簿将自动打开。

**若要创建新工作簿**，请选择“文件”\>“新建”。

**若要打开现有工作簿**，请单击开始页面上的工作簿缩略图图像。

可同时打开多个工作簿。每个工作簿均显示在其自己的窗口中。

**注意：**当您在 Mac 上从 Tableau Desktop 中打开多个工作簿时，将创建应用程序的多个实例，每个实例的图标都显示在 Dock 中。这不同于典型的 Mac 应用程序行为，其中应用程序的一个实例处理所有打开的文档。

## 打开数据连接在 Mac 上不受支持的工作簿

在 Mac 上的 Tableau Desktop 中工作时，您可能需要打开 Windows 工作簿，其中包含 Mac 上的 Tableau Desktop 不支持的数据源。为此，请按以下步骤进行操作：

1. 在 Windows 上的 Tableau Desktop 中，将工作簿另存为数据提取。若要创建和保存数据提取，请在“数据”菜单中选择一个数据源，然后选择“提取数据”。

![Mac OS 上的数据提取数据路径。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/extract_data_macQSG.png)

3. 打开在 Mac 上的 Tableau Desktop 中保存的数据提取文件 (.hyper)。

## 从服务器打开发布的工作簿

如果已为您授予已发布工作簿的“下载/保存副本”权限，则可以使用 Tableau Desktop 从服务器打开该工作簿。从服务器打开工作簿并进行更改时，可将其保存到计算机，或者在您拥有“编辑”权限的情况下，可将更改直接保存在服务器上。

**从服务器打开工作簿**

1. 选择“服务器”\>“打开工作簿”。
    
    ![一个下拉菜单中，包含退出、打开工作簿、发布工作簿、创建用户筛选器和访问 Tableau Public 的选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/open1.png)
2. 如果您尚未登录到 Tableau Server 或 Tableau Cloud，请在出现提示时登录。
    
    如果不确定如何登录到您使用的服务器，请参见[从 Tableau Desktop 登录 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/pro/desktop/zh-cn/sign_in_server.htm)。
3. 在“从 Tableau Server 中打开工作簿”对话框中，选择要打开的工作簿，然后单击“打开”。
    
    **提示：** 您可以使用“查找”下拉列表或“搜索”框来浏览或搜索所需的工作簿。或者搜索站点上的所有工作簿，或者按标记、发布者、项目或已发布的工作簿进行查找。