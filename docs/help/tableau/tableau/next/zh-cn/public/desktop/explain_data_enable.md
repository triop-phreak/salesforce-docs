---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7f11679222a4b5444f5bb28af57e96d549f8b7662d61a6650249451591617e3
title: 为站点禁用或启用“数据解释”功能
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/public/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/zh-cn/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a9947e417c34fbd9a748af13fb282bfb08c7327520a8a7d021dbc0f0ca0e73f
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 为站点禁用或启用“数据解释”功能

默认情况下已为站点启用“数据解释”功能，但 Tableau 管理员可能会禁用它。

1. 转到“常规”站点设置。
2. （仅限 Tableau Server）在“Web 制作”部分，选择“允许用户在其浏览器中编辑工作簿”。
3. 在“‘数据解释’功能的可用性”部分，从以下选项中进行选择：
    
    - “启用”允许具有适当权限的 Creator 和 Explorer 在编辑模式下运行“数据解释”功能。针对查看模式启动时，让所有具有适当权限的用户运行“数据解释”功能。
    - “禁用”可防止所有用户运行“数据解释”功能或访问工作簿中的“数据解释”功能设置。
4. 在 Tableau Cloud 和 Tableau Server 2023.3 及更高版本中，若要使用‘数据解释’功能：
    
    - 在“数据指南的可用性”部分，选择“显示”。有关数据指南的详细信息，请参见[使用数据指南浏览仪表板](https://help.tableau.com/v0.0/public/desktop/zh-cn/data_guide.htm)。