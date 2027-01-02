---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cb7844d82e20d94c95156dc2f2cd54ae118881489fdb42f8d0e3cee9e53274e
title: 查看数据模型
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8606b91b309f80f5fd3c27244ba922e75567f66a93edfb8e268d13725d59a78b
description: Use View Data Model to understand the structure of your data source.
---
[跳转到主要内容](#main-content)

# 使用“查看数据模型”了解数据源

通过“查看数据模型”’，您可以在可视化项上下文中查看数据源的结构。您无需在可视化项和数据源选项卡之间来回切换来验证表之间的关系，只需在工作表标签上打开对话框即可。与计算编辑器一样，此对话框允许您在可视化项打开的情况下与之进行交互。

## 打开“查看数据模型”

若要访问“查看数据模型”对话框，请打开“工作表” 菜单并选择“查看数据模型”。

- 或者，使用键盘快捷方式 Ctrl+Shift+I （Windows） 或 Command+Shift+I （Mac）。

将出现一个对话框，显示活动数据源的数据模型作为创建可视化项时的视觉辅助。

![打开了“查看数据模型”对话框的 Tableau 制作 UI](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewdatamodel.png)

## 使用“查看数据模型”

**隐藏未使用的段**

在“隐藏未使用的表” 打开后，在可视化项中添加和移除字段将自动更新“查看数据模型”图表。这对于[了解具有多个基表的数据源中的字段级相关性](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/zh-cn/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v)特别有用。

**查看字段来自哪个表**

选择功能区上的一个胶囊以查看数据模型突出显示其本机表。在此图中，“颜色”功能区上的**“Bus Rider”（巴士乘客）**字段来自**“Students”（学生）**表，该表周围的光晕即标示了这一点。

![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewdatamodel_indicatedtable.png "在“查看数据模型”对话框中围绕相关表的发光效果")

**只读**

“查看数据模型”是只读的，不允许您检查数据模型的详细信息（例如关系子句或关系的性能选项设置，或表的底层物理层）。这些详细信息仅在“数据源”选项卡上提供。

## 使用多个数据源

“查看数据模型”显示活动数据源。哪个数据源被视为活动取决于可视化项中是否存在字段。

- **如果工作表标签至少有一个正在使用的字段**，无论在“数据”窗格中选择了什么数据源，对话框都会始终显示该数据源。
    - 无法显示多维数据集数据源或具有活动数据混合的工作表的数据模型。
- **如果工作表标签为空**，“查看数据模型”对话框将显示在“数据”窗格中选择的任何数据源。您可以在数据源之间切换以依次查看每个数据模型。
- **如果有涉及多个数据源地图图层**，哪个地图图层处于活动状态就决定哪个数据源处于活动状态。

## 隐藏未使用的段

随着“隐藏未使用的表”切换，您可以在查看整个数据源和仅显示可视化项中使用的表的精简版本之间切换。在这种情况下，_使用中_表示该表：

- 在可视化项中具有字段。
- 是一个传递表，用于将可视化项中使用的字段与没有直接关系的表相关联。

![当可视化项中仅使用两个字段时，“查看数据模型”对话框显示三个表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/viewdatamodel_passthroughtable.png)

在本例中，可视化项由两个字段组成，一个来自“Inventory”（库存）表，一个来自“Subcategory”（子类）表。当“隐藏未使用的表”处于打开状态时，会出现“Products”（产品）表，因为“Inventory”（库存）和“Subcategory”（子类）表都与“Products”（产品）相关，但彼此并不直接相关。“Products”（产品）是一个传递表，在数据模型图中是必需的。

**注意**：“隐藏未使用的表”不适用于空白工作表。