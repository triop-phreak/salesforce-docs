---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: b38bd53403943b1a9b506df63787d7a6c55ea75e108a9e419209ac5afa499407
title: 開始使用整合決策指南
collection: architect
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/architect/current/zh-tw/decision-guides/guides/get-started-integration-decision-guides.md
canonical_url: https://architect.salesforce.com/docs/architect/zh-tw/decision-guides/guide/get-started-integration-decision-guides.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: 14c8776e9f89b6d05a2b9398cca04cfb6c27966e87abf4b34f47299afe9ca8ac
products:
  - 決策指南
  - Architect Site Content Repo
---
# 開始使用整合決策指南

本節提供為 Salesforce 選擇正確資料整合工具和方法的實際指引。它涵蓋輸出整合、輸入整合和跨組織案例,協助結構設計師設計和實作資料層整合以平衡效能、可維護性和成本。

---

## 與 Salesforce 的資料整合

[資料與 Salesforce 整合](https://architect.salesforce.com/docs/architect/zh-tw/decision-guides/guide/data-integration)提供 Salesforce 資料整合工具和最佳作法的全方位概觀:

- **整合工具橫向**:Salesforce 資料整合工具的概觀,包括低程式碼、混合式和專業程式碼選項,以及針對特定使用個案選取正確工具的指引。
- **輸出整合**:將資料從 Salesforce 傳送至外部系統的方法,包括 Change 資料擷取、External Services、Heroku Connect、OmniStudio 整合程序、Salesforce Connect、MuleSoft Anypoint 和自訂 Apex 解決方案。
- **輸入整合**:將外部資料帶入 Salesforce 的方法,以及資料複製與虛擬化的指引,以及每個工具的使用時機。
- **跨組織整合**:在 Salesforce 組織之間共用資料的建議方法,包括 MuleSoft Anypoint、Heroku Connect、原生 Salesforce API、使用跨組織轉接器變更 資料擷取 和 Salesforce Connect包括取代舊版 Salesforce 到 Salesforce 實作的指引。
- **決策架構**:選取整合工具的關鍵考量事項,例如現有工具和橫向、資料流程需求 (時間、方向性、預期的使用者體驗)、實作複雜性、可維護性、資料量和平台限制。

讓結構設計師可以為每個案例選擇正確的整合工具和模式,減少不必要的資料複製、利用現有的 ESB/ETL 解決方案,並確保符合企業結構原則的可調整且可維護整合。
