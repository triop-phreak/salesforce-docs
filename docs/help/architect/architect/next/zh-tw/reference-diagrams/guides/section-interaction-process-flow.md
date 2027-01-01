---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 4c8a42760edbccb409e88df7a58eafc6b4eade90b0475d022767de7c3b136ecf
title: 互動流程流程
collection: architect
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/architect/next/zh-tw/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/section-interaction-process-flow.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 17c1234140a26a9a1ce49aeba5318af6b1a2cbd4d99b70429405ecca7ee73c63
products:
  - 參考圖表
  - Architect Site Content Repo
---
# 互動流程流程

互動流程流程圖說明系統元件、服務和使用者之間的互動、資料流程和程序步驟順序。這些圖表可協助結構設計師和開發人員瞭解系統的不同部分如何溝通、事件如何透過結構傳播,以及如何協調非同步和同步流程。它們提供瞭解系統行為、識別瓶頸和最佳化流程流程的重要文件。

此區段包含與互動流程流程相關的 6 個參考圖:

| 圖表名稱                                                                                                                        | 描述                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [透過平台事件非同步處理](https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/asynchronous-processing-via-platform-events) | 顯示非同步處理如何處理平台事件。訂閱者會取用發佈至 Bus 的事件來進行處理。                              |
| [索賠檢查](https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/claim-check)                                                                 | 顯示在修改記錄時要發佈的事件。事件的訊息內文會儲存在資料庫中,且只會透過訊息匯流傳送參照。 |
| [客戶個人化流程](https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/customer-personalization-flow)                             | 顯示從客戶互動到傳送系統的端對端資訊流程中涉及的時間型互動。             |
| [透過 Http 的外部整合](https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/external-integrations-via-http)                           | 來自「建立表單決策指南」的範例解決方案結構圖表,顯示使用 HTTP 通訊協定的外部整合。                                   |
| [住宿忠誠度管理流程](https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/hospitality-loyalty-management-process)           | 顯示在旅館忠誠度管理流程中系統的時間型互動。                                                                                    |
| [排隊](https://staging.architect.salesforce.com/docs/architect/zh-tw/reference-diagrams/guide/queuing)                                                                         | 顯示「排行榜」模式的範例,此模式描述已發佈且寫入至排列的事件,訂閱者依順序處理事件。                       |
