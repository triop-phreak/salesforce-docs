---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfcef03d4cfc215ad80731f98920fd2e077d758724afebb8319c1fd976a5ac77
title: 非資料擷取背景工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d46017b24454859b04d328b1b896174909595d122b04c66a2a325b0bb9ae284
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[跳至主要內容](#main-content)

# 非資料擷取背景工作

\[非資料擷取背景工作\] 檢視顯示伺服器執行的，與重新整理資料擷取不相關的工作。例如，、編輯的 Oauth 連線、訂閱通知等。

![顯示過去 24 小時內已完成和中止的後台任務數量的時間序列圖表，而綜合資料表則詳細列出了每個任務及其執行頻率。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_nonextract.png)

一個表將列出在指定時間範圍內執行的工作。按一下 \[成功\] 或 \[錯誤\] 以根據狀態篩選該表。在 \[此網站上工作成功或失敗的次數\] 表中選取特定工作以更新所選工作的 \[此網站上執行的背景工作\] 圖形。

工作的狀態可以是成功或錯誤。有關工作的詳情，請使用滑鼠暫留在成功或錯誤圖示上。

<table class="table--plain"><thead><tr class="Head-Header1"><th>圖示</th><th>描述</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/icon_adminview_error.png" alt="管理員檢視錯誤圖示。"></td><td><b>錯誤</b> — 伺服器無法完成工作。</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/icon_adminview_success.png" alt="管理員檢視成功圖示。"></td><td><b>成功</b> — 伺服器已完成工作。</td></tr></tbody></table>

您可以查看的工作相關詳細資訊是其 ID、狀態、優先順序、建立時間、開始和完成時間。您還可以查看其執行階段：背景作業的執行時間總計，其中包括作業的執行時間，加上背景作業額外負荷，例如初始化和清理。您也可以查看作業是在哪一個背景程式中執行。

## 此區段的其他文章