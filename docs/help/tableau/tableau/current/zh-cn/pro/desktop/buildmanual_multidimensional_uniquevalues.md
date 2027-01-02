---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91a8d495f99cfcf916020f0213f29b92d389578397c9fc9ec1b1e7411ab685f3
title: 定义唯一值
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a1fc7c92c41e32f8bff8f1667852fbe5d6b57d77c71f2f9cd57768358ef951e
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 定义唯一值

**注意**：以下内容仅适用于某些多维（多维数据集）数据源。

在 Tableau 中构建视图期间，有时一个字段将包含多个同名的成员。例如，您可能有一个视图按月份显示多个年份的平均利润。月份“二月”显示了多次（在每个年份中显示一次）。

![月份“二月”在折线图上出现两次，每年一次。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/wwd_uniquevalues1.png)

尽管名称“二月”是重复的，但“二月”的每个实例可以视为相似，也可视为是唯一的。如果您将它们视为相同，则在决定将“年份”字段移到“颜色”时，它们将显示在同一列中。不过，如果将它们视为唯一，则将它们将作为两个不同值来处理。

![两个折线图，一个具有重叠线和不唯一的月份值，另一个具有单独的线和唯一的月份值。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/unique_values3.png)

将日期和时间字段中的重复名称（如上例所示）视为相同一般并无问题，但如果“客户名称”字段中存在重复名称，您可能不希望将这两个客户视为同一个人。

若要定义 Tableau 确定重复值是否唯一的方式，请在“数据”窗格中右键单击（在 Mac 上按住 Control 单击）相应维度并在“唯一值”上下文菜单中选择下列选项之一：

- 按键：根据设置数据库时系统管理员为每个成员指定的键将每个成员视为唯一。名称相同但键不同的成员将被视为唯一值。
- 按名称：根据成员名称将每个成员视为唯一。同名的成员（无论其键如何）都将视为相同。

默认情况下，唯一日期和时间值由名称确定，而所有其他值则由键确定。