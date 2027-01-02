---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6777387c6eb91c49eb6f06254ca8451ecda6786c3d9ee3256662557aca50dfbf
title: 在“数据”窗格中使用数据字段
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/datafields_understanddatawindow.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/datafields_understanddatawindow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31e3115a0780aff5e9171e4464c7d8946e8a55937d7b0c7761642223c666ec09
description: Work with the Data pane, including auto-created fields like Measure Names and generated Latitude.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在“数据”窗格中使用数据字段

Tableau 在工作区左侧的“数据”窗格中显示工作簿的数据源连接和数据字段。

**注意**：有关如何开始创建可视化项的详细信息，请参见[入门指南](https://help.tableau.com/current/pro/desktop/zh-cn/gettingstarted_overview.htm)。有关可对“数据”窗格中的字段进行自定义的多种方式的详细信息，请参见[在“数据”窗格中组织和自定义字段](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_dwfeatures.htm)以及[编辑字段的默认设置](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_fieldproperties.htm)。

## “数据”窗格的区域

连接到数据并构建数据源后，连接和字段会出现在“数据”窗格中工作簿的左侧。有关连接到数据的详细信息，请参见[连接到数据并准备数据](https://help.tableau.com/current/pro/desktop/zh-cn/data.htm)。

当前数据源会显示在“数据”窗格顶部。如果有多个连接，请单击连接将其选中，并开始处理该数据。

通过将字段从“数据”窗格添加到视图中来构建可视化项。有关详细信息，请参见[通过将字段拖到视图中来开始构建可视化项](https://help.tableau.com/current/pro/desktop/zh-cn/buildmanual_dragging.htm)。

字段可以按表（“按数据源表分组”）或文件夹（“按文件夹分组”）进行组织。维度出现在灰色线上方，度量则出现在每个表或文件夹的灰色线下方。在某些情况下，表或文件夹一开始可能仅包含维度，或者仅包含度量。

- 如果计算字段的所有输入字段都来自同一个表，则计算字段将随其原始字段一起列出。
- 集随表及其原始字段一起列出。
- 参数是工作簿的全局参数，出现在“参数”区域中。
- 不属于特定表的字段出现该表下方的常规区域中。其中包括：聚合计算、使用多个表中的字段的计算、度量名称和度量值。
- 在版本 2024.2 及更高版本中：当字段名称与视图中使用的任何字段无关时，它们会在“数据”窗格中以浅灰色文本显示。您仍然可以使用这些字段在可视化项中进行分析，但不相关字段在分析中的评估方式与相关字段不同。如果您[使用具有多事实关系的数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_mfr_multiple_base_tables.htm "帮助主题“关于多事实关系数据模型”的链接")，则可能会看到这种行为。

当前选定数据源中可用的字段在“数据”窗格中的数据源下面。您可以在工作表中的“数据”和“分析”窗格之间切换。有关“分析”窗格的详细信息，请参见[将高级分析应用于视图（“分析”窗格）](https://help.tableau.com/current/pro/desktop/zh-cn/environ_workspace_analytics_pane.htm)。

![显示工作簿的数据源连接和数据字段的“数据”窗格。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/environ_data_pane_allfields.png)

“数据”窗格中单表数据源中的字段

“数据”窗格包括：

- **维度字段** — 包含定量值（例如名称、日期或地理数据）的字段。您可以使用维度进行分类、分段以及揭示数据中的详细信息。维度影响视图中的详细级别。维度的例子包括日期、客户名称和客户细分市场。
- **度量字段** — 包含可度量的数字定量值的字段。您可以向度量应用计算以及对其进行聚合。将度量拖到视图中时，Tableau（默认情况下）会向该度量应用一个聚合。度量的示例包括：销售额、利润、员工数、温度、频率。
    
    有关维度和度量的概念的详细信息，请参见[维度和度量（蓝色和绿色）](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_typesandroles.htm)。
- **计算字段** — 如果基础数据未包括回答问题所需的所有字段，您可以在 Tableau 中使用计算创建新字段。这些字段称为计算字段，并保存为数据源的一部分。
    
    有关计算字段的详细信息，请参见[使用计算创建自定义字段](https://help.tableau.com/current/pro/desktop/zh-cn/calculations_calculatedfields.htm)。
- **集** — 您定义的数据的子集。集是基于现有维度和所指定的条件的自定义字段。有关详细信息，请参见[创建集](https://help.tableau.com/current/pro/desktop/zh-cn/sortgroup_sets_create.htm)。
    
    来自 MS Analysis Services 服务器或 Teradata OLAP 连接器的命名集也显示在 Tableau 的“数据”窗格的此区域中。您可与这些命名集进行交互，交互方式与您同 Tableau 中的其他自定义集交互的方式相同。
- **参数** — 一些值，可在公式中用作占位符，或替换计算字段和筛选器中的常量值。有关详细信息，请参见[创建参数](https://help.tableau.com/current/pro/desktop/zh-cn/parameters_create.htm)。

**注意：** 对于多维数据集数据源，会在创建数据库时将字段显式定义为维度或度量。对于关系数据源，Tableau 将自动组织字段。默认情况下，包含文本、日期或布尔值的字段为维度，而包含数字值的字段为度量。

默认情况下，在数据源中定义的字段名称出现在“数据”窗格中。您可以重命名字段和成员名称、创建分层结构，以及将字段组织为组和文件夹。有关详细信息，请参见[编辑字段的默认设置](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_fieldproperties.htm)、[在“数据”窗格中组织和自定义字段](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_dwfeatures.htm)以及[创建分层结构](https://help.tableau.com/current/pro/desktop/zh-cn/qs_hierarchies.htm)。

## 列成为视图中的度量和维度字段

数据源包含字段。对于您连接到的关系数据源，字段由表或视图的列确定。每个字段都包含一个唯一的数据属性，如客户名称、销售总额、产品类型等。

对于多维数据集（多维）数据源，字段由多维数据集的维度和度量确定。在 Tableau 中，只支持 Windows 中的多维数据集数据源。

下面是 Excel 工作表中的字段的一个示例。

![抽样数据。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/sample_data1.png)

在工作表中构建可视化项时，这些列以字段的形式出现在“数据”窗格中。有关详细信息，请参见[“数据”窗格的区域](#Areas)。

每个字段都有一种数据类型（如果需要可以更改）和一个角色：离散维度、连续维度、离散度量或连续度量。有关详细信息，请参见[数据类型](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_typesandroles_datatypes.htm)以及[维度和度量（蓝色和绿色）](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_typesandroles.htm)。

每个字段还包括一些默认设置，例如默认聚合。有关详细信息，请参见[编辑字段的默认设置](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_fieldproperties.htm)和[Tableau 中的数据聚合](https://help.tableau.com/current/pro/desktop/zh-cn/calculations_aggregation.htm)。

## Tableau 自动创建的字段

“数据”窗格还可能包含许多不是来自原始数据的字段：度量名称和度量值、记录数、经度以及纬度。

### “度量名称”和“度量值”

- “度量值”字段包含数据中的所有度量，这些度量被收集到具有连续值的单个字段中。 从“度量值”卡中拖出个别度量字段，从视图中将其删除。
- “度量名称”字段包含数据中所有度量的名称，这些度量收集到具有离散值的单个字段中。

有关如何在可视化项中使用度量值与度量名称的详细信息，请参见[度量值与度量名称](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_understanddatawindow_meavalues.htm)。

### 表计数

从 Tableau 2020.2 开始，数据源中的每个表都有一个“计数”字段，其形式为 _NameofTable_（计数）。表计数字段是自动生成的计算字段。

表计数 = 每个表的记录数的和

若要查看表的计数，请将其“计数”字段拖到视图中。若要查看所有表的计数，请选择每个表的“计数”字段，然后在“智能显示”中单击“文本表”。  

不能在表的“计数”字段之上生成计算，并且它仅是聚合字段。

### 记录数（版本 2020.2 之前）

如果在早期版本的 Tableau 的可视化项中使用“记录数”字段，则可能会看到字段。

在 2020.2 之前的 Tableau 版本中，“记录数”字段是自动生成的计算字段，该字段设置为数字 1。该数字与数据源中的每一行关联。如果向视图中添加“记录数”字段，则会显示数据源中所有行的总数（记录数）。您可以使用“记录数”字段来获取各种维度值的快速计数。查看记录数可以帮助您确定数据联接是否按预期方式工作。

### 纬度和经度（生成）

如果 Tableau 将字段解释为地理字段，则会自动对您的数据进行地理编码，并包含“纬度(生成)”和“经度(生成)”字段。可以使用这些字段来覆盖活动地图中的数据。有关如何使用这些字段的详细信息以及在 Tableau 中构建地图的最佳做法，请参见[Tableau 中的地图和地理数据分析](https://help.tableau.com/current/pro/desktop/zh-cn/maps.htm)、 [分配地理角色](https://help.tableau.com/current/pro/desktop/zh-cn/maps_geographicroles.htm)以及 [Tableau 支持用于构建地图视图的位置数据](https://help.tableau.com/current/pro/desktop/zh-cn/maps_data.htm)。

## 在“数据”窗格中执行常见任务

**若要选择数据源连接进行分析**，请在“数据”窗格中单击数据源连接名称。有关详细信息，请参见[在“数据”窗格的数据源中导航](https://help.tableau.com/current/pro/desktop/zh-cn/multipleconnections_navigateconnections.htm).

![显示已连接数据源的“数据”窗格。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/environment_datapane_selectds.png)

若要查看数据源的上下文菜单，请在顶部菜单中单击“数据”，然后在列表中选择数据源。有关详细信息，请参见[编辑数据源](https://help.tableau.com/current/pro/desktop/zh-cn/howto_connect.htm)。

若要在“数据”窗格中搜索字段，请单击放大镜图标，然后在文本框中键入内容。有关更多详细信息，请参见[查找字段](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_dwfeatures.htm#Find)。

若要查看基础数据，请单击“数据”窗格顶部的“查看数据”图标。

![“查看数据”图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/View_Data_Icon.png)

有关详细信息，请参见[查看基础数据](https://help.tableau.com/current/pro/desktop/zh-cn/inspectdata_viewdata.htm)。

![显示视图中的基础数据的“查看数据”窗口。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/environ_workspace_datawindow2.png)

在 Tableau 将字段错误分类为维度或度量的情况下，您可以对其进行转换并更改其角色。

**若要将度量转换为维度**，请将灰色线上方的度量拖到**“数据”**窗格中存在其他维度的位置。有关更多详细信息，请参见[将度量转换为维度](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_typesandroles_convertdimtomeas.htm)。

## 更改数据字段以适合您的需求

将字段拖到视图中时，它将具有某些默认设置和特征。您可以自定义已经在视图中的字段（仅针对字段的该实例）。或者，您可以在“数据”窗格中更改其设置，使字段一直使用这些设置。

您可以控制字段在视图中的定义，具体情况取决于您想如何使用该字段数据。

注意：若要在将字段拖到视图中之前更改其默认设置，请右键单击该字段（在 Mac 上按住 Control 并单击）。随后您可以通过其上下文菜单编辑其设置和默认属性。

有关可对“数据”窗格中的字段进行自定义的多种方式的详细信息，请参见[在“数据”窗格中组织和自定义字段](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_dwfeatures.htm)以及[编辑字段的默认设置](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_fieldproperties.htm)。

## 关系数据与多维数据集数据

下面所示为关系数据源和多维数据集数据源的“数据”窗格。请注意，这两个数据源的窗格看起来基本相同，字段在其中都组织为维度与度量。但是，多维数据集数据源包含维度的分层结构。例如，请注意，多维数据集的“数据”窗格中的“Employee”（员工）维度包含分层成员，例如“Manager Name”（经理名称）和“Employee Dept”（员工部门）。

关系数据源没有内置的分层结构。不过，关系数据源通常具有带固有分层结构的相关维度。例如，数据源可能具有“Country”、“State”和“City”字段。可以将这些字段组合到一个名为“位置”的分层结构中。可以通过在“数据”窗格中拖放来组合关系分层结构。有关详细信息，请参见[创建分层结构](https://help.tableau.com/current/pro/desktop/zh-cn/qs_hierarchies.htm)。

**注意：** 在 Tableau 中，只支持 Windows 中的多维数据集（多维）数据源。

![两个并排的数据窗格。一个列出所有维度，另一个显示分组的维度。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/schema4.png)

包含关系数据（左图）与多维数据集数据（右图）的“数据”窗格

通过单击箭头，可以展开或折叠关系和多维数据集的“数据”窗格中的分层结构。通过单击“数据”窗格右上角的最小化按钮 ![了解数据窗口图标，由两个箭头表示，一个指向上方，另一个指向下方。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/datafields_understanddatawindow_relational1.png)，可以完全隐藏“数据”窗格。

有关多维数据集数据源的信息，请参见[多维数据集数据源](https://help.tableau.com/current/pro/desktop/zh-cn/cubes.htm)。