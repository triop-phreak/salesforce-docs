---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 558c2f56d0847104d333d41e740df14ca3ae374f304ab7b116c6b769efa1b26c
title: Bridge 擷取
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48322610bfd3063b931b0808ff3fb06f95f568ea19be961425a6dad35e7cdea5
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Bridge 擷取

Bridge 擷取管理檢視可擷取 Tableau Bridge 過去 30 天的重新整理活動。

![顯示資料擷取隨時間的重新整理情況，並附有第二個圖表，依原因描述資料擷取失敗的數量。](/tableau/current/zh-tw/online/zh-tw/Img/adminview_bridge_extracts.png)

此預先建立的管理檢視可有助於解答下列問題，讓網站管理員在註冊至網站的某個或所有 Bridge 用戶端所執行的重新整理出現類似問題時，能有所依循：

- **錯誤率：**重新整理成功和失敗的機率是多少？如果重新整理失敗，原因是什麼？
- **提出的要求：**排定了多少重新整理？
- **經過時間：**重新整理花費多長時間？
- **飽和度：**每個用戶端有多忙？

您可以按用戶端名稱、擷取資料來源建立的時間、擷取資料來源名稱以及重新整理持續時間來篩選檢視。

### 此檢視注意事項

- 如果您未在管理檢視中看到任何資料，請驗證 Bridge 用戶端是否與您的網站關聯。或者，變更檢視右上角的「已建立擷取」篩選器。
- 若沒有在檢視中看到期望的以持續時間為基礎的資料，請清除「Avg.持續時間（秒）」篩選器。含紅色 X 標記的篩選器圖示。
- 在「常見擷取重新整理失敗」表中，將滑鼠暫留在每一列上以檢視錯誤和錯誤詳細資料。如果有多個資料來源于錯誤相關，將改為顯示星號 (\*)。
- 在某些情況下，_擷取的 Bridge 工作_檢視中的資料遺失或不完整。這是因為該檢視不包括某些作業，例如已取消或失敗的作業。使用_擷取的背景工作_來檢視擷取特定的工作。