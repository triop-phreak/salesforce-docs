---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 814d657dea86e2168c78a5f5cf737a58ab726b8361654f5025670a915b2daacc
title: 私人連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/zh-tw/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8b46f2d3ec035c41eecf14638b11bc90f0d8d141aee94fe8efcc33a611403e4
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 私人連線

私人連線使用 AWS PrivateLink 在網路環境和 Tableau Cloud 之間提供安全的私人專用連線。透過完全在私人位址空間上路由流量，您的資料永遠不會周遊公共網際網路。這種網路隔離有助於滿足嚴格的安全性政策和合規性法規，例如 GDPR、HIPAA 和 CCPA。

## 出站私人連線

出站私人連線可讓使用者安全地從 Tableau Cloud 連線到雲端託管的資料提供者。它限製到私人網路的資料流量，並且可以透過消除對 Tableau Bridge 等其他工具的需求來簡化結構。建立後，Creator 只需像使用標準資料庫連線一樣使用特殊連線位址。

有關詳情，請參閱[出站私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_setup_overview.htm)。

## 入站私人連線

入站私人連線可保護從組織網路流向 Tableau Cloud 的流量的安全性。它支援透過私人連線的標準互動，包括 Web 瀏覽器存取、Tableau Desktop 發佈、Tableau Bridge 連線和 API 呼叫。這會將您的分析資料、使用者工作階段和登入頁面與公共 Web 完全隔離。

有關詳情，請參閱[入站私人連線](https://help.tableau.com/current/online/zh-tw/private_connect_inbound.htm)。

## 此區段的其他文章