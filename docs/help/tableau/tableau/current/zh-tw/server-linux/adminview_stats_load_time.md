---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d230f5b96aa6c0aab15867e44d30e530816e8bcf19babe203e6a584db79db70
title: 載入時間統計資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc52c9f8ec4945e45c29ad3bd0f9d27b80d19d388133988c103081133c6f5440
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[跳至主要內容](#main-content)

# 載入時間統計資料

\[載入時間統計資料\] 檢視顯示在伺服器效能方面哪些檢視開銷最大。可按檢視和時間範圍進行篩選。伺服器管理員可按網站進行篩選。也可以使用 \[載入時間\] 滑動篩選器根據以秒為單位的載入時間來限制檢視。載入時間適用於伺服器。根據您的用戶端瀏覽器和網路，實際載入時間可能略有不同。

\[平均載入時間\] 圖形根據您設定的篩選器顯示檢視的平均載入時間。將滑鼠暫留在某個點上可檢視詳細資料。選取線上的一個點以針對所選內容更新檢視的其餘部分：

![折線圖顯示過去一小時內檢視載入時間，而散點圖則可視覺化各檢視的載入時間。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_loadtime.png)

\[確切載入時間\] 檢視顯示所列檢視的確切載入時間。垂直線顯示每個檢視的平均載入時間。選取一個標記可檢視特定檢視載入執行個體的詳情：

![包含檢視清單及其載入時間的資料表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_load_time_exact.png)