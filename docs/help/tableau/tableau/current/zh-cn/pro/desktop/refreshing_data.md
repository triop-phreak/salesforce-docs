---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ff8b6fb86e0a6b1b817bf070b33e56e5a75bda10d9a5f2c499970d63a21a907
title: 刷新数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebc508e7045393b52909fe0973d591ba0aadf54ab94bff85f80cbc24d51f1966
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 刷新数据源

如果连接的数据源已经修改，通过在“数据”菜单中选择该数据源，然后选择“刷新”，可以使 Tableau Desktop 立即对这些更改进行更新。

并非每个连接的行为方式都相同。有三种主要连接类型：“实时连接”、“数据提取”和“发布的数据源”。连接的类型由“数据”窗格中数据源旁边的图标指明。

### 实时连接

![数据源图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/Menu_Ds.png)

实时连接将查询发送到数据库，并根据结果更新视图。但是，所查询的特定字段是在最初创建连接时定义的。刷新数据源将更新任何新的或更改的字段。有关详细信息，请参见[连接到数据](https://help.tableau.com/current/pro/desktop/zh-cn/basicconnectoverview.htm)。

### 数据提取

![数据源图数据提取图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/Menu_Ds_Extract.png)

刷新数据提取将查询从中创建数据提取的数据源，并重建数据提取。此过程可能需要一段时间，具体取决于数据提取的大小。

有关详细信息，请参见[提取数据](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_data.htm)。

### 发布的数据源

![Tableau Cloud Sparkle。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/Online_Tableau_Sparkle.png)

连接到发布的数据源时，数据源可能为实时连接或数据提取。选择“数据源”选项卡将显示发布的数据源是实时连接还是数据提取。 如果数据源是数据提取，则所有数据提取刷新都由 Tableau Server 管理，并且只能由服务器刷新。

有关详细信息，请参见[发布的数据源的最佳做法](https://help.tableau.com/current/pro/desktop/zh-cn/publish_datasources_about.htm)。

## 对基础数据的更改

如果从数据源的基础数据中移除了 Tableau 工作表中使用的某个字段，然后刷新数据源，将显示一条警告消息，指示将从视图中移除该字段，由于缺少了该字段，工作表将无法正确显示。

如果基础数据发生更改（例如，如果添加新字段或行、更改数据值或字段名称或者删除数据），则在您下次连接数据源时，Tableau 将反映这些更改。但是，由于 Tableau Desktop 查询数据而不导入数据，因此可以在不断开连接的情况下即时更新 Tableau 以反映数据修改（前提是首先在基础数据中保存了所做的更改）。

**有关 Web 制作的注意事项（Tableau Cloud 和 Tableau Server）**：如果在 Tableau Cloud 或 Tableau Server 中直接连接到发布的**平面文件**（Excel 或文本文件），该数据即使在已修改的情况下也不会刷新。如果您的数据位于**本地服务器**中，并且已通过 Tableau Desktop 发布到 Web，它将呈现为数据提取并且将不会刷新。如果需要使通过 Tableau Desktop 发布的数据在 Web 上保持最新，您可以使用 Tableau Bridge。若要详细了解这些要求，请参见[使数据保持最新](https://help.tableau.com/current/online/zh-cn/to_keep_data_fresh.htm)和[使用 Bridge 使数据保持最新](https://help.tableau.com/current/pro/desktop/zh-cn/qs_refresh_local_data.htm)。