---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f300cf183b6bc68b1a8b4863e68f919651881ba136e53e25b4103071a12722c
title: 定义表结构
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_tableoptions.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_tableoptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f59c84aec7067797fb7a6334e03a7253be3a4aa8bcb8775d42ded63dc42f05ce
description: Define table structure including aspect ratio, number format, and row/column attributes.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 定义表结构

除了标准格式设置之外，还有一些其他定义表结构的设置。可以通过选择“分析”\>“表布局”\>“高级”打开“表选项”对话框，来修改这些设置。在其中可以指定纵横比、默认数字格式、行和列属性以及视图底部标签的默认标签方向。尽管这些设置应用于整个视图，但可以使用“设置格式”窗格来覆盖其中的某些设置。

## 设置纵横比  

纵横比指区宽度与区高度之比。可以选择将纵横比约束为指定数量或完全不进行约束。不受约束的轴范围可能十分有用，这意味着轴不必具有相同长度。

只要手动调整行或列的大小，就不会约束纵横比。纵横比设置仅应用于行和列功能区上都包含连续轴的视图。名义轴不受纵横比设置影响。

## 设置默认数字格式  

可以将小数位定义为默认为视图中的数字显示。如果选择“自动”，则 Tableau 会基于字段中的数据自动确定小数位数。如果选择“手动”，您可以确定显示最多 16 个小数位数。

## 设置行属性  

从以下行属性选择：

- 最大行标签级别数：确定在相同级别上合并标题之前可以添加到“行”功能区的字段数。
    
    ![带有用于设置表属性的选项的对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/definetables_table-dialog3.png)
    
    举例来说，如果在“行”功能区上将“最大行标签级别数”设置为 3，并将 5 个离散字段放在“行”功能区上，则第一个、第二个和第三个行标题将显示在同一标题中，用逗号分隔（它们将在同一标题级别中合并）。
    
    ![显示客户姓名、州/省/市/自治区、城市和邮政编码的表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/definetables_combined-row-labels.png)
    
    在此示例中，“Customer Name”（客户名称）、“Region”（区域）、“State”（州/省/市/自治区）、“City”（城市）和“Postal Code”（邮政编码）是“行”功能区上的 5 个离散字段。“最大行标签级别数”设置为 3。在生成的视图中，“Customer Name”（客户名称）与“Region”（区域）和“State”（州/省/市/自治区）合并在第一个列中。
- 最大水平行标签级别数：在表不适应视图时，确定在自动将标题设为垂直方向（而不是水平方向）之前可以置于“行”功能区上的字段数。

## 设置列属性  

从以下列属性中选择：

- 最大列标签级别数：确定在 Tableau 开始合并标签之前可以置于“列”功能区上的字段数。举例来说，如果在“列”功能区上将“最大列标签级别数”设置为 8，并将 9 个离散字段放在“列”功能区上，则第一个和第二个列标题将显示在同一标题中，用逗号分隔（它们将在同一标题级别中合并）。
- 当存在垂直轴时在视图底部显示最内部级别：向视图添加垂直轴时在视图底部（不是顶部）显示列标题的最内部级别。
- 视图底部标签的默认方向：确定视图底部的标签在默认情况下是水平方向还是垂直方向。通过按键盘上的 Ctrl + L（在 Mac 上按 Command- L），可以在水平与垂直选项之间切换。