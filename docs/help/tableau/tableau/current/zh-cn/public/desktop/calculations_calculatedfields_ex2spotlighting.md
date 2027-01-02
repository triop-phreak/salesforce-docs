---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 305bc0f2806f616e40ee980c094766390d924f8e2c344e5f813ebee1e2cb427a
title: 示例 - 使用计算进行聚焦
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87c19f3581fe922a155bf09feb0e1536ec29b904acc086bbd35fabbd8678b77f
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 示例 - 使用计算进行聚焦

聚焦是一种技术，用于根据某个度量的值显示离散阈值。例如，您可能需要对销售额进行颜色编码，使超过 10,000 的销售额显示为绿色，低于 10,000 的销售额显示为红色。聚焦计算其实是一种可产生离散度量的特殊计算。聚焦计算其实是一种可产生离散度量的特殊计算。离散度量是取决于变量（也就是度量）的计算，但其结果是离散结果（不是连续结果）。因此，称为离散度量。下面是一个示例：

![显示公式的计算对话框，该公式使用 IIF 函数检查是否满足条件，如果为 true，则返回一个值，如果为 false，则返回另一个值，如果未知，则返回可选的第三个值或 NULL。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calc_spotlight1.png)

此示例中的公式定义一个名为“Sales Spotlight”的离散度量。“数据”窗格中显示的离散度量始终带有蓝色的“abc”图标。“Sales Spotlight”之所以在 Tableau 中被分类为度量，是因为它是另一个度量的函数；由于它生成离散值（“Good”和“Bad”），因此它是离散度量。它是离散的，原因在于它的结果是离散值（“Good”和“Bad”）而不是连续值（如数字）。下面的示例使用此类别度量：

![可视化项中的一个表，显示了三个细分市场（消费者、企业和家庭办公室）中不同类别和子类的销售额。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calc_spotlight2.png)

此处“Sales Spotlight”位于“标记”卡中的“颜色”上。因为它是聚合计算，所以带有“AGG”前缀。超过 10,000 和低于 10,000 的值分配不同的颜色。