---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62a1b25595a91dd2f29352f75268075d426cc8d14d18bab3cafe354fa36b479a
title: Google 雲端平台上的 Tableau Server 拓撲
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 362dad124340b94144f3c64be22531a8f08856c42cc08e205bad0dd672785035
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# Google 雲端平台上的 Tableau Server 拓撲

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

在 Google 雲端平台上部署 Tableau Server 時，您可以選取 Tableau Desktop 和 Tableau Server 在 Google 計算引擎 (GCE) 虛擬機器 (VM) 上的集成程度和深度。您可以使用 Tableau Desktop 及其從資料來源中擷取資料的能力來充當資料和 Tableau Server 之間的紐帶。根據您的需求，或者如果您的 Google 雲端平台中已經有大量資料，您可能會改為選取將全部 Google 雲端平台服務與 Tableau Server 搭配使用。下圖顯示了與 Tableau Desktop 和 Tableau Server 的資料來源整合。

![透過 Tableau Desktop 和基於雲端的虛擬機器從原始資料到使用者存取的資料轉換流程圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tableau_cloud_topology.png)

在下圖中，您的所有資料都託管在 Google 雲端平台上。您可以分析以安全、可擴展的方式管理的結構化和非結構化資料。您可以利用僅位於 Google 雲端平台上的資料、位於 Google 雲端平台外部的非託管資料或者兩者的組合。這種靈活性可以大大改善組織為內部部署資料向雲端的移轉提供支援的能力，因為兩種資料可受到平等的支援。

![演示使用來自 Google 的資料進行資料收集、儲存、分析和視覺化過程的圖示](/tableau/current/zh-tw/server-linux/zh-tw/Img/tableau_google_data_sources.png)