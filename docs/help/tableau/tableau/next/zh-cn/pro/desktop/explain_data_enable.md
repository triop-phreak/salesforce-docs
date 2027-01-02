---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8405b06565a38a3af3fc90e75b3781900224e8c5160f58c1a1055745fc97c63
title: 为站点禁用或启用“数据解释”功能
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/pro/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/zh-cn/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a64c2bbfdf37b9089a1380981a75e81dc6666c7918f282b1b375dae62b837e29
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
    
    - 在“数据指南的可用性”部分，选择“显示”。有关数据指南的详细信息，请参见[使用数据指南浏览仪表板](https://help.tableau.com/v0.0/pro/desktop/zh-cn/data_guide.htm)。