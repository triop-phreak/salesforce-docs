---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e429c84f97c2b758f1c9f4c74820d1547695040b58d599c419e55fa950565321
title: 更新 Tableau Server 上的数据提取
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff87f9d2d7942db2890cf6932423c8a4d4e538fabc27590335a912afe909a289
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 更新正在使用数据提取的服务器数据源

在更新已发布到 Tableau Server 或 Tableau Cloud 的数据提取的数据源时，您有以下选择：

- **选项 1：**可以将数据源或连接到数据源的工作簿添加到 Tableau Server 或 Tableau Cloud 中的刷新计划（仅限云端数据源）。
- **选项 2：**可以在 Tableau Desktop 中更新数据源，然后重新发布它。
- **选项 3：**可以通过 Tableau Desktop 在 Tableau Server 或 Tableau Cloud 上添加或刷新数据源，而不首先在 Tableau Desktop 中添加或刷新数据提取。

本主题其余部分介绍选项 3。

## 从 Tableau Desktop 中更新 TableauServer 或 Tableau Cloud 数据提取

当您在 Tableau Server 或 Tableau Cloud 上尝试更新数据提取的数据源之前，请先验证 Tableau Desktop 是否已连接到已发布的数据源。您可以通过“数据”窗格中数据源名称旁边的 Tableau Server 图标来验证 Tableau Desktop 是否连接到已发布的数据源：

![服务器上的示例超市数据源。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/DataSourceOnServer.png)

要更新已发布的数据源，请执行以下操作：

1. 在 Tableau Desktop 内的“数据”窗格中右键单击（在 Mac 上按住 Control 单击）数据源
2. 选择“Tableau 数据服务器”，然后选择以下选项之一：

- 编辑服务器和站点路径
    
    如果更改了数据源在 Tableau Server 或 Tableau Cloud 中的位置，请选择此选项以将 Tableau Desktop 指向新的正确位置。
- 从源刷新
    
    使用原始数据刷新数据提取（完全或增量）。
    
    此命令仅适用于包含与原始数据的连接的数据提取。如果您直接连接到了数据提取文件 (.hyper) 然后发布了它，则不包含与原始数据的连接，此选项因而将不可用。
- 从数据源附加
    
    从其他打开的（兼容）数据源更新数据提取。如果您直接连接到了数据提取文件 (.hyper) 然后发布了它，则不包含与原始数据的连接，此选项因而将不可用。

**注意：**如果您看到“Tableau 数据服务器”选项，但子菜单中的命令不可用，则服务器上存在数据源，但不是数据提取。

还可以使用命令行实用工具在 Tableau Server 上更新数据提取。有关详细信息，请参见[Tableau 数据提取命令行实用工具](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_TDE.htm)。