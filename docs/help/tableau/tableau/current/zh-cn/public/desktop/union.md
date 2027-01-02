---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85e468f19f52ba895fa71deb2838e54535c8235384a6a6099a3ba392fd3b8499
title: 合并数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/union.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/union.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 563a2ca74c27fb349259d8831b8dd9192510a67af74b0bdb7d3b63cccb848522
description: Union tables to append rows from one table to another in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 合并数据

您可以合并您的数据，通过将值（行）从一个表附加到另一个表来合并两个或更多表。若要合并 Tableau 数据源中的数据，表必须来自同一连接。

## 支持的连接器

如果您的数据源支持合并，在连接到数据之后，“新建并集”选项将显示在数据源页面的左侧窗格中。支持的连接器可能因 Tableau Desktop 和 Tableau Server 以及 Tableau Cloud 而异。

![突出显示了“新建并集”图标的“连接”窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_new_union.png)

为了获得最佳结果，您使用并集合并的表必须具有相同的结构。即，每个表必须具有相同的字段数，并且相关字段必须具有匹配的字段名称和数据类型。

例如，假设您在按月分开的三个表中存储了以下客户采购信息。表名称为“May2016”、"June2016”、和July2016”。

<table><tbody><tr><td><p><b>May2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">日</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">客户</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">采购</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">类型</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">贷记</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">6</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">贷记</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">Juan</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">1</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #ffdab9;">贷记</td></tr></tbody></table></td><td><p><b>June2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">日</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">客户</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">采购</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">类型</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">贷记</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">现金</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">Sam</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">2</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b0e0e6;">贷记</td></tr></tbody></table></td><td><p><b>July2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">日</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">客户</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">采购</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">类型</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">贷记</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">现金</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">21</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">Jim</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #dcdcdc;">现金</td></tr></tbody></table></td></tr></tbody></table>

这些表的并集会创建以下单个表，其中包含所有表中的所有行。

**并集**

| 日 | 客户 | 采购 | 类型 |
| --- | --- | --- | --- |
| 4 | Lane | 5 | 贷记 |
| 10 | Chris | 6 | 贷记 |
| 28 | Juan | 1 | 贷记 |
| 1 | Lisa | 3 | 贷记 |
| 28 | Isaac | 4 | 现金 |
| 28 | Sam | 2 | 贷记 |
| 2 | Mario | 2 | 贷记 |
| 15 | Wei | 1 | 现金 |
| 21 | Jim | 7 | 现金 |

## 手动合并表

使用此方法来手动合并不同的表。此方法允许您将单独的表从“数据源”页面的左侧窗格拖放到“并集”对话框中。

### 手动合并表

1. 在数据源页面上，双击“新建并集”以设置并集。
    
    ![在工作表列表下，突出显示了“新建并集”图标（带有齿轮的表格）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_union_new.png)
2. 从左侧窗格中将表拖到“并集”对话框中。
    
    ![将表拖到“并集”对话框中的“连接”窗格上的光标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_union_firsttable.png)
3. 从左侧窗格中选择另一个表并将其拖到第一个表的正下方。
    
    ![光标将第二个表拖到“并集”对话框中的“连接”窗格上。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_union_multipletables.png)
    
    **提示：**若要同时向并集中添加多个表，请按 **Shift** 或 **Ctrl**（在 Mac 上按 **Shift** 或 **Command**），在左侧窗格中选择想要合并的表，然后将其拖到第一个表的正下方。
4. 单击“应用”或“确定”以合并。

## 使用通配符搜索来合并表 (Tableau Desktop)

使用此方法设置搜索条件以在并集中自动包括表。使用星号 (\*) 通配符来匹配 Excel 工作簿和工作表名称、Google 表格工作簿和工作表名称、文本文件名、JSON 文件名、.pdf 文件名以及数据库表名称中的一系列字符或字符模式。

处理 Excel、文本文件数据、JSON 文件、.pdf 文件数据时，您也可以使用此方法来合并文件夹中的文件以及工作簿中的工作表。搜索范围限定于所选的连接。连接和连接中可用的表显示在“数据源”页面的左侧窗格上。

### 使用通配符搜索来合并表

1. 在数据源页面上，双击“新建并集”以设置并集。
    
    ![在工作表列表下，突出显示了“新建并集”图标（带有齿轮的表格）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_union_new.png)
2. 在“并集”对话框中单击“通配符(自动)”。
    
    ![突出显示“通配符（自动）”的“并集”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_pattern_new.png)
3. 输入搜索条件，您想让 Tableau 使用此条件查找要包括在并集中的表。
    
    ![“并集”对话框配置为包含 2016 年通配符匹配的工作表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_pattern_pattern.png)
    
    例如，您可以在“包括”文本框中输入 **\*2016**，以在 Excel 工作表中合并其名称以“2016”结尾的表。像这样的搜索条件将导致合并选定连接中的 May2016、June2016 和 July2016 表（Excel 工作表）。在本例中，此连接叫做 Sales，所建立的到 Excel 工作簿（包含所需工作表）的连接在 sales 目录内的 quarter\_3 文件夹中（例如，Z:\\sales\\quarter\_3）。
4. 单击“应用”或“确定”以合并。

### 扩展搜索以查找更多 Excel、文本、JSON、.pdf 数据

最初可用于合并的表的范围局限于您已经选择的连接。如果想要合并位于当前文件夹（适用于 Excel、文本、JSON、.pdf 文件）之外或其他工作簿（适用于 Excel 工作表）中的更多表，请选中“并集”对话框中的一个或两个复选框以扩展搜索。

例如，假设您想要合并当前文件夹之外所有名称以“2016”结尾的 Excel 工作表。则会建立到 Excel 工作簿的初始连接，该工作簿位于以上示例中的相同目录中，即 Z:\\sales\\quarter\_3 中。

![显示通配符匹配的配置选项的“并集”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_pattern_pattern_expand.png)

- **包括：** 如果在“包括”文本框中输入 **\*2016**，并使对话框中的其余搜索条件保持原样，则 Tableau 会在当前文件夹中查找其名称以“2016”结尾的所有 Excel 工作表。
    
    在下图中，黄色突出显示的项表示当前位置，即一个 Excel 工作簿，您在“quarter\_3”中创建了到该工作簿的连接。绿色框表示属于工作簿和工作表且因执行此搜索条件而合并的表。
    
    ![文件结构的视觉效果。突出显示了两个文件。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_pattern_default.png)
- **包括 + 将搜索扩展到子文件夹：** 如果在“包括”文本框中输入 **\*2016**，并选中“将搜索扩展到子文件夹”复选框，则 Tableau 会执行以下操作：
    
    - 在当前文件夹中查找名称以“2016”结尾的所有 Excel 工作表。
    - 查找名称以“2016”结尾且位于“quarter\_3”文件夹的子文件夹内 Excel 工作簿中的附加 Excel 工作表。
    
    在下图中，黄色突出显示的项表示当前位置，即一个 Excel 工作簿，您在“quarter\_3”文件夹中创建了到该工作簿的连接。绿色框表示属于工作簿和工作表且因执行此搜索条件而合并的表。
    
    ![文件结构的视觉效果。突出显示了第 3 季度下的所有文件。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_pattern_subfolders.png)
- **包括 + 将搜索扩展到父文件夹：**如果在“包括”文本框中输入 **\*2016**，并选中“将搜索扩展到父文件夹”复选框，则 Tableau 会执行以下操作：
    
    - 例如，在当前文件夹“quarter\_3”中查找名称以“2016”结尾的所有 Excel 工作表。
    - 查找名称以“2016”结尾且位于“quarter\_3”文件夹的并行文件夹中的附加 Excel 工作表。在本示例中，“quarter\_4”为并行文件夹。
    
    在下图中，黄色突出显示的项表示当前位置，即一个 Excel 工作簿，您在“quarter\_3”文件夹中创建了到该工作簿的连接。绿色框表示属于工作簿和工作表且因执行此搜索条件而合并的表。
    
    ![文件结构的视觉效果。第 3 季度中突出显示了两个文件，第 4 季度下选择一个文件。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_pattern_parent.png)

- **包括 + 将搜索扩展到子文件夹 + 将搜索扩展到父文件夹：**如果在“包括”文本框中输入 **\*2016**，并选中“将搜索扩展到子文件夹”和“将搜索扩展到父文件夹”复选框，则 Tableau 会执行以下操作：
    
    - 在当前文件夹“quarter\_3”中查找名称以“2016”结尾的所有 Excel 工作表。
    - 查找位于当前文件夹“quarter\_3”的子文件夹中的附加 Excel 工作簿。
    
    - 查找位于“quarter\_3”文件夹的并行文件夹及其子文件夹中的附加 Excel 工作簿。在本示例中，“quarter\_4”为并行文件夹。
    
    在下图中，黄色突出显示的项表示当前位置，即一个 Excel 工作簿，您已创建了到该工作簿的连接。绿色框表示属于工作簿和工作表且因执行此搜索条件而合并的表。
    
    ![文件结构的视觉效果。突出显示了第 3 季度和第 4 季度下的所有文件。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_pattern_subfolders_parent.png)

**注意：** 处理 Excel 数据时，通配符搜索包括命名范围，但会排除 Data Interpreter 找到的表。

## 重命名、修改或移除并集

在“数据源”页面的画布中直接执行基本合并任务。

重命名并集

1. 双击包含合并的物理表的逻辑表。
2. 在物理层画布上双击并集表。
3. 输入并集的新名称。
    
    ![光标已突出显示表名称，因此可以重命名。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_union_rename.png)

在并集中添加或移除表

1. 双击包含合并的物理表的逻辑表。
2. 单击并集下拉箭头，然后选择**“编辑并集”**。
3. 您可以从左侧窗格中拖动想要合并的其他表，或者将鼠标悬停在表上，直到显示移除图标为止，然后单击相应的图标以删除此表。
    
    ![列出了并集中的表的列表。在“May2016”旁边，光标指向“移除”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_union_customize.png)
4. 单击“应用”或“确定”以完成任务。

移除并集

- 双击包含合并的物理表的逻辑表，然后单击并集下拉箭头并选择**“移除”**。
    
    ![“Purchases”（购买）旁边的下拉菜单显示了选项列表。突出显示了“移除”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_union_remove.png)

## 匹配字段名称或字段排序

并集中的表通过匹配字段名称来合并。处理 Excel、Google 表格、文本文件、JSON 文件或 .pdf 文件数据时，如果没有匹配的字段名称（或者您的表不包含列标题），则可以指示 Tableau 根据基础数据中字段的顺序来合并表，方法是创建并集，然后从并集下拉菜单中选择**“自动生成字段名称”**选项。

![“Purchases”（购买）旁边的下拉菜单显示了选项列表。突出显示了“自动生成字段名称”。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_union_generatefieldnames.png)

## 关于并集的元数据

创建并集后，会生成关于并集的附加字段，并将其添加到网格中。新字段提供关于并集中原始值的来源的信息，包括工作表和表名称。在工作表或表名称中嵌入对分析至关重要的独特信息时，这些字段很有用。

例如，上面示例中所使用的表在表名称而不是数据本身中存储了独有的月份和年份信息。在此情况下，您可以使用并集生成的“表名称”字段访问此信息，并在分析中使用它。

![包含“工作表”和“表格名称”列的特写视图的表格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/union_metadata.png)

如果并集中使用了命名范围，则**“工作表”**字段下会显示空值。

**注意：** 您可以使用并集生成的字段（例如**“工作表”**或**“表名称”**）作为联接键。您可以将联接中的合并表与另一个表或合并表配合使用。

## 在并集中合并不匹配的字段

当并集中的字段名称不匹配时，并集中的字段包含 Null 值。您可以使用合并选项将非匹配字段合并成单个字段以移除 Null 值。使用合并选项时，原始字段会被替换为新字段，新字段将显示非匹配字段中每一行的第一个非 Null 值。

您也可以创建自己的计算，或者修改基础数据以合并非匹配字段（如有可能）。

例如，假定将第四个表“August2016”添加至基础数据。该表将不包含标准“Customers”字段名称，而是包含名为“Cust.”的缩写版本。

<table><tbody><tr><td><b>August2016</b><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">日</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cust.</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">采购</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">类型</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maria</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">贷记</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kathy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">贷记</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vijay</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">现金</td></tr></tbody></table></td></tr></tbody></table>

这些表的并集会创建一个表，其中包含表中具有一些空值的所有行。可以使用合并选项将相关的客户字段合并为单个字段。

<table><tbody><tr><td><p><b>并集</b>（具有空值）</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">日</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #b4c8b3;">客户</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">采购</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">类型</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Cust.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">现金</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">现金</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">现金</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">现金</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vijay</td></tr></tbody></table></td><td><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/union_arrow.png" alt="指向右边的粗箭头。"></p></td><td><p>（包含已合并的列的）<b>并集</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">日</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">采购</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">类型</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Customer, Cust.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lane</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Chris</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Juan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lisa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">现金</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Isaac</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Sam</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Mario</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">现金</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Wei</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">现金</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Jim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">贷记</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">现金</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b4c8b3;">Vijay</td></tr></tbody></table></td></tr></tbody></table>

合并字段后，您可以在转置中使用通过合并生成的字段，或者拆分字段或将字段用作联接键。您还可以更改通过合并生成的字段的数据类型。

合并不匹配的字段

1. 选择网格中的两个或更多个列。
2. 单击列下拉箭头，然后选择**“合并不匹配的字段”**。

移除合并

- 单击合并字段的列下拉箭头，然后选择**“移除合并”**。

## 总览：使用并集

### Tableau Desktop 和 Web 制作（Tableau Cloud 和 Tableau Server）

- 合并表可在联接中使用。
- 合并表可在与另一个合并表的联接中使用。
- 并集生成的字段（“工作表”和“表名称”）可用作联接键。
- 如果并集中使用了命名范围，则“工作表”字段下会显示空值。
- 通过合并生成的字段可在转置中使用。
- 通过合并生成的字段可用作联接键。
- 可以更改通过合并生成的字段的数据类型。
- 合并相同连接内的表。即，您不能合并不同数据库中的表。

### 仅限 Tableau Desktop

- 处理 Excel 数据时，通配符搜索包括命名范围，但会排除 Data Interpreter 找到的表。
- 通过合并生成的字段可在转置或拆分中使用。
- 若要合并 JSON 文件，它必须具有 .json、.txt 或 .log 扩展名。有关处理 JSON 数据的更多信息，请参阅[JSON 文件](https://help.tableau.com/current/public/desktop/zh-cn/examples_json.htm)。
- 使用通配符搜索来合并 .pdf 文件中的表时，合并结果的范围限定于在所连接到的初始 .pdf 文件中扫描的页面。有关处理 .pdf 文件中的数据的详细信息，请参见 [PDF 文件](https://help.tableau.com/current/public/desktop/zh-cn/examples_pdf.htm)。
- 无法合并存储过程。
- 处理数据库数据时，您可以将并集转换为自定义 SQL。