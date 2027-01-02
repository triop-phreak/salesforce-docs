---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82bb700e35b5ec5a2d9c5f2fae912a3e053705ee0898dfd3bf4d53722752a03b
title: 依据连续度量创建数据桶
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3eb48ac087da8d98d401e8de71c94b02d0d3387801e675a5ca3ac6f88caf6b8f
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 依据连续度量创建数据桶

有时，将连续度量（或数值维度）转换为数据桶会很有用。

Tableau 中的任何离散字段都可以被认为是一组数据桶。例如，假设您创建了一个视图，“Profit”（利润）在行上，“State”（省/市/自治区）在列上。您可以将“State”（省/市/自治区）字段视为一组数据桶 — 每个利润值会按数据桶进行分类，该数据桶与从中记录值的省/市/自治区相对应。但是，如果想要查看分配给数据桶的“Profit”（利润）值而不参考维度，则可以创建一个数字数据桶，每个数据桶都与一系列值对应。

**注意：**只有关系数据源中的数据可分桶，并且不能在计算中使用分桶的字段。但是，可以创建一个将复制特定大小数据桶的计算字段。例如：`(FLOOR([Sales]/1000)*1000)` 将创建大小为 1000 的数据桶，可与多维数据集数据源和计算字段一起使用。

当您利用度量创建数据桶时，您将创建一个新维度。这是因为您在依据包含无限制连续值范围的字段创建包含一组有限、离散的可能值的字段。但是，一旦创建了维度，就可以将它转换为连续维度。这可能很有用，例如，如果要创建直方图。请参见[利用分桶维度创建直方图](#CreateHisto)。

**创建分桶维度：**

1. 在“数据”窗格中，右键单击（在 Mac 上按住 Control 单击）一个度量，并选择“创建”\>“数据桶”。
    
    ![一个下拉菜单，带有用于创建新的计算字段、组或选定数据桶的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calc_bins5.png)
2. 在“创建数据桶”对话框中，接受建议的“新字段名称”，或为新字段指定其他名称。
    
    ![描述“创建数据桶”对话框的图形。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calc_bins3.png)
    
    在 Web 上，该对话框名为“编辑数据桶”，外观略有不同，但选项相同。
3. 在“数据桶大小”字段中输入值，或让 Tableau 为您计算值。
    - 如果 Tableau 执行优化计算的速度足够快，则您一开始在“数据桶大小”中看到的值是 Tableau 对最佳数据桶大小的估计。
    - 如果 Tableau 无法快速执行优化计算，则“数据桶大小”字段默认为 10。在这种情况下，您可以单击“建议数据桶大小”以让 Tableau 执行优化计算。Tableau 用于计算最佳数据桶大小的公式为 `Number of Bins = 3 + log2(n) * log(n)`。
        
        在该公式中，_n_ 是表中不同行的数量。每个数据桶的大小通过将最小和最大值之间的差除以数据桶数来确定。

“创建数据桶”对话框下半部分中的四个只读字段显示了 Tableau 用于建议数据桶大小的数据。如果要手动设置数据桶大小，您也可以考虑这些值。这些值包括：

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">字段的最小值。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">字段的最大值。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diff</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">字段的最小和最大值之间的差。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CntD</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">数据中不同值（行）的数量。</td></tr></tbody></table>

单击“确定”关闭“创建数据桶”对话框之后，一个新的分桶字段将出现在“数据”窗格中。

向视图中添加分桶维度时，每个数据桶都充当一个大小相等的容器，用于对特定的值范围汇总数据。将创建列或行标题，其中每个数据桶标签都指示分配给该数据桶的数字范围的下限。请注意包括下限。

## 利用分桶维度创建直方图

如果您创建分桶维度，则可以将其用作创建直方图的起点。使用根据以上说明创建的“Sales (bin)”（销售额（数据桶））维度按以下步骤创建直方图。

**注意**：创建直方图的较快方法是使用“智能显示”。有关如何使用“智能显示”创建直方图的信息，请参见“自动动手练习”部分中的[生成直方图](https://help.tableau.com/current/public/desktop/zh-cn/buildexamples_histogram.htm)。

1. 单击“数据”窗格中的“Sales (bin)”（销售额（数据桶））维度并选择“转换为连续”。
2. 将“Sales (bin)”（销售额（数据桶））维度从“数据”窗格拖放到“列”功能区上。
3. 将原始“Sales”（销售）字段从“数据”窗格拖放到“行”功能区上。
4. 单击“行”上的“SUM(Sales)”，并将聚合从“总和”更改为“计数”。

结果是直方图：

![显示销售额和销售数量之间相关性的图表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calc_bins7.png)