---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6054b8542027bb71445005108beb7c5c8b88d890007de2c8bac07a14a4a754db
title: 使用計量報告
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f56b9b04346fa8756806fa8f5537638e036e0e6207c8a3d69449289930271b2
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 使用計量報告

使用計量報告會按照專案或網站顯示使用情況，而且經允許的使用者可透過 _\[管理員\]_ 功能表取得報告。報告是使用產生的擷取以 Tableau 工作簿的形式產生的，可讓您修改報告，或視需要重複使用擷取。

_\[退款概觀\]_ 工作表會根據網站和/或專案顯示各種指標的明細：

![概觀](/tableau/current/zh-tw/server-linux/zh-tw/Img/rmt-rpts-chgback_overview.png)

概觀

使用總成本欄位以及調整每個指標的成本權數可以自訂美元金額。

按一下專案或網站，巡覽至該專案/網站的自訂發票式詳細資訊報告：

![詳情](/tableau/current/zh-tw/server-linux/zh-tw/Img/rmt-rpts-chgback_detail.png)

詳情

## 安全性

使用者存取權限是透過 _\[產生使用計量報告\]_ 伺服器角色來控制。

## 資料產生

使用計量報告的資料會以每日層級彙總，資料集合中會包含下列指標：

| 指標 | 描述 |
| --- | --- |
| 擷取檔案使用情況 | 每天會收集一次擷取檔案的大小（以 KB 為單位）。若為預設報告，只會加總整個時段中專案/網站之間的比例/比較目的。 |
| 擷取查詢持續時間 | 針對擷取檔案執行的查詢時間長度（以毫秒為單位），每天加總。 |
| 擷取重新整理工作持續時間 | 擷取重新整理背景工作執行的時間長度（以毫秒為單位），每天加總。 |
| 查詢持續時間 | 查詢執行的時間長度（以毫秒為單位），每天加總。這包括擷取和非擷取查詢。 |
| 檢視請求持續期間 | 呈現檢視的請求執行的時間長度（以毫秒為單位），每天加總。這包括封鎖檢視呈現的任何資料查詢的持續時間。 |

### 誰可以執行此動作

Resource Monitoring Tool 管理員或具備**伺服器/環境管理**角色的 Resource Monitoring Tool 使用者。