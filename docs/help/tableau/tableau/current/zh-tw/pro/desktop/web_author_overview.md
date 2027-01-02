---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f759bc0e27b0c31f2100a73fc51eb22aea94ca347afc2b3a2d4f46c423c7b5ea
title: 我可以使用 Tableau 站台做什麼？
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/web_author_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/web_author_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34cfc108f03df1cb5bf6232ccf7242c71b1eef9d9919f962f8bdda2c281ddbe4
description: Understand what you can do with a Tableau site on Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 我可以使用 Tableau 站台做什麼？

您的 Tableau 網站是 Web 上的一個私有工作區，您可以在其中共用資料見解並與您的同事協作。利用特定存取層級，您可以直接在 Web 上連線到資料並建立工作簿，或者連線到在 Tableau Desktop 中生成的資料來源和工作簿。網站角色設定可在 Tableau 網站中執行的動作。

## 什麼是網站？

Tableau 網站是您的團隊發佈資料來源和工作簿相互分享的地方。

用 Tableau 的話說，我們使用網站來表示使用者、組以及與任何其他網站隔離的內容（工作簿、資料來源）的集合（使用者、組和內容的集合）。

作為網站使用者，您也許能夠登入到一個網站，或者也許能夠登入到多個網站，具體情況取決於管理員為您授予的存取權限。登入之後，您可以看到自己有權存取的專案和內容。

## 我的站台如何與 Tableau Desktop 搭配運作？

Tableau Desktop 和您的 Tableau 網站是為協同工作而構造的。在 Tableau Desktop 中，您可以連線到資料並構建工作簿、故事和儀表板。在希望與其他人共用見解時，您可以將工作簿和資料來源發佈到您的 Tableau 網站。

在 Tableau 網站中，可以檢視、編輯這些已發佈的檢視，並與之進行互動。還可以使用 Tableau 網站查找和編輯 Tableau Desktop 中的工作簿。

## 我可以在 Web 上執行什麼操作？

網站角色和內容權限決定可在 Web 版 Tableau 上查看的內容和執行的動作。從 2018.1 開始，Tableau 網站角色可以為 Creator、Explorer 或 Viewer。有關每個網站角色的深入詳細資訊，請參閱 [Tableau 定價](https://www.tableau.com/zh-tw/pricing)上的功能網格。

**不確定自己的網站角色**？若要進行檢查，請選取網站右上角帶有您的姓名首字母縮寫或個人資料影像的圖示，並選取 \[**我的帳戶設定**\] 。\[**網站角色**\] 指明您是 Creator、Explorer 還是 Viewer。

通常：

**Creator 能夠：**

- 在瀏覽器中建立新的資料連線
- 上傳工作簿（.twb 和 .twbx 檔案）
- 從瀏覽器或 Tableau Desktop 中構建和發佈資料來源及工作簿
- 在瀏覽器或 Tableau Desktop 中開啟和編輯已發佈的工作簿
- 建立新的資料流程，並編輯現有的流程
- 使用儀表板樣板（僅適用於 Tableau Cloud）
- Explorer 和 Viewer（查看者）可執行的所有其他操作

**Explorer\* 能夠：**

- 連線到網站上的已發佈資料來源來建立新工作簿
- 在個人空間中儲存新工作簿
- 下載個人空間中的工作簿或其他內容，包括資料。
- 編輯和分析已發佈工作簿中的資料（「儲存」和「另存新檔」選項因權限而異。若另存新檔可用，則可以將工作簿儲存在個人空間中。）
- 建立資料警示
- 為他人建立訂閱
- Viewer（查看者）可執行的所有操作

\*使用者層級 \[Explorer（可發佈）\] 是一種 Explorer，該使用者可將新內容從 Tableau Desktop 發佈到網站，並依據現有的已發佈資料來源建立和發佈新內容，但無法連線到外部資料或建立新資料來源。

**Viewer（查看者）能夠：**

- 建立自訂檢視，並查看其他人建立的已發佈和自訂檢視
- 使用篩選器和圖例、排序以及工具提示瀏覽檢視中的資料
- 共用內容、為內容新增注釋以及下載內容（選項因使用權限而異）

有關詳情，請參閱[我可以使用 Tableau Web 檢視做些什麼？](https://help.tableau.com/current/pro/desktop/zh-tw/viewer_tut.htm)