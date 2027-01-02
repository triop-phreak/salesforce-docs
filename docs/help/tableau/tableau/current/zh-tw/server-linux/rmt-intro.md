---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed9f012fd126441eeb80c59a502a0b04d2f0150dc17a2034fcfc6e4c991752a8
title: 關於 Resource Monitoring Tool
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bec8eb927a0075acb60118dc5e7aead536fe33cc85c8d155fc95c2de561b5a2
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 關於 Tableau Resource Monitoring Tool

本文件提供 Tableau Resource Monitoring Tool 的概觀。

## 什麼是 Resource Monitoring Tool？

Resource Monitoring Tool 是可用於監視 Tableau Server 的運作狀況和效能的工具。它可從 Tableau Server 收集資料，以提供有關 Tableau Server 健康狀況的全面檢視。使用此工具，可以確定載入時間緩慢、擷取失敗和其他嚴重問題的原因。要使用 Resource Monitoring Tool，必須在伺服器上啟用 Advanced Management。有關 Advanced Management 詳情，請參閱[关于 Tableau Server 中的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-tw/itm_intro.htm)

Resource Monitoring Tool 有兩個主要元件：Resource Monitoring Tool 伺服器（RMT 伺服器）和代理程式。

- RMT 伺服器：可在此處整理來自 Tableau Server 的資料，並透過 Web 介面提供這些資料。還可以在此處設定、監視和分析 Tableau Server 的健康狀況和效能。
- 代理程式會在 Tableau 叢集中的每個節點上執行，藉此監視效能和活動。下圖可說明 Tableau Server 節點和 RMT 伺服器之間的互動情況。

![該圖說明了硬體指標、使用情況和效能指標及其相應的使用者友好名稱和資料結構從主伺服器到節點的傳輸。](/tableau/current/zh-tw/server-linux/zh-tw/Img/rmt-data-flows-linux.png)

## 此區段的其他文章