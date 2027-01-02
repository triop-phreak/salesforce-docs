---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5637c902892245bac0c6cc688779a355d70a62f40872f148c1f0e4d59a1bc8b
title: Tableau 企業架構調查
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_enterprise_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_enterprise_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 073f1aeae956d049fe0e630aac7496ccaec7daa816a3966636e57617953979d7
description: Blueprint survey to help IT identify platforms and applications that will connect to Tableau.
---
[跳至主要內容](#main-content)

# Tableau 企業架構調查

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

企業架構調查可協助 IT 確定將哪些平台和應用程式連接到 Tableau。在產品評估期間，很可能已經考量有關如何將 Tableau 納入現有技術投資的一些問題，不過在整個企業內部署之前，仔細研究哪些人負責管理每個系統並協調在企業架構內完全整合 Tableau 所需的資源，會有所助益。即使您現在已經有部署，該調查也有助於您釐清不足之處或後續要整合的內容。如需詳細資訊，請參閱 [Tableau 部署](https://help.tableau.com/current/blueprint/zh-tw/bp_deployment.htm)。

針對相符的部署類型（Tableau Server、Tableau Cloud 或 CRM Analytics）收集以下有關您企業架構的資訊：

## Tableau Server

硬體

- 您將在哪裡部署 - 內部部署、公有雲或託管？
- 您的企業標準組建/規格是什麼？（核心、VM、RAM）
- 您的企業伺服器作業系統是什麼？

可用性

- Tableau Server 屬於任務關鍵性，需要高可用性嗎？
- 復原時間目標 (RTO) 是什麼？
- 復原點目標 (RPO) 是什麼？

安全性

- 您的企業驗證協定是什麼？(Active Directory、LDAP、SAML)
- 您與 Tableau Server 有關的服務帳戶的安全性政策是什麼？

網路

- 需要 SSL 嗎？
- 您對 http/https 上的閘道連接埠有什麼政策？
- 有任何連接埠限制嗎？
- 是否允許從伺服器存取網際網路？
- 使用者可以從外部存取伺服器嗎？

營運

- 您的企業軟體管理工具是什麼？（伺服器、用戶端、行動）
- 您的企業監控工具是什麼？（SCOM、Splunk 等等）
- 伺服器需要多少個環境？（開發、UAT、生產）
- 備份/還原有哪些過程？

授權

- 授權類型是什麼（角色型訂閱、核心、嵌入式）？
- 您是否將發送用戶端軟體金鑰或運用基於登入的授權管理來管理授權金鑰？
- 授權資產如何分配？
- 如何購買其他的授權？
- 有退款模式嗎？

用戶端軟體

- 如何部署用戶端軟體 - Desktop、Prep Builder？
- 如何升級用戶端軟體 - Desktop、Prep Builder？

行動裝置

- 哪些人是行動分析的受眾，主要的使用者情境有什麼？
- 使用者在哪些地點時會需要資料？（在辦公室、現場、家庭辦公室）
- 如果使用者不在同一個網路上，他們要如何存取 Tableau Server？
- 在未連線到網際網路或網路的情況下，使用者是否需要離線存取資料？
- 使用者會使用公司擁有的裝置、個人裝置 (BYOD)，還是兩者？
- 您支援哪些行動裝置類型（手機、平板電腦）？
- 您支援哪些行動裝置作業系統？
- 資料敏感程度為何？

分析服務

- 您將整合外部服務 (R Server、Python、MATLAB、WMS) 嗎？

自動化和可擴展性

- 自動化和自訂有哪些要求？（需要 API）

資料

- 哪些資料庫技術（內部部署和雲端）是資料來源？
- 將使用哪些檔案型資料來源？（網路資料夾存取）
- 資料庫服務帳戶和使用者帳戶有哪些安全性政策？
- 資料安全性有哪些分類？（秘密、機密、內部、公開等等）
- 您是否有僅限於某個地理區域的資料？
- 是否有外部和/或政府法規需要遵循？
- 有列層級安全性要求嗎？

## Tableau Cloud

安全性

- 您的首選驗證協定是什麼？(SAML、Google、TableauID)
- 您是否使用雲端 SSO 服務供應商 (Azure AD、AD FS、OneLogin、PingOne、Okta、Salesforce)？
- 您如何執行使用者和群組設定？（Cloud SSO、REST API、手動）
- 您對於服務帳戶訂定什麼安全性政策？(資料來源、Tableau Bridge)

網路

- 資料來源連線是否需要 SSL？（Tableau Cloud 預設使用 SSL）
- 您對 http/https 上的閘道連接埠有什麼政策？
- 有任何連接埠限制嗎？
- 是否允許從內部伺服器存取網際網路？

授權

- 您將發送用戶端軟體金鑰還是運用基於登入的授權管理來管理授權金鑰？
- 授權資產如何分配？
- 如何購買其他的授權？
- 有退回模式嗎？

用戶端軟體

- 如何部署用戶端軟體 - Desktop、Prep Builder？（手動、無訊息、自助服務）
- 用戶端軟體將如何更新？（手動、無訊息、自助服務）
- Tableau Bridge 將如何予以部署和管理？（如果需要，建議使用集中式）

雲端應用整合

- 品牌和自訂有哪些要求？
- API 自動化有哪些要求？
- 您的站台監控需求為何？（trust.tableau.com、站台狀態管理員檢視、管理員洞察中的自訂報告）

行動裝置

- 您的行動裝置管理解決方案是什麼？
- 哪些人是行動分析的受眾，主要的使用者情境有什麼？
- 使用者在哪些地點時會需要資料？在現場、是家庭辦公室，還是兩者？
- 在未連線到網際網路或網路的情況下，使用者是否需要離線存取資料？
- 使用者會使用公司擁有的裝置、個人裝置 (BYOD)，還是兩者？
- 您支援哪些行動裝置類型（手機、平板電腦）？
- 您支援哪些行動裝置作業系統？

資料

- 將存取的雲端資料來源是什麼？
- 將存取的本地資料來源是什麼？（資料庫、虛擬私人環境、應用程式、檔案）
- 是否會使用 Tableau Bridge 將資料移動到 Tableau Cloud 中？
- 資料庫服務帳戶和使用者帳戶有哪些安全性政策？
- 是否會內嵌認證？認證是服務帳戶還是資料負責人帳戶？
- 對於處理內部資料，貴組織需要什麼資料安全性措施、考量和/或公司政策？
- 是否有外部和/或政府法規需要遵循？
- 是否有需要在地理區域中儲存的任何資料（銷售區域、地理資料儲存限制等等）？
- 有列層級安全性要求嗎？

## CRM Analytics

安全性

- 是否已將所有 CRM Analytics 使用者新增到 Salesforce 組織？
- 您是否規劃實施任何與 Salesforce 有關的安全性功能，例如 SSO 或兩驗證步驟？
- 您如何執行使用者和群組設定？（Cloud SSO、REST API、手動）
- 您為本機資料建立連接器和/或運用 ETL 工具的安全性政策是什麼？

網路

- 資料來源連接（連接器）是否需要任何特定的安全性？
- 是否需要將任何 IP 位址新增到允許存取清單？

授權

- 您將如何佈建和啟用授權 (PSL)？
- 您是否有任何 CRM Analytics 社群特定的授權？
- 如何購買其他的授權？
- 您是否需要計畫未來購買額外的資料列？
- 雲端應用整合
- 品牌和自訂有哪些要求？
- API 自動化有哪些要求？
- 您是否規劃使用 Predictions API 對 Salesforce 之外的資料進行評分？
- 您的資料監控需求是什麼（trust.salesforce.com、Data Manager 下的工作、通知和警示、自訂儀表板）？

行動裝置

- 您的行動裝置管理解決方案是什麼？
- 哪些人是行動分析的受眾，主要的使用者情境有什麼？
- 使用者在哪些地點時會需要資料？在現場、是家庭辦公室，還是兩者？
- 在未連線到網際網路或網路的情況下，使用者是否需要離線存取資料？
- 使用者會使用公司擁有的裝置、個人裝置 (BYOD)，還是兩者？
- 您支援哪些行動裝置類型（手機、平板電腦）？
- 您支援哪些行動裝置作業系統？
- 品牌和自訂有哪些要求？
- API 自動化有哪些要求？
- 您是否規劃使用 Predictions API 對 Salesforce 之外的資料進行評分？
- 您的資料監控需求是什麼（trust.salesforce.com、Data Manager 下的工作、通知和警示、自訂儀表板）？

資料

- 將存取的雲端資料來源是什麼？
- 將存取哪些本機資料來源以及如何存取（ETL 工具、API 等等）？
- 您將使用哪些同步政策（增量或完全重新整理、篩選條件、單一或多個本地組織連接或即時連接器）？
- 資料庫服務帳戶和使用者帳戶有哪些安全性政策？
- 重新整理速率和協調規定是什麼？
- 連接器的認證是服務帳戶還是資料負責人帳戶？
- 您是否有任何快照要求（儲存歷史資料）以及預期的數量與提供的可用列數是多少？
- 您將如何規劃資料量（資料集中的記錄數）監控和清理？
- 對於處理內部資料，貴組織需要什麼資料安全性措施、考量和/或公司政策？
- 是否有外部和/或政府法規需要遵循？
- 是否有需要在地理區域中儲存的任何資料（銷售區域、地理資料儲存限制等等）？
- 有列層級安全性要求嗎？