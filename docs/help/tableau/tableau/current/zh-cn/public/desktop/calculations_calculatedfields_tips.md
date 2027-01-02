---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 792346fca8170d7ca14e83e9ec9daf4ab12acbe07440e1ff8ffb605098c5d448
title: 关于在 Tableau 中使用计算字段的提示
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fed6f4c8a41e485a7ee9f2cfa2c5a78a45a99c379f20e473d6d5c662c3933be
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 关于在 Tableau 中使用计算字段的提示

为了帮助您更加高效地在 Tableau 中创建和编辑计算字段，本文列出了有关在计算编辑器中工作的若干提示。

**注意**：本主题中的 gif 显示的是旧版本的 UI。**“数据”**窗格不再显示维度和度量。

## 将字段拖放到计算编辑器中

在计算编辑器中创建字段时，您可以随时将现有字段从“数据”窗格拖到编辑器中。

![在 Tableau 中创建一个计算字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_tips1.gif)

## 将公式从计算编辑器拖放到“数据”窗格中

在计算编辑器中键入计算时，您可以突出显示全部或部分公式，并将其拖到“数据”窗格中以创建新的计算字段。然后，您可以通过键入名称来重命名字段。有关详细信息，请参见[临时计算](https://help.tableau.com/current/public/desktop/zh-cn/calculations_calculatedfields_adhoc.htm)。

![在 Tableau 中创建一个计算字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_tips2.gif)

## 在计算编辑器中使用函数引用

在计算编辑器中键入计算时，您可以使用函数引用来浏览 Tableau 中的所有可用函数。

**打开函数引用：**

在计算编辑器中，单击编辑器右边的三角形图标。

![使用 Tableau 中的运算符创建计算字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_tips7.gif)

通过引用将函数添加到公式：

在函数引用中，双击某个函数。

![使用 Tableau 中的运算符创建计算字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_tips3.gif)

## 为公式利用自动完成功能

在计算编辑器中键入公式时，Tableau 会推荐一些选项用于补全公式中的各项。Tableau 会推荐数据源、参数、集和数据桶中以您键入的字符串开头或包含该字符串的函数和字段。推荐项列表会在您键入时更新。

通过自动完成将某项添加到公式：

按键盘上的 Enter 选择突出显示的推荐项。您可以使用键盘上的上下箭头键在自动完成列表中的各项之间移动。

![使用 Tableau 中的运算符创建计算字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_tips4.gif)

## 将表计算拖到计算编辑器中进行编辑

创建表计算时，您可以将其拖到计算编辑器中以查看公式或对公式进行更改。

**在计算编辑器中编辑表计算：**

1. 在**“分析”**菜单中，选择**“创建计算字段”**。
2. 从工作表将表计算拖到计算编辑器中。
3. 完成后，单击“确定”。

![在 Tableau 中创建一个计算字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_tips5.gif)

## 在计算编辑器中调整文本大小

在创建或编辑计算时，您可以在计算编辑器中调整文本的大小。

**在计算编辑器中增大文本大小：**

按键盘上的 `CTRL` 和 `+` 键（在 Mac 上按 `Command +`）

**在计算编辑器中减小文本大小：**

按键盘上的 `CTRL` 和 `-` 键（在 Mac 上按 `Command -`）。

**注意：**文本大小会保留到您关闭编辑器为止。下次打开编辑器时，文本将为默认大小。

## 查看哪些工作表正在使用计算字段

编辑计算字段时，您可以单击“**受影响的工作表**”来查看有哪些其他工作表正在使用该字段。当您提交更改时，这些工作表也将更新。

![利润计算的标志显示一条警告，表明计算的变化可能会改变工作表 2 和工作表 4。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calcs_tips6.png)

## 设置数字和日期的格式

> [!TIP]
> 
> **提示**：有时不需要计算，只需要进行一些格式设置。

有时数字或日期值是正确的，但它的显示方式并不符合您的要求。例如，日期显示为 2027/02/02，而不是 2Feb27。这不需要日期计算来修复，而是[将日期格式设置](https://help.tableau.com/current/pro/desktop/zh-cn/dates_custom_date_formats.htm)为您想要的视觉呈现形式。  

同样，由于数据源的详细信息，`ROUND()` 函数的结果有时会显示得很奇怪。若要控制结果的显示方式，请[设置数字格式](https://help.tableau.com/current/pro/desktop/zh-cn/formatting_specific_numbers.htm)以指定小数点位数。