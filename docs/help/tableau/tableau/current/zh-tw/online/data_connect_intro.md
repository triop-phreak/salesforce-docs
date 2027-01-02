---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6df998abb55d4c5222da1c0f6b6d4cd821ec7a33787223961ce07aa7405ee20
title: 針對私人網路資料的 Data Connect
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/zh-tw/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f9753a3da15b2b7c18e2b942fc331f1a67f38c683c12cbcb2273e935a5436dd
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 針對私人網路資料的 Data Connect

自 2025 年 9 月起，Tableau Data Connect 不再可用於新部署。我們建議現有客戶將其 Data Connect 部署移轉到[私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-tw/data_fresh_sync_section.htm)。Data Connect 將在未來淘汰。

Data Connect 是一項付費訂閱服務，可供 Tableau Cloud Enterprise 和 Tableau + 客戶使用。購買 Data Connect 後，站台管理員就能夠在 Tableau Cloud 的設定頁面中設定該服務。

Tableau Bridge 可提供一種方法來存取位於公司防火牆後面或鎖定在虛擬私人雲端內的私人網路資料。與 Tableau Cloud 建立連線後，Bridge 會在請求到達時查詢您的本機資料，並將私人結果傳回 Tableau Cloud。

與 Tableau Bridge 類似，Data Connect 提供對私人網路資料的存取權，但提供遠端管理、監視和簡化的解決方案來連線到內部部署資料。

![Data Connect 環境的各種元件以及管理這些元件的責任。](/tableau/current/zh-tw/online/zh-tw/Img/data_connect-security_656x447.png)

Data Connect 作為共用責任模型運作。使用此模型，您可以提供計算資源，這些資源由在您的環境中託管的 Data Connect Kubernetes 叢集組成，Tableau 負責管理該叢集。Tableau 可透過遠端管理、監視和維護 Kubernetes 叢集來減少管理開銷。Tableau 能夠執行補救動作以實現持續可用性，因此無需監視流量和連線狀態。此外，為了減少延遲並降低網路擁塞，Data Connect 可讓您確定最能滿足您的效能要求的資料中心、邊緣位置和環境。

## 此區段的其他文章