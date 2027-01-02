---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef37a38268df47ea842dd991fcd1e0eb82158a387cc72084eeda05c7f393a300
title: 連接 Bridge 的資料來源流量
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/v0.0/online/zh-tw/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2da16cab8d870f0088c40e0870a24e2d314e8328fc406a5cff018e552e8cc507
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 連接 Bridge 的資料來源流量

連接 Bridge 的資料來源流量管理員檢視可讓網站管理員查看具有即時連線的資料來源的使用情況。此檢視可協助您確定使用量最大的資料來源以及較不常使用的資料來源。您可以藉由選取 Bridge 用戶端名稱、資料來源和時間範圍，來篩選您所檢視的資訊。

此檢視顯示過去 30 天內 Tableau Cloud 活動的快照。

![顯示過去 7 天內 Bridge 資料來源使用情況和使用者活動的儀表板。](/tableau/next/zh-tw/online/zh-tw/Img/adminview_bridge_datasources.png)

檢視頂端會顯示資料來源在指定時間範圍內（預設值為過去 7 天）的使用情況：

- 資料來源用量（按專案）是多少 — 此圖會根據您設定的篩選條件顯示按專案列出的資料來源總用量。將滑鼠暫留在標記上以檢視資料來源的使用次數。選取標記以根據所選取的內容更新檢視的其他部分。
- 資料來源總用量（按天）是多少 — 此圖基於設定的篩選條件顯示按天列出的資料來源總用量。將游標暫留在折線的一點上以查看計數。選取點以根據所選的內容更新檢視上的其他部分。

檢視底部的兩個橫條圖會顯示「最少交互」所篩選出的結果。這些橫條圖顯示使用量最大的資料來源，以及最經常使用資料來源的使用者。只會顯示交互計數大於或等於最小交互值的那些資料來源和使用者：

- 使用次數最多的是哪些資料來源 — 此圖列出使用次數最多的資料來源。與檢視的其他部分類似，資訊由篩選條件和您所選的任何內容限制。
- 誰最經常使用資料來源 — 此圖顯示資料來源使用頻率最高的使用者。篩選條件和您所選的任何內容都會影響這個項目。