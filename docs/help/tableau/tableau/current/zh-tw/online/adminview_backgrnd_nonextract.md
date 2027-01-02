---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f09bbaa5f11fc914ff36fd6983c0f38ad8d67650166640e237785e8438197cac
title: 非資料擷取背景工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fd33f5515c39a96fae755be9a5fa77f795fd206e4da452e0daed4bbff97488b
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[跳至主要內容](#main-content)

# 非資料擷取背景工作

\[非資料擷取背景工作\] 檢視顯示伺服器執行的，與標準 Online 重新整理資料擷取不相關的工作。例如，Bridge 重新整理作業、編輯的 Oauth 連線、訂閱通知等。此檢視顯示過去 30 天內 Tableau Cloud 活動的快照。

一個表將列出在指定時間範圍內執行的工作。按一下 \[成功\] 或 \[錯誤\] 以根據狀態篩選該表。在 \[此網站上工作成功或失敗的次數\] 表中選取特定工作以更新所選工作的 \[此網站上執行的背景工作\] 圖形。

工作的狀態可以是成功或錯誤。有關工作的詳情，請使用滑鼠暫留在成功或錯誤圖示上。

<table class="table--plain"><thead><tr class="Head-Header1"><th>圖示</th><th>描述</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/zh-tw/Img/icon_adminview_error.png" alt="管理員檢視錯誤圖示。"></td><td><b>錯誤</b> — 伺服器無法完成工作。</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/zh-tw/Img/icon_adminview_success.png" alt="管理員檢視成功圖示。"></td><td><b>成功</b> — 伺服器已完成工作。</td></tr></tbody></table>

您可以查看的工作相關詳細資訊是其 ID、狀態、優先順序、建立時間、開始和完成時間。您還可以查看其執行階段：背景作業的執行時間總計，其中包括作業的執行時間，加上背景作業額外負荷，例如初始化和清理。您也可以查看作業是在哪一個背景程式中執行。