---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba343d176aa38274eed2c9cafd9e8c3d703b91f31bdea0a0bd81047bd57c48da
title: 所有使用者的動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05d32bf008e3bb66e46c0e02c7045b37d0ab169f6575d9d7ebdc9fc558171642
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[跳至主要內容](#main-content)

# 所有使用者的動作

「所有使用者的動作」檢視使您能深入瞭解您的 Tableau Server 安裝的使用情況。可按動作和時間範圍來篩選檢視。伺服器管理員可按網站進行篩選。「使用者總數」計數顯示執行了動作的使用者的數量。此值不受任何篩選影響。「作用中使用者」計數顯示執行了所選動作之一的作用中使用者的數量。

![折線圖顯示 7 天內使用者在伺服器上執行的動作。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_user_access.png)

多達三組單獨的時間表顯示使用者在指定時間範圍內（預設值為過去 7 天）使用 Tableau Server 的情況。如果沒有為特定群組選取動作，則該群組不顯示。可能的群組包括：

- 存取和交互 — 此圖顯示登入活動、檢視存取和資料來源使用。
- 發布和下載 — 此圖顯示流程、工作簿和資料來源的發布和下載情形。
- 訂閱 — 此圖顯示針對工作簿和檢視傳送的訂閱電子郵件計數。它也會顯示流程的執行次數。

使用底部的圖例來檢視顯示的動作的子集。按一下單個動作以反白顯示動作的線條，或在多個動作上 **Ctrl+ 按一下**以反白顯示多項內容。若要清除選取並顯示所有選取的動作，請按一下圖例中的任何動作。