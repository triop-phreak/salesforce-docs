---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 770e644271e537959d6574348da6f8a24ff31b9f8c0cea82156ea2477b7281c3
title: 授權 資料管理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/zh-tw/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e9d283b547395e8e8fa8a48be7db3195f2d4257844f42ef70cfbb7f9eb21fba
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 授權 資料管理

**重要提示：**從 2024 年 9 月 16 日開始，進階管理將不再作為獨立的附加元件選項出售。資料管理功能僅在您先前已購買資料管理功能，或已購買以下特定授權版本後可用：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（適用於 Tableau Cloud），或 Tableau Enterprise 或 Tableau Server+（適用於 Tableau Server）。

資料管理 包含 Tableau Catalog、Tableau Prep Conductor、虛擬連線和資料原則。它包含在以下版本中。

- **Tableau Server：**Enterprise、Server+
- **Tableau Cloud：**Enterprise、Cloud+、Tableau+ Bundle

有關詳情，請聯絡您的客戶經理（或前往 Tableau [定價](https://www.tableau.com/zh-tw/pricing/teams-orgs)頁面）。

## Tableau Prep Conductor

購買 Enterprise、Cloud+ 或 Tableau+ Bundle 授權時，Prep Conductor 會在 Tableau Cloud 站台上自動啟用。有關詳細資訊，請參閱[在 Tableau Cloud 網站上啟用 Tableau Prep Conductor](https://help.tableau.com/current/online/zh-tw/prep_conductor_configure_online.htm)。

- 至少需要一個資源區塊，方可在 Tableau Cloud 中使用 Tableau Prep Conductor 。若要深入瞭解資源區塊，請參閱[資源區塊](https://help.tableau.com/current/online/zh-tw/to_resource_blocks.htm)。
- 資料管理 處於使用狀態並啟用後，您可以在 Tableau Server 或 Tableau Cloud 排程並監視流程。
- 移除或停用 資料管理 後，或 資料管理 已過期時，即會停用排程流程的功能。
- 如果您的 Tableau Server 或 Tableau Coud 授權仍處於使用狀態且有效，則可以使用 Tableau Server REST API 來下載流程。如需詳細資訊，請參閱 [流程方法](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm)。

## Tableau Catalog

購買 Enterprise、Cloud+ 或 Tableau+ Bundle 授權時，Catalog 會自動啟用。若您的站台是從 Standard 升級，站台管理員必須開啟 Catalog 一次。有關詳情，請參閱[啟用 Tableau Catalog](https://help.tableau.com/current/online/zh-tw/dm_catalog_enable.htm)。

當 資料管理 處於作用中狀態並啟用時，則可以使用 Tableau Catalog 來探索資料、管理資料資產、執行影響分析，並對用於 Tableau 內容的資料進行歷程追蹤。

資料管理 已移除、停用或授權過期時，會刪除 Catalog 特定的資訊，並移除對中繼資料 API 的存取權。

## 虛擬連線和資料原則

購買 Enterprise、Cloud+ 或 Tableau+ Bundle 授權時，虛擬連線和資料原則會在 Tableau Cloud 站台上自動啟用。

- 資料管理 處於活動狀態並已啟用時，可以使用虛擬連線來建立可共用資源，從而為資料提供集中存取點。還可以建立資料原則，讓您能夠使用集中的資料列層級安全性為使用者篩選資料。
- 資料管理 已移除、停用或授權過期後，資訊仍會保留在伺服器上，但不可存取。。
- 重新啟用 資料管理 後，資訊將在伺服器上還原並可存取。

## 此區段的其他文章