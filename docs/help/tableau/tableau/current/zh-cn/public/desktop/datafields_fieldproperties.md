---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06359be425344e83f7954eb03d4e2cc3684b45be11094424a6c4e63513e1d3d3
title: 编辑字段的默认设置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/datafields_fieldproperties.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/datafields_fieldproperties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cf57c2d1db53901bd6367298ffff8e06b38caa9f6e4f589b1df03ac58f6ef79
description: Edit default field settings like aggregation, number format, color, shape, and sort order.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 编辑字段的默认设置

将字段拖到功能区时，数据将在视图中以标记来表示。字段及其标记最初基于其默认设置进行显示。您可以通过单击字段上的下拉箭头来控制这些默认设置。

“默认属性”菜单包含聚合、注释、数字格式设置、颜色、形状和合计（基于字段类型）的默认设置。

## 为度量设置默认聚合

您可以为任何度量指定默认聚合。在视图中首次对度量进行汇总时，都会自动使用默认聚合。

1. 在“数据”窗格中右键单击（在 Mac 上按住 Control 单击）任意度量，并选择“默认属性”>“聚合”。
2. 在“聚合”列表中选择一种聚合。
    
    ![下拉菜单显示数据聚合选项，例如平均值、总和和计数。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/default_aggregation1.png)
    
    无论是在功能区中为字段指定聚合，还是在“数据”窗格中指定默认聚合，都可从多种聚合中进行选择。若要了解每种聚合类型，请参见[Tableau 中的数据聚合](https://help.tableau.com/current/public/desktop/zh-cn/calculations_aggregation.htm)。

## 为特定字段添加默认注释

字段可带有对其进行说明的注释。注释显示在“数据”窗格和“计算字段”对话框中的工具提示中。字段注释是在数据源中提供更多数据上下文的一个好方法。构建供他人使用的工作簿时，注释尤其有用。

### 为字段添加默认注释

1. 在“数据”窗格中右键单击（在 Mac 上按住 Control 单击）一个字段，并选择“默认属性”\>“注释”。
2. 在随后显示的对话框中写入注释。注释支持以 RTF 格式在工具提示中进行显示。
    
    ![编辑客户姓名的评论窗口，带有可编辑的文本字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/comment2.png)
3. 完成后，单击“确定”。
    
    现在，当您将光标悬停在“数据”窗格中的字段上时，将会看到注释。
    
    ![光标悬停在客户姓名胶囊上，显示以下注释：客户的姓名。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/comment3.png)

有各种功能可能会添加到字段的注释中，例如相关性信息和表计算。所有这些信息都显示在一个统一的工具提示中。

![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/unified_tooltip.png "字段的工具提示，包含有关相关性、表计算和用户注释的信息")

## 设置默认数字格式

您可以为日期和数字字段设置默认数字格式。例如，您可能需要使用美元符号和带两个小数位的数字来显示“Sales”值。或者，您可能需要始终以百分比形式显示“折扣”。

若要设置默认格式，请右键单击（在 Mac 上按住 Control 单击）一个日期或数字字段，并在“默认属性”菜单中选择“日期格式”或“数字格式”。此时会打开一个对话框，可以在其中指定默认格式。

![更改字段的默认属性。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/field_defaultnumberformat.gif)

## 设置默认颜色

在使用维度对视图进行颜色编码时，将为字段的值分配默认颜色。颜色编码将在使用同一数据源的多个工作表之间共享，从而有助于生成一致的数据显示。例如，如果将“Western”地区定义为绿色，则它将在工作簿中的所有其他视图中自动显示为绿色。若要为字段设置默认颜色编码，请在“数据”窗格中右键单击（在 Mac 上按住 Control 单击）该字段，并选择“默认属性”\>“颜色”。

有关颜色属性以及如何在 Tableau 中配置和自定义颜色的信息，请参见[调色板和效果](https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_markproperties_color.htm)。

## 设置默认形状

使用维度对视图进行形状编码时，会向字段的值分配默认形状。形状编码将在使用同一数据源的多个工作表之间共享，以便生成一致的数据显示。例如，如果您定义用方块标记来表示家具产品，则在工作簿中的所有其他视图中都会自动切换为方块标记。

若要为字段设置默认形状编码，请在“数据”窗格中右键单击（在 Mac 上按住 Control 单击）该字段，并选择“默认属性”\>“形状”。

## 为分类字段中的值设置默认排序顺序

您可以为分类字段中的值设置默认排序，以便每次在视图中使用该字段时，都会对其值正确排序。例如，假定您有一个“Order Priority”字段，其中包含值“High”、“Medium”和“Low”。将这些值放到视图中时，默认情况下这些值将按“High”、“Low”、“Medium”的顺序列出，因为它们是按字母顺序显示的。可以设置一个默认排序，以便这些值始终以正确的顺序列出。

若要设置默认排序顺序，请右键单击（在 Mac 上按住 Control 单击）一个维度，并选择“默认属性”>“排序”。然后，使用排序对话框指定一种排序。

**注意：**默认排序顺序还会控制视图内筛选器中字段值的列出方式。

## 此部分中的其他文章