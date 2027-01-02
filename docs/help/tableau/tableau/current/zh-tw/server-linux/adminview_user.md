---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9333121fc7d8301c43adda2c4c847fd4f4d8d99dabf20c5c1f5f3f056ec98d73
title: 特定使用者的動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a20df442abae31ba4b3fa31ffe9f44d8cb959f5bf971f601f14db942ef1a24f
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[跳至主要內容](#main-content)

# 特定使用者的動作

「特定使用者的動作」檢視使您能深入瞭解單獨的使用者在 Tableau Server 安裝中的工作情況。可按使用者名、動作和時間範圍來篩選檢視。多網站安裝上的伺服器管理員可按網站進行篩選。

![視覺效果顯示使用者在過去一周的伺服器動作，每行顯示一種類型，包括存取和互動、發佈與下載以及訂閱。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_user_specific.png)

多達三個單獨的時間表群組顯示所選使用者在指定時間範圍內（預設值為過去 7 天）使用 Tableau Server 的情況。如果沒有為特定群組選取動作，或者未執行任何動作，則該群組不顯示。可能的群組包括：

- 存取和交互 — 此圖顯示登入活動、檢視存取和資料來源使用。這表示按照所選取的使用者與資料來源進行的任何整合，包含由該使用者所排程的擷取重新整理，或者使用者存取與該資料來源建立關連的工作簿。
- 發布和下載 — 此圖顯示流程、工作簿和資料來源的發布和下載情形。
- 訂閱 — 此圖顯示針對工作簿和檢視傳送的訂閱電子郵件計數。它也會顯示流程的執行次數。

檢視底部的橫條圖顯示所選使用者正在使用哪些項。

使用底部的圖例來檢視顯示的動作的子集。按一下單個動作以反白顯示動作的線條，或在多個動作上 **Ctrl+ 按一下**以反白顯示多項內容。若要清除選取並顯示所有選取的動作，請按一下圖例中的任何動作。