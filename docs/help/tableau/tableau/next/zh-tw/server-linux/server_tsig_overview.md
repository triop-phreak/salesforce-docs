---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9125859724f89e8894466593612a81ff47cc9759a6c8611d92f75997884b77a2
title: Tableau Server 獨立閘道
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/server_tsig_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/server_tsig_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80c552c00eba0cf6048671cf1d7a9b97a345d9979a90f2f0baf967195471a13b
description: Overview of Tableau Server Independent Gateway reverse proxy and load balancer.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Server 獨立閘道

本主題提供了 Tableau Server 獨立閘道的概觀。

獨立閘道是一個基於 Apache httpd 的反向 proxy 伺服器和負載平衡器。它使用與 Tableau Server 叢集內部的 Tableau Server 閘道進程相同的 Apache httpd 版本，但它適合部署在網路 DMZ 中。因為獨立閘道是 Tableau Server，由 TSM 管理，不需要單獨配置。

由其配置可完全了解可從外部存取的 Tableau Server 元件的拓撲結構，並會在叢集拓撲結構發生變化時進行更新。在簡單的獨立閘道安裝過程之後，使用 Tableau 服務管理員 (TSM) 配置項集中進行配置選擇。

透過這個功能，現在可以使用兩種方式設定 Tableau Server：

- 使用獨立安裝程式安裝 Tableau Server。任何反向 Proxy 都需要單獨安裝和管理。
- 安裝 Tableau Server 並將獨立閘道安裝為由管理的反向 proxy Tableau Server（版本 2022.1 及更新版本）。

## 為什麼要使用獨立閘道？

與安裝單獨的反向 Proxy 相比，使用獨立閘道具有以下好處：

- **完全支援：**獨立閘道是 Tableau Server 安裝的一部分，並且受到 Tableau 的完全支援。
- **Tableau Server 警告：**使用單獨的反向 Proxy 時，需要在 Tableau Server 的拓撲發生變化時對其進行更新。獨立閘道完全了解所有外部可調用的 Tableau Server 元件，並在這些變更時更新。

## 管理獨立閘道

### 授權管理

要使用獨立閘道，必須在 Tableau Server 中具有 Advanced Management 功能。在獨立閘道節點上沒有授權。有關詳情，請參閱[关于 Tableau Server 中的 Tableau Advanced Management](https://help.tableau.com/v0.0/server-linux/zh-tw/itm_intro.htm) 。若未啟用 Advanced Management 金鑰，或授權已過期，您將會看到下列行為：

- 若嘗試使用獨立閘道設定 Tableau Server，將會失敗。
- 如果已在使用獨立閘道，且 Advanced Management 授權已過期，伺服器將無法重新啟動。

### 備份與還原

使用獨立閘道進行備份或還原並不影響。Tableau Server 的備份或還原將不包括獨立閘道的任何資訊或配置。如果使用備份來建立新的 Tableau 安裝，則需要為新的 Tableau Server 安裝單獨安裝、配置和啟用獨立閘道。

### 高可用性注意事項

可以安裝多個獨立閘道執行個體，以在反向 Proxy 中提供強大的高可用性。如果有大量用戶端工作階段存取 Tableau，您可能還希望增加獨立閘道節點的數量。

所有節點必須執行相同的作業系統。有關更多資訊，請參閱[多節點伺服器的軟體要求](https://help.tableau.com/v0.0/server-linux/zh-tw/distrib_requ.htm#DistribPrereqOS)。

## 拓樸

使用獨立閘道配置 Tableau Server 時，不再需要設定和配置單獨的反向 Proxy。獨立閘道將作為外部服務出現在 TSM 狀態頁面上。

**注意：**即使安裝多個獨立閘道節點，CLI 上的狀態頁面和狀態輸出也只會顯示一個獨立閘道執行個體。

## 下一個

[使用獨立閘道安裝 Tableau Server](https://help.tableau.com/v0.0/server-linux/zh-tw/server_tsig_new_install.htm)

## 此區段的其他文章