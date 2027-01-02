---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02be7fa130cf2ad81b1b03dab3bff6745a458b54952faed6a8472eacb45a030f
title: Tableau 部署
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89219f57a6cee3f7d3400e76fc3ae1f434cab0f3b790808f412d14f65927bc0a
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[跳至主要內容](#main-content)

# Tableau 部署

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

任何時候都是優先考量資料和分析的時機。貴公司（無論規模大小為何）已經長期收集資料，而且很可能僅分析資料的一部分來解決業務問題、獲得競爭優勢並推動企業轉型。隨著企業資料、資料庫技術和分析技能高度需求的爆炸性成長，目前最有效的 IT 組織已經將重點轉移到透過大規模部署和操作 Tableau Server 並透過組織、協調和統整不同的資料來源，藉以啟用自助服務，以供企業使用者和專家製作和使用內容。

Tableau 優先考量彈性的選擇，以適應（而非決定）您的企業架構。Tableau Server 和 Tableau Cloud 運用您現有的技術並整合到您的 IT 基礎架構中，藉此對使用者提供自助式現代化分析平台。藉由本機部署、雲端和託管選項，Tableau 版本可以滿足您的需求。下列是這三種類型的比較：

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>類型</td><td>優點</td><td>缺點</td></tr></thead><tbody><tr><td>Tableau Server - 內部部署</td><td><p>完全控制硬體和軟體</p><p>基礎架構和資料仍在防火牆後面</p></td><td><p>需要專責的管理員來管理硬體和軟體</p><p>存取網外（行動、外部）所需的其他基礎架構</p></td></tr><tr><td>Tableau Server - 公用雲端 (IaaS)</td><td><p>完全控制受管硬體上的軟體</p><p>將基礎架構與資料放置在同一個位置 (用於遷移到雲端)</p><p>可根據需要彈性加速/減速硬體的運作</p></td><td><p>需要專責的管理員來管理軟體</p><p>存取網外（行動、外部）所需的其他基礎架構</p></td></tr><tr><td>Tableau Cloud (SaaS)</td><td><p>完全託管的解決方案（硬體、軟體升級）</p><p>快速部署</p><p>易於外部受眾存取</p></td><td><p>多租用戶環境中的單一站台</p><p>不支援多維資料集</p><p>沒有訪客帳號存取</p></td></tr></tbody></table>

在探索階段，IT 部門針對相應的部署類型完成 [Tableau 企業架構調查](https://help.tableau.com/current/blueprint/zh-tw/bp_enterprise_architecture.htm)，並向組織內的各個部門和團隊收集 [Tableau 資料和分析調查](https://help.tableau.com/current/blueprint/zh-tw/bp_data_analytics_survey.htm)。企業架構調查可供您對於將與 Tableau 整合的技術和平台確定企業標準和程序。

根據您的組織角色和責任，Tableau Server 應由系統管理員和指定的 Tableau Server 管理員與適合的 IT 角色配合安裝。對於 Tableau Cloud，您將與您現有的技術整合並配置站台設定。由業務團隊完成的資料和分析調查會識別並區分資料使用案例、受眾規模和使用者的優先順序。您將使用兩次調查收集的資訊來計劃部署策略，包括 Tableau Server 的大小、安裝和配置或 Tableau Cloud 的整合與配置。除了安裝 Tableau Server 或配置 Tableau Cloud 外，管理員還需要計劃 Tableau Prep Builder、Tableau Desktop、Tableau Mobile 和 Tableau Bridge for Tableau Cloud（如適用）的用戶端軟體安裝。

本文件涵蓋系統整合和部署最佳做法，可以協助您規劃部署策略。在安裝 Tableau Server 之前，請檢視規劃 ([Windows](https://help.tableau.com/current/server/zh-tw/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/plan.htm)) 和基準配置 ([Windows](https://help.tableau.com/current/server/zh-tw/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/server_baseline_config.htm))。如需完整的文件，請參閱 Tableau Server 入門 ([Windows](https://help.tableau.com/current/server/zh-tw/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/get_started_server.htm))。企業 IT 管理員應該參閱 [Tableau Server 企業部署指南](https://help.tableau.com/current/guides/enterprise-deployment/zh-tw/edg_intro.htm)，其中會針對在參考架構下的企業案例提供規範性部署指引。參考架構會反映出業界標準的企業部署。我們已經針對參考架構進行測試，確認確實符合安全性、規模及效能基準各方面的法規，進而符合業界標準的最佳做法。

如需 Tableau Cloud 站台配置和管理，請造訪[管理站台](https://help.tableau.com/current/online/zh-tw/to_site_startup.htm)。

## 此區段的其他文章