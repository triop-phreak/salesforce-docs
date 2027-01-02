---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9739b199524ff2757de650e77e5419a6add11de65f6218bb7df5efed36026288
title: Tableau Bridge 部署
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_tableau_bridge.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_tableau_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 390db30c27096d1ac9b817746a34b121abd0f3cdee1fe81e47dba1fb39196377
description: Blueprint guidance on deploying Tableau Bridge to connect Tableau Cloud to private data, with management models.
---
[跳至主要內容](#main-content)

# Tableau Bridge 部署

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

注意：此主題僅適用於 Tableau Cloud。

大多數公司都有混合資料架構，並有資料在公有雲端環境（即 AWS Redshift、Snowflake、Google BiqQuery、Azure Synapse 等）、企業內部環境（即 SQL Servers、Oracle、Files）和私有雲端環境 (VPC) 中。Tableau Bridge 能將您的私有資料變成可使用且最新的資料，並可在 Tableau Cloud 中分析。Tableau Bridge 是在您網路內機器上執行的用戶端軟體，無論是在完全的內部部署還是在虛擬私有雲中都可以。

Tableau Bridge 是獨立的軟體，不需要額外的費用，可與 Tableau Cloud 搭配使用。它是精簡的用戶端，您可以將其安裝在防火牆後面，進行內部部署資料和 Tableau Cloud 之間的連線。透過外向加密連線，精簡用戶端會與 Tableau Cloud 協作，使連線到內部部署資料的資料來源保持最新狀態，這是 Tableau Cloud 無法直接達成的功能。

Bridge 的設計是為了向上擴充和向外擴充。在大多數情況下，您將擁有組織中多個客戶或客戶集區的設置和管理。每個 Bridge 都可以執行多個即時查詢，並同時執行多個擷取重新整理。

## 管理模式

雖然在您的組織中設置和管理 Bridge 沒有任何限制，但您的 Bridge 部署很可能會是兩種標準管理模式的其中一種。您所使用的管理模式，視您的 Bridge 部署需要支援的內部資料類型而定。

在大多數情況下，我們建議客戶使用集中式模型來管理 Tableau Bridge。

- 集中式模型代表用戶端會以集區化資源運作，並且將使用情況分散，而且具有負載平衡。這可讓客戶輕鬆擴充 Bridge 的使用。
- 如果客戶的資料來源跨越多個網路區段並且通訊受限，則最好使用混合管理模式，因為您需要在每個網路區段中部署 Bridge，才能與 Tableau Cloud 直接通訊。

## 集中式管理

集中管理模式支援用戶端的集區化，並經過最佳化以保持關聯式資料處於最新狀態。已配置用戶端集區化時，您就可以在可用用戶端同時進行即時查詢和重新整理作業。

例如，如果您有 20 個重新整理作業，並且有 5 個正在執行和可用的用戶端，則可預計系統會分配每個用戶端執行 4 個重新整理作業。

使用此模式表示：

- 身為站台管理員，您可以視需要設定和移除 Bridge 用戶端。
- 對於資料來源擁有者來說，這代表他們可以：
    - 擁有不中斷的發行工作流程，可檢測流程是否需要 Bridge。
    - 直接從 Tableau Cloud 編輯或更新資料庫認證。
- 直接從 Tableau Cloud 使用建議排程來排定重新整理。
- 對於檔案資料，集中管理會提供對整個組織中可用資料的存取權限（如網路共用中的檔案）。如果檔案僅在特定機器上可用，請參閱以下部分。

## 混合管理

如果要使用 Bridge 針對連線到網路中可用資料的資料來源和僅在單一機器上可用的檔案資料加快連線速度，則您需要採用混合管理模式。使用此模式，除了集中管理模式的好處外，您還必須單獨管理「已命名」或指定的用戶端來支援一些檔案資料。

使用此模式表示：

- 排程重新整理時，連線到檔案資料的資料來源必須指派給特定用戶端。排定重新整理時，只有資料來源擁有者在相同 Tableau Cloud 帳戶下登入到用戶端時，才會顯示用戶端。
- 對於連線到檔案資料的資料來源，一次只能進行一項重新整理作業。如果您需要同時進行多個重新整理作業，請考慮指定額外的「已命名」用戶端以支援更高的輸送量。
- 如果您身為站台管理員，想要保持用戶端的擁有權，您還必須擁有分配給指定用戶端的資料來源。

部署 Tableau Bridge 的主要考量因素：

- 當您身為站台管理員在規劃部署時，重要的是要知道您的使用者正連線到什麼資料，他們使用的連線類型，以及這些連線類型如何影響資料來源的管理方式。如需詳細資訊，請參閱「與 Tableau Bridge 的連線」主題。
- 瞭解執行 Bridge 的虛擬環境硬體指導方針。如需詳細資訊，請參閱「Tableau Bridge 的建議硬體」主題。
- 若要使用最新的安全功能和功能更新，請務必從 Tableau Bridge 發佈頁面安裝 Bridge 用戶端的最新版本。有關詳情，請參閱安裝 Bridge 主題。
- 安裝和設置 Bridge 很簡單。但是，在繼續部署之前，您必須採取一些額外的步驟。如需詳細資訊，請參閱「部署 Bridge」主題。
- 使用並行容量來確定要為您的組織部署的 Tableau Bridge 的數量。我們建議您的最佳做法是，設置超出您需求的額外 Tableau Bridge，以防某個 Bridge 或虛擬機器發生意外故障。如需詳細資訊，請參閱「集區化容量」主題。

如需詳細資訊，請參閱：

- [Tableau Bridge 首頁](https://help.tableau.com/current/online/zh-tw/data_fresh_sync_section.htm)
- [開始使用 Tableau Bridge](https://help.tableau.com/current/online/zh-tw/qs_refresh_local_data.htm)
- [規劃您的 Bridge 部署](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm)
- [與 Tableau Bridge 的連線](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)
- [Tableau Bridge 安全性](https://help.tableau.com/current/online/zh-tw/to_bridge_security.htm)