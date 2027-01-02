---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acc2bc69eca256fce7a85add882f0aab8959aa5f682073eaf690e8f3dee01935
title: WDC 疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/current/server/zh-tw/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3df5b04e3a9f0a7e4227e2a6c796ee7241211df1cc07c5a50486e2e383d0480e
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[跳至主要內容](#main-content)

# WDC 疑難排解

Web 資料連接器 (WDC) 是一些網頁，用於對在 Tableau 中還沒有連接器的資料來源提供可透過 HTTP 存取的資料連線。本主題涵蓋在使用 WDC 時可能遇到的潛在問題。

## WDC 擷取重新整理失敗，錯誤為「轉譯程序終止 - 轉譯程序損毀（結束代碼 =-2147483645）」

我們建議使用不在執行 Tableau Server 的電腦上任何管理員群組中的執行身分服務帳戶。這是出於安全原因的最佳做法，但它也會影響資料來源和 WDC 的連線問題。WDC 資料擷取重新整理失敗的特定問題是一種類型的連線問題，如果執行身份服務帳戶的是 Tableau Server 電腦上管理員群組的成員，則可能會出現這種問題。要解決此問題，請更新執行身份服務帳戶，使其在電腦上沒有任何管理員權限。

有關問題詳情，請參閱 [Tableau 知識庫](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=zh-tw)。

有關建立執行身分服務帳戶時最佳做法的詳情，請參閱[建立執行身分服務帳戶](https://help.tableau.com/current/server/zh-tw/runas_acct.htm#best)。