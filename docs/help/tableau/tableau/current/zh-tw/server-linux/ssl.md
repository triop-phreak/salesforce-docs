---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa994794132b5bc77ca59c7063fdff65a77a1f67f1843faeda4313b2294b9bb0
title: SSL（安全通訊端層）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b13b527282248c7d41b5b86a15a4b0ee7d919440943c0ca0dcab6e9f641e2d60
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[跳至主要內容](#main-content)

# SSL（安全通訊端層）

在這些頁面中，我們使用「SSL」這個詞彙來泛指建立 Web 伺服器與用戶端之間加密連結的安全性技術。這包括 TLS（傳輸層安全性），它是 SSL 的接替者，也是 Tableau Server 所使用的技術。要使用 SSL，需要在 Tableau Server 上安裝 SSL 憑證。

**重要資訊：**從 2025.2 (Tableau Desktop)、2025.3 (Tableau Server) 以及 2025 年 6 月 (Tableau Cloud) 開始，Tableau 採用 OpenSSL 3.4.x 和 2 級安全性。2 級安全要求 2048 位或更長的密鑰。所有現有 1 級安全密錀將無法工作，而您需要產生並部署一個新密錀對。如果已根據建議產生至少 2048 位長的密錀，則無需採取任何動作。有關詳情，請參閱 [產生金鑰](https://help.tableau.com/current/server-linux/zh-tw/ssl_cert_create.htm#generate-key)。

可以透過以下方式設定 Tableau Server 使用 SSL：

- 使用 SSL 來處理來自用戶端至 Tableau Server（Tableau Desktop、Web 瀏覽器、API 和 tabcmd.exe）的外部 HTTP 流量。
- 在用戶端（Tableau Desktop、Web 瀏覽器、API 和 tabcmd.exe）與 Tableau Server 之間使用雙向 SSL。如果使用相互 SSL，則每個用戶端還需要一個憑證。
- 將 SSL 用於內部伺服器元件與存放庫之間的 HTTP 流量。這可以根據需要為所有連線設定，為使用者連線選用，或為所有連線關閉（不建議）。
- 在內部伺服器元件與服務之間使用 SSL 進行通訊。此功能在版本 2026.3.0 中加入。

**注意：**Tableau Server 使用 SSL 進行使用者驗證。不使用 SSL 來處理 Tableau Server 上託管的內容（資料來源和工作簿）的權限和授權。

## 此區段的其他文章