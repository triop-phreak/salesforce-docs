---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c32e65130b6113bee16ba490f2c07ca3e596fb7af8f7465be247faff9ac36026
title: Tableau Resource Monitoring Tool 通訊連接埠
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-ports-comms.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-ports-comms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da1dcee95d339972760d67debd4f7b6d09f39d65c703322b985f38f109baf2be
description: Reference for the communication ports used by the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Resource Monitoring Tool 通訊連接埠

本文列出了 Tableau Resource Monitoring Tool 使用的通訊連接埠、預設連接埠設定，以及當網路要求需要它們與預設設定不同時，如何變更這些連接埠。

## RMT 伺服器

可以使用以下方法變更或更新連接埠資訊：

- [rmtadmin master-setup](https://help.tableau.com/current/server/zh-tw/rmt-admin-cmdline.htm#rmtadmin_master_setup) 命令
- Web 介面：在已安裝 RMT 伺服器的電腦上前往：`http://localhost/setup/server`

### RMT 伺服器通訊

使用的連接埠：9001、443 和 80

- 設定最初預設為連接埠 9001，但在初始設定後將預設設定變更為 80。
- 初始安裝時，SSL 自我簽署憑證用於連接埠 443。預設情況下，RMT 伺服器接聽連接埠 80，並將嘗試將流量轉傳到用於 SSL 的 443。使用者指定的任何憑證也將用於連接埠 443。
    - 在使用者流量到 RMT 伺服器期間以及使用 Web 介面註冊代理程式時使用憑證。
    - 我們通常不建議變更連接埠 443。但是，若由於環境限製而需要變更此設定，則在連線到 RMT 伺服器時，需要明確列出連接埠號。若要使用 Web 介面註冊代理程式，則必須明確指定要連線到 RMT 伺服器的連接埠編號。
- 連接埠 80 用於非 SSL 流量，可以在初始設定期間或安裝後進行變更。
- RMT 伺服器將直接聯絡 Tableau Server 閘道，以進行 REST API 呼叫。
- 若已提供 PostgreSQL 資訊，則 RMT 伺服器將直接聯絡 Tableau Server 存放庫，以查詢資訊（可選）。有關在 RMT 伺服器和 Tableau Server 存放庫之間設定 SSL 的詳情，請參閱[安裝前檢查清單 - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-install-checklist.htm)。

### RabbitMQ

RabbitMQ 是在代理程式和 RMT 服務器之間的代理資訊的元件（訊息佇列）。

使用的連接埠：5671，5672

- 已安裝 RabbitMQ，並偵聽連接埠 5671 (TLS)，5672（非 TLS）
- 預設啟用 RabbitMQ 的 TLS 通訊。

### PostgreSQL 資料庫

使用的連接埠：5555

- PostgreSQL 資料庫已安裝，並接聽連接埠 5555。這無法變更。
- PostgreSQL 具有 Resource Monitoring Tool 可使用的 `admin` 使用者。`readonly` 使用者用於連線到從 Resource Monitoring Tool Web 介面下載的 .tds 檔案中的 Resource Monitoring Tool PostgreSQL 資料庫。有關下載 .tds 檔案的詳情，請參閱[使用 Tableau 資料來源檔案探索監視資料](https://help.tableau.com/current/server/zh-tw/rmt-tds-files.htm)。
- PostgreSQL 需要 SCRAM-SHA-256 驗證。有關詳情，請參閱[使用 Tableau 資料來源檔案探索監視資料](https://help.tableau.com/current/server/zh-tw/rmt-tds-files.htm)。

## 代理程式

使用的連接埠：9002、443、5672

- 在安裝期間，代理程式安裝程式會開啟一個 Web 瀏覽器，該瀏覽器僅用於接聽連接埠 9002 的註冊。
- 若使用 Web 介面完成代理程式註冊，則註冊流程會使用連接埠 443。若使用命令列完成註冊，則註冊流程會透過 RabbitMQ 進行並使用連接埠 5672。
- 代理程式會使用連接埠 5672 透過 RabbitMQ 傳送記錄檔和 WMI 資訊。