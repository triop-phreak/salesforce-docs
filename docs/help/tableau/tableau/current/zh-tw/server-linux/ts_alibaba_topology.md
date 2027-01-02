---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64ac7e81805a822668936ce7731e98648ddf99007ce4b95795b4185719103830
title: 阿里雲上的 Tableau Server 拓撲
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_alibaba_topology.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45b560fa73d730c67ce2013989a3e89ed2cd9097d79292ff929dff787edcd0a4
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 阿里雲上的 Tableau Server 拓撲

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

在阿里雲上部署 Tableau Server 時，您可以選擇 Tableau Desktop 和 Tableau Server 在阿里雲 Elastic Compute Service (ECS) 執行個體上的整合程度和深度。您可以使用 Tableau Desktop 及其從資料來源中擷取資料的能力，充當資料和 Tableau Server 之間的紐帶。視您的需求而定，或者如果您的阿里雲中已經有大量資料，或許可改為選擇將所有阿里雲服務與 Tableau Server 結合使用。與 Tableau Desktop 和 Tableau Server 的資料來源整合如下圖所示。

![透過 Tableau Desktop 和基於雲端的虛擬機器從原始資料到使用者存取的資料轉換流程圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tableau_cloud_topology.png)

下圖中，您的所有資料都託管在阿里雲上。您可以分析以安全可擴展的方式所管理的結構化和非結構化資料。舉凡僅位於阿里雲上的資料、位於阿里雲外部的非託管資料，或者兩者的組合，都能為您所用。這種使用彈性可以大幅改善組織將內部部署資料向雲端移轉的支援能力，因為兩種資料都可受到同等程度的支援。

![演示阿里雲資料的資料收集、儲存、分析和視覺化流程的圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tableau_alibaba_data_sources.png)