---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5d704aabdc16a0ad019763664266a505b8756286f3d17b716081a386ffc84ba
title: 关于数据策略
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/online/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/v0.0/online/zh-cn/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7dbd77284af5d910eb049a4276c235bd6cf96a3e437fdad9f3b7045814a898f0
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 关于数据策略

当您想要将行级安全性应用于连接中的一个或多个表时，请使用数据策略。数据策略适用于实时连接和数据提取连接。

数据策略有三个主要组成部分：

![数据策略的三个组成部分的示例](/tableau/next/zh-cn/online/zh-cn/Img/ipa_vconns_policy_components.png)

1. 应用该策略的表称为策略表。这些表是经过筛选的表。
2. 定义表之间（例如，权利表和事实表之间）以及表列和策略列之间关系的映射字段。策略列是用于筛选数据的列。
3. 策略条件，它是在查询时针对每一行进行计算的表达式。当为 TRUE 时，该行显示在查询中。

若要开始操作，请单击 ![“创建新策略”按钮](/tableau/next/zh-cn/online/zh-cn/Img/ipa_Create_New_Policy_btn.png)。

[阅读完整主题](https://help.tableau.com/current/online/zh-cn/dm_vconn_create_rlspolicy.htm)

## 相关任务

[关于虚拟连接编辑器](https://help.tableau.com/v0.0/online/zh-cn/ipa_vconn_about_editor.htm)

[将表添加到连接](https://help.tableau.com/v0.0/online/zh-cn/ipa_vconn_add_tables.htm)

[创建和测试数据策略](https://help.tableau.com/v0.0/online/zh-cn/ipa_vconn_create_data_policy.htm)

未找到您需要的内容？

联机查看[所有 Tableau 帮助](https://www.tableau.com/zh-cn/support/help)