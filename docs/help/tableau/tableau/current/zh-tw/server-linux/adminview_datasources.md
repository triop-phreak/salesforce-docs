---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 175fc1172100a120efeadce72581a3271ed2153307709218e7e8999c826489d0
title: 到資料來源的流量
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4483b9715b961608208128002a11873eadbd6dcf1b17118649a8e32e71c6a41
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[跳至主要內容](#main-content)

# 到資料來源的流量

\[到資料來源的流量\] 檢視使您能夠查看 Tableau Server 安裝上資料來源的使用情況。這可幫助您確定使用量最大的資料來源以及較少使用的資料來源。可透過選取資料來源、對該資料來源執行的動作以及時間範圍來篩選看到的資訊。伺服器管理員可指定網站。

![折線圖顯示過去 7 天內資料來源每日的總使用量，1 月 30 日達到高峰 35。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_datasource.png)

檢視頂端的時間表顯示在指定時間範圍內（預設值為過去 7 天）資料來源的使用情況：

- 資料來源總用量（按天）是多少 — 此圖基於設定的篩選條件顯示按天列出的資料來源總用量。將滑鼠指標暫留在折線上以查看計數。選取點以根據所選的內容更新檢視上的其他部分。

檢視底部的兩個橫條圖顯示檢視頂端的 \[最少交互\] 篩選器所篩選出的結果。這些橫條圖顯示使用量最大的資料來源，以及最經常使用資料來源的使用者。只會顯示交互計數大於或等於最小交互值的那些資料來源和使用者：

- 使用次數最多的是哪些資料來源 — 此圖列出使用次數最多的資料來源。與檢視的其他部分類似，資訊由篩選條件和您所選的任何內容限制。
- 誰最經常使用資料來源 — 此圖顯示資料來源使用頻率最高的使用者。篩選條件和您所選的任何內容都會影響這個項目。