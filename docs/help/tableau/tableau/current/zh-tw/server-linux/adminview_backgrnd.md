---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37c32492af40d9e4f91fbfabe04517ea2f1668b3911c2065be35c9bc6aecf227
title: 擷取背景工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdc741846df470f091879175d7c8b6624fca4df2fcaaedd8bb53dd944851866b
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[跳至主要內容](#main-content)

# 擷取背景工作

\[擷取幕後工作\] 檢視顯示伺服器上執行的特定於擷取的工作。

![顯示過去 7 天內在伺服器上執行的提取數量的時間序列圖，而條形圖則顯示每日成功和失敗提取的數量。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_extract.png)

## 瞭解此檢視

為了更好地瞭解這個預先構建的管理檢視，請注意以下各項：

- \[此伺服器上執行的資料\] 將列出在 \[時間表\] 所指定時段中執行的擷取。
- 您可以按一下 \[成功\] 或 \[錯誤\] 以根據狀態篩選該表。
- 也可以按一下特定工作以更新所選工作的 \[擷取花費了多少時間\] 圖形。
- \[擷取成功或失敗的次數是多少\] 表將針對狀態（成功或失敗）更新，但成功或失敗的擷取的計數不會變更。

### 狀態

工作的狀態可以是成功或錯誤。

<table class="table--plain"><thead><tr class="Head-Header1"><th>圖示</th><th>描述</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/icon_adminview_error.png" alt="管理員檢視錯誤圖示。"></td><td><b>錯誤</b> — 伺服器無法完成工作。</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/zh-tw/Img/icon_adminview_success.png" alt="管理員檢視成功圖示。"></td><td><b>成功</b> — 伺服器已完成工作。</td></tr></tbody></table>

### 檢視工作的詳情

有關工作的詳情，請使用滑鼠暫留在成功或錯誤圖示上。

![有關資料提取狀態的資訊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_extract_details.png)