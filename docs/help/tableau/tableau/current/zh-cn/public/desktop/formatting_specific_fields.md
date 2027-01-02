---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aef7def9888e01b93f9a28e187931af65100f0be299a8ab304b78e2dbc59c099
title: 设置字段和字段标签的格式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c62e49969cc7c67b500bf1ca4856794e667d54b10c76963f756ecff11870375
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 设置字段和字段标签的格式

您可以设置视图中特定字段以及单独字段标签的格式。以这种方式完成格式设置后，您的格式设置更改将仅限于视图中显示字段的位置，或仅限于单独的标签。

## 设置字段格式

在下面的视图中，“Month(Order Date)”字段已设置了格式，因此标题使用蓝色 Tableau Semibold 字体。请注意，这不会影响 Profit 轴上的标题值。

![颜色选择器菜单，其中为字段选择了蓝色选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/field1.png)

**设置特定字段的格式：**

1. 右键单击（在 Mac 上按住 Control 单击）该字段并选择“设置格式”。
    
    ![带有用于格式化“行”功能区上的字段的选项的下拉菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/field2.png)
    
    “设置格式”窗格将打开，显示所选字段的设置。
2. 在“设置格式”窗格中进行更改。
    
    对于离散字段（例如“Region”（区域）或“Customer Name”（客户名称）），可以为区和标题区域指定字体和对齐方式属性。对于连续字段（如“Profit”（利润）或“Sales”（销售额）），可以为区和轴设置字体属性并设置数字格式和刻度线颜色。有关其他轴选项的详细信息，请参见[编辑轴](https://help.tableau.com/current/public/desktop/zh-cn/formatting_editaxes.htm)。视图会随着更改而更新，以便您快速查看视图的颜色和格式。

## 设置字段标签格式

字段标签是指示用于创建视图的数据字段的行和列标题。默认情况下，Tableau 会显示字段标签，但是可以选择隐藏它们。当字段标签显示时，它们会出现在视图的三个不同部分中：行、列和角落。下面的视图显示上述每个字段标签类型的示例。

![可视化项中突出显示的“Category”（类别）和“Region/Order Date”（区域/订单日期）字段标签。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/field_label1.png)

您可以设置每个字段标签类型的字体、阴影、对齐方式和分隔符的格式。

**设置特定字段标签的格式：**

1. 在视图中右键单击（在 Mac 上按住 Control 单击）该字段标签，并选择“设置格式”。
2. 在“设置格式”窗格中，指定字体、阴影和对齐方式字段标签的设置。

**注意：** 行或列功能区上有多个维度时，字段标签在表中彼此相邻地显示。每个字段标签都使用正斜杠与其他标签分隔。在“设置格式”窗格中指定其他分隔符。