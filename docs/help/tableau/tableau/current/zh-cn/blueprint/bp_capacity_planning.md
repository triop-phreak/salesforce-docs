---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 578b3bca71a8ba2cc47174ea7387af30ce2344270d4eb52d736d9b7edf042b60
title: 容量规划
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d36d9429cb2b047f293fdfdfbd03ef0afc0d43d60ce846afe91aaf69e7ff438
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[跳转到主要内容](#main-content)

# 容量规划

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

注：此主题仅适用于 Tableau Server。

为确保 Tableau Server 能够发挥出最佳性能并有充足的容量来应对工作负载的增加，您必须为增长做好规划。通过容量规划，您可以保持充足的余量并降低共享资源出现资源争用和冲突的概率，从而在整个组织的分析使用量增加和采用率剧增的情况下实现基础结构扩容。使用性能数据、用户入门时间表和负载测试结果来确定未来的 Server 规模和容量计划。

可能影响容量规划的因素：

- 一组新发布的数据源，以及一个吸引全公司注意力的仪表板。
- 提高分析技能和分析使用量，使分析深入渗透到公司的日常经营中。
- 平台中发布的新功能，可以提高整体用户交互性。
- 支撑这些仪表板的基础数据策略发生的改变，包括数量、复杂程度、数据库技术、用户安全性等方面的改变。

要完成下表，您应该聚合 [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner_zh-CN.xlsx) 的 [Tableau 用户](https://help.tableau.com/current/blueprint/zh-cn/bp_users.htm)标签中的用户数。

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>第 1 年*</p></th><th><p>第 2 年</p></th><th><p>第 3 年</p></th></tr></thead><tbody><tr><td><p>用户总数</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>节点数</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>内核总数</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

注：根据用户数和入门率，您可以考虑以 6 个月、一季度或一个月为间隔。