---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6eb69229234db6f943aa0957d8775288f06b6fa1751e5b82952aab8ece343ad3
title: 合规性
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_compliance.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_compliance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e01c08fbe3ae2aa59b5c0ff6b9f2c9c62f083a6227f279a397476f2e9088912f
description: Blueprint guidance on defining and auditing compliance with internal policies and external regulations.
---
[跳转到主要内容](#main-content)

# 合规性

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

合规性衡量用户如何遵守公司内部政策和程序以及适用的外部法规。以下是一些要定义或已经制定的策略的示例：

1. 用户名和密码使用服务帐户还是个人帐户？（每周）
2. 嵌入式密码是否会提升数据访问权限？（每周）
3. 在 Tableau 数据源或仪表板级别实施“行级安全”时，是否对用户权限采取了适当的措施？如允许和不允许哪些人编辑/下载？RLS 是否可以推送到数据库级别？
4. 可视化风格是否得到遵守？（颜色、品牌、可视化类型等）