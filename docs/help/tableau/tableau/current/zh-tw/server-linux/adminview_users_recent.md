---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dcc34e0b487bba9993e0cdeb72ee845eed246ce57ac5fcb7686cd62dce8fca6
title: 最近使用者的動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7874346d81a554c1e1ff747fb609933b2b3d9812102eae2baa0cb74943cd23fb
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[跳至主要內容](#main-content)

# 最近使用者的動作

\[最近使用者的動作\] 檢視顯示過去 24 小時哪些已登入使用者在 Tableau Server 上處於活動狀態。如果需要執行某種維護活動並且想要知道此活動將影響哪些使用者，以及這些使用者在 Tableau Server 上執行的操作，則此檢視非常有用。

檢視顯示當前登入到 Tableau Server 的 \[活動\] 、 \[最近活動\] 和 \[空閒\] 使用者。對於此檢視，活動使用者是指在最近 5 分鐘執行了動作的使用者，最近活動使用者是指在 30 分鐘內執行了動作的使用者，空閒使用者是指在超過 30 分鐘以前執行了動作的使用者。動作顯示在檢視的下半部分中。

![含兩個部分的資料表。第一部分包含使用者清單、其關聯的站台名稱以及其上次活動的時間。第二部分顯示使用者動作隨時間變化的散點圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_recentuser.png)

選取一個使用者以僅檢視該使用者最近執行的動作。將滑鼠暫留在某個動作上可檢視該動作的詳情。

![工具提示顯示使用者上次執行的動作類型以及發生時間。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_user_recent01.png)