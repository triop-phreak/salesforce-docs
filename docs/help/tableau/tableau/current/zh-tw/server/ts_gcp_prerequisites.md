---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6886c7259f6a2c76069cf006dab98023e8b6b1124fc0c200ceb0a89454e06bbf
title: 事前準備：
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_gcp_prerequisites.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_gcp_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d75ba8213d6c42457d2b7106e5c73db3804fd76184a7a536860869e6a1fc829
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 事前準備：

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

若要在 Google 雲端平台上使用 Tableau Server，您將需要：

- 一個 Google 雲端平台帳戶。如果您沒有帳戶，請[註冊新帳戶](https://cloud.google.com/contact/)。
- Tableau Server 授權。
    
    - 對於獨立 Tableau Server 部署，您必須[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)以獲取產品金鑰。
    - 若是基於叢集的部署，您需要以使用者為基礎的授權（其涵蓋 Tableau Server 的所有授權使用者）、核心授權（至少 16 個核心）或 Tableau Server 訂閱授權。若要取得產品金鑰，請[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)。
    
    有關 Tableau Server 授權選項的詳情，請參閱[授權概觀](https://help.tableau.com/current/server/zh-tw/license_server_overview.htm)。