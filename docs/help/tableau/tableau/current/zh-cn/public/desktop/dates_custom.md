---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebfb9b896be7a2a200129cbb992f7365eee8f6bc800a1de78dfb9c79547ef3f4
title: 自定义日期
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3471be0950d8b0e869dc968c58a7f36ccf9ea869bad3d1394e8c0d027d2eef3
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 自定义日期

如果您总是在特定级别使用日期，或者如果您想要创建依赖于分桶日期或截断日期的计算，则自定义日期很有用。

您可以在“数据”窗格中创建自定义日期，或使用`DATEPART` 或 `DATETRUNC` 函数编写计算。

1. 在“数据”窗格中右键单击（在 Mac 上按住 control 单击）日期字段，并选择“创建”\>“创建自定义日期”。
2. 从“详细信息”列表中，选择所需的级别。
3. 指定希望自定义日期为离散（“日期部分”）还是连续（“日期值”）。
    
    ![用于创建自定义日期筛选器的界面，其中包含按季度详细说明的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/customdate1.png)
4. 可选：为字段输入您自己的名称。
5. 完成后，单击“确定”。

以这种方式创建的自定义日期在“数据”窗格中显示为新字段。

## 示例 - 将列标题的格式设置为年/月/日

此示例使用 Sample - Superstore 数据源。

1. 将“\[Order Date\]”（\[订单日期\]）拖到“列”上。
2. 将“Sales”（销售额）拖到“行”。
3. 右键单击“列”功能区上的“\[Order Date\]”（订单日期），并选择“更多”\>“自定义”。
4. 在“自定义日期”对话框中，从“详细信息”下拉列表中选择“年/月/日”。

视图现在的列标题将以正确格式显示：

![2011 年 1 月 4 日至 2011 年 2 月 2 日的销售趋势折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/month_day_year.png)