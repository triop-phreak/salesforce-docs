---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 346203d85078710d7c5c79926620e4ecb85ad88bba228c45ee61d9020a912ebc
title: “数据源”页面
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c16cea4ce37dad508f88f9e52770a030b584c3184b273337e245df4177ebac64
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# “数据源”页面

在 Tableau 中进行分析时，您可以灵活地修改数据源。这可以在数据源页面上完成，在您建立与数据的初始连接后，Tableau 会将您引导至该页面。此外，您可以通过从工作簿中的任何位置选择**“数据源”**选项卡来访问数据源页面。

数据源页面通常包括以下四个主要区域：左窗格、画布、数据网格以及元数据或语义网格。

![标识四个主要区域的数据源页面：左窗格、画布、数据网格和元数据网格。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/environ_workspace_datasource_page.png)

**A.** [左侧窗格](#Left)：显示连接的数据源以及有关数据的其他详细信息。

**B.** [画布](#Canvas)：逻辑层 — 画布打开时显示逻辑层，您可以在其中创建逻辑表之间的关系。

**C.** [画布](#Canvas)：物理层 — 双击逻辑层中的表以转到物理层，您在其中添加表之间的联接和并集。

**D.** [“数据”网格](#Data)：显示 Tableau 数据源中所包含的前 1,000 行数据。

**E.** [元数据网格](#Metadata)：以行的形式显示数据源中的字段。

[返回顶部](#top)

* * *

## 左侧窗格

数据源页面的左窗格显示有关您的数据的详细信息。Tableau Desktop 所连接到的数据。您也可以使用左侧窗格添加与数据源的更多连接来创建跨数据库联接。

- 对于基于文件的数据，左窗格显示文件名和文件中的工作表。
- 对于关系数据，左窗格显示服务器、数据库或架构以及数据库中的表。
- 对于多维数据集（多维）数据，左窗格不出现。

## 画布

在 Tableau 中连接到关系数据源和基于文件的数据源时，您可以将表拖到画布区域上以开始设置数据源。画布分为两个概念层：逻辑层和物理层。默认情况下显示逻辑层，展示逻辑表之间的关系。若要切换到物理层，请双击逻辑表，在物理层中的表之间开始创建联接和并集。

逻辑表可以具有出现在其工具提示中的描述。这些工具提示仅显示在“数据源”选项卡中。

若要添加描述，请在画布中选择一个表，然后单击底部窗格中描述旁边的编辑图标（铅笔图标）。

![表的工具提示，其中包含字段描述和底部窗格的描述部分周围的突出显示](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/environ_workspace_datasource_tabledescriptions.png)

对于 Web 制作，描述中的任何链接都是实时链接，可以单击直接打开。

**多维数据集**

使用多维数据集数据源时，数据源页面的顶部将显示您可以使用的可用目录、查询和多维数据集。这使得您可以在 Tableau 内连接到并分析来自多维数据集源的数据。

### 刷新数据源

您可以在数据更改时更新数据，具体取决于您连接到的数据类型。例如，如果连接到数据提取，您可以使用窗格左侧“连接”区域旁边的**“刷新”**按钮来刷新数据提取。

有关刷新选项的详细信息，请参见[刷新数据源](https://help.tableau.com/current/pro/desktop/zh-cn/refreshing_data.htm)。

有关刷新数据提取的详细信息，请参见[刷新数据提取](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_refresh.htm)。

## “数据”网格

若要分析 Tableau 数据源中的字段和前几行数据，请使用数据网格。数据网格允许对 Tableau 数据源进行语义修改，例如对字段进行排序或隐藏、重命名字段、创建计算，以及添加别名。当您在逻辑层中工作时，您可以查看特定于所选表的数据。

物理层显示由联接和并集产生的合并数据。对于数据提取模式下的 Web 数据连接器、基于文件的数据源和基于关系的数据源，可以通过网格访问数据提取数据，包括纯数据提取计算。

- 在逻辑层中，您将看到所选表的数据。
- 在物理层中，您将看到基于联接和并集的合并数据。

选择字段

若要在网格中选择多个字段，请选择一个列，然后拖动鼠标以选择更多列。

若要选择所有字段，请单击网格左上角如此示例中所示的区域。

![显示了在网格左上角单击哪里可以选择所有字段的图表。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/environ_workspace_datasource_preview_click.png)

**注意：**多维数据集（多维）数据不出现网格。

## 元数据网格

元数据网格将数据源中的字段显示为行，允许您分析语义并执行任务，如重命名字段或隐藏多个字段。连接到多维数据集数据或某些纯数据提取数据时，默认显示元数据网格。