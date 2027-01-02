---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47317623a3394592640ae03071ca6da96a7ca808c8a22085985f7424d5c856ec
title: 到檢視的流量
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e8095c45cccd70ecb7f4c8a324ea42c52672b6727165b95bca06c762946c54e
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[跳至主要內容](#main-content)

# 到檢視的流量

\[到檢視的流量\] 檢視使您能夠查看有多少使用者流量進入了檢視。

可透過選取檢視、工作簿和時間範圍來篩選顯示的資訊以及資訊所在的時間範圍。伺服器管理員可指定網站。

![兩個折線圖按日期和時間顯示兩個不同使用者的總檢視計數。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_user_traffic_views.png)

檢視頂端的時間表顯示在指定時間範圍內（預設值為過去 7 天）檢視的使用情況：

- 檢視總計數(按天)是多少 — 此圖基於設定的篩選器顯示按天列出的檢視總計數。將滑鼠指標暫留在折線的一個點上以查看檢視計數。選取點以根據所選的內容更新檢視上的其他部分。
- 檢視總計數(按時間)是多少 — 此圖按一天中的時間顯示檢視計數。篩選器和任何所選內容影響此圖形。

檢視底部的兩個橫條圖顯示檢視頂端的 \[最小檢視計數\] 篩選器所篩選出的結果。這些橫條圖顯示最經常存取的檢視以及最經常存取檢視的使用者。只會顯示計數大於或等於最小檢視計數值的那些檢視和使用者：

- 查看次數最多的是哪些檢視 — 此圖列出最經常存取的檢視。與檢視的其他部分類似，資訊由篩選條件和您所選的任何內容限制。
- 誰最經常存取檢視 — 此圖顯示最常存取檢視的使用者，由篩選器和您選取的任何內容限制。