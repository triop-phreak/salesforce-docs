---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ae1da6af674fbbb2be6b2a0591bbe36195dba204f7c183347aa479386b2486d
title: 为影响分析使用世系
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/dm_lineage.md
canonical_url: https://help.tableau.com/current/online/zh-cn/dm_lineage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd5a89e4cf85facc3e030f9e9a1b9e0b0977ac9a9ec52168b859cd7edd7069fc
description: Use Tableau Catalog lineage to perform impact analysis and contact affected owners.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 为影响分析使用世系

了解数据来源是信任数据的关键，知道其他人使用它意味着您可以分析更改对环境中数据的影响。Tableau Catalog 中的世系功能可帮助您执行这些操作。

当您拥有 Data Management 许可证并启用 Tableau Catalog 时，就可以访问内容的世系信息。有关 Tableau Catalog 的详细信息，请参见 [Tableau Server](https://help.tableau.com/current/server/zh-cn/dm_catalog_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm) 帮助中的“关于 Tableau Catalog”。

## 世系导航

若要查看资产的世系，请首先导航到资产的页面。此步骤的选项包括：

- 搜索资产并将其选中。
- 从“浏览”导航到该资产。
- 如果它是不在项目中的外部资产（例如数据库或表），请通过“外部资产”导航到该资产。（此选项也适用于项目_中_的外部资产。）

然后选择“世系”选项卡。

如果您看到“世系”选项卡但没有包含 Data Management 的许可证，则单击“世系”选项卡会显示 Data Management 的升级。可以在您的帐户设置中禁用升级。

**注意**：如果流程包含参数值，则不会显示流程的世系数据。有关在流程中使用参数的详细信息，请参见 Tableau Prep 帮助中的[在流程中创建和使用参数](https://help.tableau.com/current/prep/zh-cn/prep_parameters.htm)。

![世系出现在内容页面的世系选项卡上](/tableau/current/zh-cn/online/zh-cn/Img/dm_lineage_content.png)

世系显示与世系锚点（即选择的资产）相关的依赖关系。世系锚可以是数据库、表、工作簿、已发布数据源、虚拟连接、虚拟连接表、Pulse 指标定义或流程。（在上图中，锚点是 "Orders (superstore)"（订单(超市)）数据源，在下图中，锚点是“Batters”表）。该锚点下方的所有资产都直接或间接依赖于锚点，并且称为输出或下游资产。锚点上方的资产是锚点直接或间接依赖的资产，并且称为输入或上游资产。

![“世系”窗格出现在表或数据库页面的右侧](/tableau/current/zh-cn/online/zh-cn/Img/dm_lineage_example.png)

从 Tableau Cloud 2024 年 6 月版开始，Pulse 指标定义将出现在世系中。（Tableau Pulse 在 Tableau Server 上不可用。）

从 Tableau Cloud 2023 年 6 月和 Tableau Server 2023.3 开始，数据源的世系页面包括搜索和筛选（位于字段列表的右上角），使您可以快速查找感兴趣或相关的字段。

当您选择数据源中的字段或表中的列时，将筛选世系，以仅显示依赖于该字段（或列）的下游资产或者字段（或列）的上游输入，如此“Batterse”表示例中所示，该示例显示针对“'列”（佣金(可变)）字段筛选的世系。

![筛选世系是为了显示包含所选字段或列的资产计数](/tableau/current/zh-cn/online/zh-cn/Img/dm_lineage_filter.png)

您可以在“世系”窗格中选择上游或下游资产以查看其详细信息。例如，当您选择“数据源”时，依赖于此表的数据源的列表将会出现在“世系”窗格的左侧。

从“世系”窗格中，您可以通过感兴趣的链接导航到与您的初始选择相关的任何资产（在本例中为表）。

### 嵌入式资产出现在外部资产中

如果在发布数据源或工作簿发布时选中了“包括外部文件”复选框，Tableau Catalog 会将外部资产视为“嵌入式”。当外部资产（数据库、表或文件）嵌入在已发布 Tableau 内容（工作簿、数据源和流程）中时，该外部资产由内容使用，但无法与其他用户共享。该嵌入式外部资产将显示在其 Tableau 内容上游的世系中，并列在外部资产中。

若要查看某个外部资产是否为嵌入式资产，请转到该外部资产的详细信息页面，看看“嵌入式资产”是否列在“类别”下。

![“嵌入式资产”出现在“类别”标签下](/tableau/current/zh-cn/online/zh-cn/Img/dm_embedded_asset.png)

有关嵌入数据的信息，请参见 Tableau Desktop 和 Web 制作帮助中的[单独或嵌入在工作簿中发布数据](https://help.tableau.com/current/pro/desktop/zh-cn/publish_datasources_about.htm#publishing-data-separately-or-embedded-in-workbooks)。

### 世系和自定义 SQL 连接

当您查看使用自定义 SQL 的连接的世系时，请谨记以下各项：

- 世系可能不完整。
- Catalog 不支持显示它仅通过自定义 SQL 知道的表的列信息。
- 字段详细信息卡可能不包含指向已连接列的链接，或者可能根本不显示任何连接列。
- 列详细信息卡可能不包含指向使用该列的字段的链接，或者可能根本不显示任何字段。

有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的 [Tableau Catalog 支持自定义 SQL](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm#tableau-catalog-support-for-custom-sql)。

### Catalog 不支持多维数据集

Tableau Catalog 不支持多维数据集数据源（也称为多维或 OLAP 数据源）。依赖于多维数据集数据的 Tableau 内容（例如数据源、视图或工作簿）不会在 Catalog 中显示任何多维数据集元数据或多维数据集世系。

## 世系计数和选项卡计数不匹配

您可能会注意到，Tableau Catalog 世系工具与 Tableau Server 或 Tableau Cloud 中的选项卡之间的资产计数之间存在不匹配情况。

各个计数（世系计数与选项卡计数）会采用不同方式对资产进行计数，这一事实解释了计数不匹配的情况。例如，在任何给定时间点，Catalog 只能对已编制索引的资产进行计数，而 Tableau Server 或 Tableau Cloud 则会对发布的任何资产进行计数。造成计数差异的其他原因还包括：

- 您是否有该资产的“查看”权限。
- 资产是否已隐藏。
- 任何字段是否在工作簿中使用。
- 是否直接或间接连接到某一资产。
- 资产位于个人空间中。

### 工作簿计数不匹配示例

举例而说，工作簿的选项卡计数与世系计数是通过以下方式确定的。

![连接的工作簿标签计数为 239，世系中的工作簿计数为 230](/tableau/current/zh-cn/online/zh-cn/Img/dm_count_mismatch.png)

“连接的工作簿”选项卡对符合以下条件的工作簿进行计数：

- 连接到数据源（无论是否实际在工作簿中使用了任何字段）。
- 用户具有查看权限（无论是工作表、仪表板还是故事）。

Tableau Catalog 世系对符合以下所有条件的工作簿进行计数：

- 已由 Tableau Catalog 编制索引。
- 连接到数据源并至少使用数据源中的一个字段。
- 包含至少使用数据源中的一个字段中的工作表，其中包括内含工作表的仪表板或故事。

当元数据由于权限受限而被阻止时，或者资产位于个人空间中时，Catalog 仍然会对工作簿进行计数。但是，您会看到“需要权限”，而不是看到某些敏感元数据。有关详细信息，请参见[访问世系信息](https://help.tableau.com/current/online/zh-cn/dm_perms_assets.htm#lineage)。

## 使用电子邮件联系所有者

世系的尽头是所有者。所有者列表包括被指定为从世系锚点下游的任何内容的所有者或联系人的任何人。

您可以向所有者发送电子邮件，告知他们有关数据的更改。（若要向所有者发送电子邮件，您必须对世系锚点内容具有“覆盖”（保存）能力。

1. 选择“所有者”以查看此世系中受数据影响的人员列表。
2. 选择要向其发送消息的所有者。
3. 单击“发送电子邮件”打开电子邮件消息框。
4. 在文本框中输入主题和您的消息，并单击“发送”。