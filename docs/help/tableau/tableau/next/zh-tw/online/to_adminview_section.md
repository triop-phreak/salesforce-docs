---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ec91a3a43d59c1013b9ca861e4e38b2028fe8c8bf7af26ece8547e97cc9e8a8
title: 監視網站活動
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/online/to_adminview_section.md
canonical_url: https://help.tableau.com/v0.0/online/zh-tw/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd1c8077cf8926d4199c48e600782b60a9be2bf1b2f730f7b57849c73c66734d
description: Monitor site activity with administrative views and Admin Insights.
---
[跳至主要內容](#main-content)

# 監視網站活動

使用這些預先構建的管理檢視和資料來源監視站台使用情況與活動。

- **管理員檢視：**可以從「狀態」頁面存取的一組內嵌儀表板。它們會近乎即時地顯示有關站台上所發生事件的資訊。可以使用這些資訊來查看站台活動，但無法變更或訂閱。

- **管理員洞察：**站台上「管理員洞察」專案中發佈的資料來源和入門工作簿。資料會每日更新，可用於為您的組織建置自訂管理員儀表板。

要稽核資料的安全性或自定義分析，請使用以下附加功能獲取租戶與站台事件日誌。

- **Tableau Cloud Manager （TCM） REST API：**該平台資料方法獲取租用戶與站台事件日誌。具備雲端管理員角色的使用者可以使用任何能夠進行 API 呼叫的用戶端存取這些事件。有關更多資訊，請參閱 TCM REST API 參考中的[平台資料](https://help.tableau.com/current/api/cloud-manager/zh-tw/docs/platform_data.html)。
- **活動記錄檔：**活動記錄檔會將站台事件記錄檔傳送到 Amazon Simple Storage Service （S3） 貯體進行分析。要使用活動記錄檔，您必須擁有 Amazon Web Services （AWS） 帳戶、用於接收資料的 Amazon S3 貯體以及 AWS 金鑰管理服務 （KMS） 的金鑰。詳情請參閱[活動記錄檔](https://help.tableau.com/v0.0/online/zh-tw/activity_log_overview.htm)。

## 此區段的其他文章