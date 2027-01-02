---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b19d9d31069c69ab9931c675055b275bc432c2c07a966e6968fc94e01de4eba1
title: 載入時間統計資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server/zh-tw/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1385570cc043143b2320b6ce5e0df31b991b105e02fe00fc0e54ae31f878c394
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[跳至主要內容](#main-content)

# 載入時間統計資料

\[載入時間統計資料\] 檢視顯示在伺服器效能方面哪些檢視開銷最大。可按檢視和時間範圍進行篩選。伺服器管理員可按網站進行篩選。也可以使用 \[載入時間\] 滑動篩選器根據以秒為單位的載入時間來限制檢視。載入時間適用於伺服器。根據您的用戶端瀏覽器和網路，實際載入時間可能略有不同。

\[平均載入時間\] 圖形根據您設定的篩選器顯示檢視的平均載入時間。將滑鼠暫留在某個點上可檢視詳細資料。選取線上的一個點以針對所選內容更新檢視的其餘部分：

![折線圖顯示過去一小時內檢視載入時間，而散點圖則可視覺化各檢視的載入時間。](/tableau/current/zh-tw/server/zh-tw/Img/adminview_loadtime.png)

\[確切載入時間\] 檢視顯示所列檢視的確切載入時間。垂直線顯示每個檢視的平均載入時間。選取一個標記可檢視特定檢視載入執行個體的詳情：

![包含檢視清單及其載入時間的資料表。](/tableau/current/zh-tw/server/zh-tw/Img/adminview_load_time_exact.png)