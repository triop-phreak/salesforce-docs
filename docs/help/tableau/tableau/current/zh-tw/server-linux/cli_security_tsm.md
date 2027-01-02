---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a67f96c7ed2e3402baa3f02d03a73c28e49045a9a3ba43649f98820eb8cb9ced
title: tsm security
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cli_security_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cli_security_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d612e4fd80ea705375cdbcd0180b31a6b999c58a6a3cbeddf9c094abddf5b7c3
description: Reference for tsm security commands to configure external gateway SSL and repository (Postgres) SSL.
---
[跳至主要內容](#main-content)

# tsm security

使用 `tsm security` 命令設定 Tableau Server 對外部（閘道）SSL 或存放庫 (Postgres) SSL 的支援。存放庫 SSL 組態包括透過從 Tableau 用戶端（包括 Tableau Desktop、Tableau Mobile 和 Web 瀏覽器）到存放庫的直接連線來啟用 SSL 的選項。

- [tsm security authorize-credential-migration](#authorize-credential-migration)
- [tsm security cancel-credential-migrations](#cancel-credential-migrations)

- tsm security coordination-service-internal-cert
    - [tsm security coordination-service-internal-cert set](#coordination-service-internal-cert-set)
    - [tsm security coordination-service-internal-cert reset](#coordination-service-internal-cert-reset)
    - [tsm security coordination-service-internal-cert list](#coordination-service-internal-cert-list)
- tsm security custom-cert
    - [tsm security custom-cert add](#custom-cert-add)
    - [tsm security custom-cert delete](#custom-cert-delete)
    - [tsm security custom-cert list](#custom-cert-list)

- tsm security custom-indexandsearch-ssl
    - [tsm security custom-indexandsearch-ssl add](#custom-indexsearch-add)
    - [tsm security custom-indexandsearch-ssl list](#custom-indexsearch-list)

- tsm security custom-tsm-ssl
    - [tsm security custom-tsm-ssl disable](#custom-tsm-ssl-disable)
    - [tsm security custom-tsm-ssl enable](#custom-tsm-ssl-enable)
    - [tsm security custom-tsm-ssl list](#custom-tsm-ssl-list)

- tsm security external-ssl
    - [tsm security external-ssl disable](#external-ssl-disable)
    - [tsm security external-ssl enable](#external-ssl-enable)
    - [tsm security external-ssl list](#external-ssl-list)
- tsm security internal-cert
    - [tsm security internal-cert list](#internal-cert-list)
    - [tsm security internal-cert reset](#internal-cert-reset)
    - [tsm security internal-cert reset-all](#internal-cert-reset-all)
    - [tsm security internal-cert set](#internal-cert-set)
    - [tsm security internal-cert set-all](#internal-cert-set-all)
- tsm security kms
    - [tsm security kms set-mode aws](#kms-set-aws)
    - [tsm security kms set-mode azure](#kms-set-azure)
    - [tsm security kms set-mode local](#kms-set-local)
    - [tsm security kms status](#kms-status)
- tsm security maestro-rserve-ssl
    - [tsm security maestro-rserve-ssl disable](#maestro-rserve-ssl-disable)
    - [tsm security maestro-rserve-ssl enable](#maestro-rserve-ssl-enable)
- tsm security maestro-tabpy-ssl
    - [tsm security maestro-tabpy-ssl disable](#maestro-tabpy-ssl-disable)
    - [tsm security maestro-tabpy-ssl enable](#maestro-tabpy-ssl-enable)
- [tsm security regenerate-internal-tokens](#regenerate-tokens)
- tsm security repository-ssl
    - [tsm security repository-ssl disable](#postgres-ssl-disable)
    - [tsm security repository-ssl enable](#postres-ssl-enable)
    - [tsm security repository-ssl get-certificate-file](#postgres-ssl-cert)
    - [tsm security repository-ssl list](#postgres-ssl-list)
- [tsm security rotate-coordination-service-secrets](#tsm_security_rotate-coordination-service-secrets)
- 從 2020.2 版本開始，若要設定 Rserve 和 TabPy 的分析擴充功能，請使用 Tableau Server 管理頁面。請參閱[設定與分析擴充功能的連線](https://help.tableau.com/current/server-linux/zh-tw/config_r_tabpy.htm)。

## 必要條件

在設定 SSL 之前，您必須獲取憑證，然後將其複製到執行 Tableau Server 閘道處理序的電腦。需要進行額外的準備才能啟用用戶端直接連線。若要瞭解詳情，請參閱以下文章：

[針對與來往 Tableau Server 的外部 HTTP 流量設定 SSL](https://help.tableau.com/current/server-linux/zh-tw/ssl_config.htm)

[針對內部 Postgres 通訊設定 SSL](https://help.tableau.com/current/server-linux/zh-tw/ssl_config_postgres.htm)

 有關相互（雙向）SSL 的資訊，請參閱[設定相互 SSL 驗證](https://help.tableau.com/current/server-linux/zh-tw/ssl_config_mutual.htm)和 [tsm authentication mutual-ssl 命令](https://help.tableau.com/current/server-linux/zh-tw/cli_authentication_tsm.htm#TSMMutualSSL)。

## tsm security authorize-credential-migration

授權 Tableau 使用者使用 Content Migration Tool 將內嵌認證從 Tableau Server 安裝移轉到 Tableau Cloud 站台。Tableau Server 和 Tableau Cloud 都必須具有 Advanced Management 才能移轉內容。有關詳情，請參閱[移轉具有內嵌認證的工作簿和資料來源](https://help.tableau.com/current/server-linux/zh-tw/cmt-migration_embedded_credentials.htm)。

可以使用 [`tsm security cancel-credential-migrations`](#cancel-credential-migrations) 命令取消授權。

### 概要

`tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`

### 選項

\--source-site-url-namespace

必要。Tableau Server 站台的站台 ID。在 URL 中使用站台 ID 以唯一地標識站台。

例如，名為 West Coast Sales 的站台的 ID 可能為 west-coast-sales。

\--destination-site-url-namespace

必要。Tableau Cloud 站台的站台 ID。在 URL 中使用站台 ID 以唯一地標識站台。

\--destination-server-url

必要。部署 Tableau Cloud 站台的 pod 的 URL。指定的 URL 必須結尾含有斜線 (`/`)。

登入 Tableau Cloud 後，會在站台 URL 的第一部分顯示 pod。例如， `https://10az.online.tableau.com/` 是美國-西部 (10AZ) pod。有關 pod 的詳情，請參閱 [Salesforce Trust](https://status.salesforce.com/products/tableau) 頁面。

\--authorized-migration-runner

必要。授權移轉內嵌認證的 Tableau Server 使用者的使用者名稱。

\--destination-public-encryption-key

必要。指定 Tableau Cloud 站台上產生的公開金鑰。

\--expiration-time-in-days

可選。授權到期前的天數。預設值為 7 天。

**版本：**已在版本 2023.1 中淘汰。從 2023.1.0 開始，此選項不再有效，若使用將產生錯誤。過期值被硬式編碼為 7 天。

### 範例

以下範例授權使用者「admin」將具有內嵌認證的工作簿和已發佈資料來源從 Tableau Server 站台「ExampleA」移轉到 Tableau Cloud 站台「ExampleB」。授權將在 9 天后到期。

`tsm security authorize-credential-migration --source-site-url-namespace ExampleA --destination-site-url-namespace ExampleB --destinationServerUrl https://10ay.online.tableau.com/ --authorized-migration-runner admin --destination-public-encryption-key <public key> --expiration-time-in-days 9`

## tsm security cancel-credential-migrations

使用 Content Migration Tool 取消授予的移轉內嵌認證的授權。有關詳情，請參閱移轉具有內嵌認證的工作簿和資料來源。

### 概要

`tsm security cancel-credential-migrations --source-site-url-namespace <Tableau Server site ID>`

### 選項

\--source-site-url-namespace

必要。Tableau Server 站台的站台 ID。在 URL 中使用站台 ID 以唯一地標識站台。

例如，名為 West Coast Sales 的站台的 ID 可能為 west-coast-sales。

## tsm security coordination-service-internal-cert list

**版本：**在版本 2026.3.0 中新增。

列出已設定的協調服務 (ZooKeeper) 憑證。

### 概要

`tsm security coordination-service-internal-cert list [global options]`

## tsm security coordination-service-internal-cert reset

**版本：**在版本 2026.3.0 中新增。

將協調服務 (ZooKeeper) 還原為 TSM 產生的自我簽署憑證。與設定憑證一樣，這會啟動叢集範圍的滾動輪換。

### 概要

`tsm security coordination-service-internal-cert reset [global options]`

## tsm security coordination-service-internal-cert set

**版本：**在版本 2026.3.0 中新增。

為協調服務 (ZooKeeper) 設定自訂 mTLS 憑證。由於協調服務使用單獨的 ZooKeeper 命名空間和三階段輪換，因此其使用自己的命令進行設定，而不是 `[tsm security internal-cert set](#internal-cert-set)`。

設定此憑證會觸發叢集範圍的三階段（雙重信任）滾動輪換，大約需要 10 ~ 15 分鐘。

**注意**：由於循環相依性，協調服務輪換失敗可能會難以復原，且專用復原路徑會造成停機。由於此次部署的風險很高，我們建議您先在非生產環境中驗證此服務憑證的相容性。有關復原步驟，請參閱[為 Tableau Server 設定內部自訂憑證](https://help.tableau.com/current/server-linux/zh-tw/internal-certs-server.htm#recover-coordination-service-cert)。

### 概要

`tsm security coordination-service-internal-cert set --server-cert <file.crt> --server-key <file.key> --client-cert <file.crt> --client-key <file.key> [--server-chain <file.crt>] [--client-chain <file.crt>] [--server-passphrase <passphrase>] [--client-passphrase <passphrase>] [global options]`

### 選項

\--server-cert <file.crt>

必要。 指定有效的 PEM 編碼 X.509 伺服器憑證檔案的路徑。

\--server-key <file.key>

必要。指定有效的 RSA 或 ECC 伺服器私人金鑰檔案（PKCS#1 或 PKCS#8）的路徑。

\--client-cert <file.crt>

必要。 指定有效的 PEM 編碼 X.509 用戶端憑證檔案的路徑。

\--client-key <file.key>

必要。指定有效的 RSA 或 ECC 用戶端私人金鑰檔案（PKCS#1 或 PKCS#8）的路徑。

\--server-chain <file.crt>

可選。 指定伺服器憑證鏈結檔案的路徑。

\--client-chain <file.crt>

可選。 指定用戶端憑證鏈結檔案的路徑。

\--server-passphrase <passphrase>

可選。加密伺服器私人金鑰檔案的複雜密碼。

\--client-passphrase <passphrase>

可選。加密用戶端私人金鑰檔案的複雜密碼。

## tsm security custom-cert add

此命令特定於 SMTP 伺服器與 Tableau Server 之間的連線。

將自訂 CA 憑證新增至 Tableau Server。可以選擇使用此憑證，為 SMTP 伺服器與 Tableau Server 之間的 TLS 通訊建立信任。

如果已有自訂憑證存在，此命令將會失敗。您可以使用 `tsm security custom-cert delete` 命令移除現有的自訂憑證。

**附註：**您使用此命令新增的憑證可能由其他 Tableau Server 服務用於 TLS 連線。

作為災難復原計劃的一部分，我們建議將憑證檔案的備份儲存在 Tableau Server 之外的安全位置。新增至 Tableau Server 的憑證檔案將由用戶端檔案服務儲存並散發至其他節點。但是，該檔案不會以可復原的格式儲存。請參閱[Tableau Server Client File Service](https://help.tableau.com/current/server-linux/zh-tw/server_process_cfs.htm)。

### 概要

`tsm security custom-cert add --cert-file <file.crt> [global options]`

### 選項

\-c, --cert-file <file.crt>

必要。以有效的 PEM 或 DER 格式指定憑證檔案的名稱。

## tsm security custom-cert delete

此命令特定於 SMTP 伺服器與 Tableau Server 之間的連線。

移除伺服器現有的自訂憑證。這麼做可讓您新增自訂憑證。

### 概要

`tsm security custom-cert delete[global options]`

## tsm security custom-cert list

此命令特定於 SMTP 伺服器與 Tableau Server 之間的連線。

列出用於 SMTP 伺服器與 Tableau Server 之間連線的自訂憑證詳細資料。

### 概要

`tsm security custom-cert list[global options]`

## tsm security custom-indexandsearch-ssl add

為 Tableau Server 2023.1 及更高版本的索引和搜尋伺服器新增自訂憑證。SSL 實作基於 Opensearch.org TLS 實作。有關詳情，請參閱[設定 TLS 憑證](https://opensearch.org/docs/latest/security/configuration/tls/)。

\--admin <file.crt>

必要。

管理員憑證檔案。指定有效的 PEM 編碼 x509 憑證的路徑，其副檔名為 .crt。

\--admin-key <file.key>

必要。

指定有效的 RSA 或 DSA 私密金鑰檔案 (PKCS#8) 的路徑，依照慣例，其副檔名為 .key。

\-- ca <file.crt>

必要。

受信任的 CA 檔案。指定有效的 PEM 編碼 x509 憑證的路徑，其副檔名為 .crt。

\--node <file.crt>

必要。

節點憑證檔案。指定有效的 PEM 編碼 x509 憑證的路徑，其副檔名為 .crt。此命令會將此憑證分發到叢集中的每個節點。使用萬用字元憑證允許在單個憑證中包含完整的節點辨別名稱 (DN) 陣列。

\-- node-key <file.key>

必要。

指定有效的 RSA 或 DSA 私密金鑰檔案 (PKCS#8) 的路徑，依照慣例，其副檔名為 .key。

### 概要

`tsm security custom-indexandsearch-ssl add --node <file.crt> --admin <file.crt> --node-key <file.key> --admin-key <file.key> --ca <file.crt> [parameters] [global options]`

## tsm security custom-indexandsearch-ssl list

索引和搜尋伺服器 SSL 自訂憑證設定的清單詳情。

### 概要

`tsm security custom-indexandsearch-ssl list[global options]`

## tsm security custom-tsm-ssl disable

為 TSM 控制器連線停用自訂 SSL 憑證。回復為自動管理的自簽章憑證。

### 概要

`tsm security custom-tsm-ssl disable [global options]`

## tsm security custom-tsm-ssl enable

為 Tableau Server 2023.1 及更高版本的 TSM 控制器連線啟用自訂 SSL 憑證。如果已啟用 SSL 並且需要更新過期的憑證，請使用此命令。

\-cf,--cert-file <file.crt>

必要。

指定有效的 PEM 編碼 x509 憑證的路徑，其副檔名為 .crt。憑證上的主體名稱必須與執行管理控制器的 Tableau 電腦的主機名稱或 IP 位址相符。預設情況下，管理控制器在 Tableau Server 部署的初始節點上執行。

\-kf,--key-file <file.key>

必要。

指定有效的 RSA 或 DSA 私密金鑰檔案 (PKCS#8) 的路徑，依照慣例，其副檔名為 .key。此金鑰無法受密碼保護。

\--chain-file <file.crt>

可選。

指定憑證鏈結檔案 (.crt) 的路徑

鏈結檔案是構成伺服器憑證憑證鏈結的所有憑證的串連。

檔案中的所有憑證必須為 x509 PEM 編碼，檔案副檔名必須為 .crt（而不是 .pem）。

\--skip-validation

選用

傳遞此選項以跳過憑證授權單位根驗證。

### 概要

`tsm security custom-tsm-ssl enable --key-file <file.key> --cert-file <file.crt> [global options]`

## tsm security custom-tsm-ssl list

TSM 自訂憑證設定的清單詳情。

### 概要

`tsm security custom-tsm-ssl list[global options]`

## tsm security external-ssl disable

刪除伺服器現有的 SSL 組態設定，並停止加密外部用戶端與伺服器之間的流量。

### 概要

`tsm security external-ssl disable [global options]`

## tsm security external-ssl enable

透過外部 HTTP 通訊為 SSL 啟用和指定憑證和金鑰檔案。

### 概要

`tsm security external-ssl enable --cert-file <file.crt> --key-file <file.key> [options] [global options]`

### 選項

\--cert-file <file.crt>

必要。指定有效的 PEM 編碼 x509 憑證的名稱，其副檔名為 .crt。

\--key-file <file.key>

必要。指定有效的 RSA 或 DSA 私密金鑰檔案（按照約定具有 .key 副檔名）。

\--chain-file <chainfile.crt>

指定憑證連結檔案 (.crt)

Mac 上的 Tableau Desktop 需要憑證連結檔案。在某些情況下，Tableau Mobile 可能需要憑證連結檔案。

某些憑證提供者會針對 Apache 頒發兩個憑證。第二個憑證是連結檔案，連線構成伺服器憑證的憑證連結的所有憑證。

檔案中的所有憑證必須為 x509 PEM 編碼，檔案副檔名必須為 .crt（而不是 .pem）。

\--passphrase

選用。憑證檔案的密碼。您輸入的密碼將在空閒時加密。

**附註：**如果建立包含密碼的憑證金鑰檔案，則無法為 SAML 重用 SSL 憑證金鑰。

\--protocols <列出通訊協定>

選用。列出想要允許或拒絕的傳輸層安全性 (TLS) 通訊協定版本。

TLS 是 SSL 的改進版本。Tableau Server 使用 TLS 來進行驗證和加密連線。接受的值包括 Apache 支援的通訊協定版本。要拒絕通訊協定，請在通訊協定版本前面新增減號 (-) 字元。

預設設定：`"all, -SSLv2, -SSLv3"`

此預設值顯式不允許用戶端使用 SSL v2 或 SSL v3 通訊協定連線到 Tableau Server。但是，我們建議您也拒絕 TLS v1 和 TLS v1.1。

在您拒絕特定版本的 TLS 之前，請確認您的使用者連線到 Tableau Server 所使用的瀏覽器是否支援 TLS v1.2。在瀏覽器更新之前，您可能需要保留對 TLSv1.1 的支援。

如果您不需要支援 TLS v1 或 v1.1，請使用以下命令允許 TLS v1.2（使用值 `all`），並顯式拒絕 SSL v2、SSL v3、TLS v1 和 TLS v1.1。

`tsm security external-ssl enable --cert-file file.crt --key-file file.key --protocols "all -SSLv2 -SSLv3 -TLSv1 -TLSv1.1"`

## tsm security external-ssl list

顯示與閘道外部 SSL 組態相關的設定清單。該清單包括正在使用的憑證檔案的名稱，但不包括其位置。

### 概要

`tsm security external-ssl list [global options]`

## tsm security internal-cert list

**版本：**在版本 2026.3.0 中新增。

列出已設定的內部憑證。執行無 `--name` 選項的命令，以顯示可用的服務名稱。指定 `--name`，以顯示單一服務的設定。

### 概要

`tsm security internal-cert list [--name <service>] [global options]`

### 選項

\--name <service>

可選。單一內部服務的名稱。若省略，命令會列出可用的服務名稱。

## tsm security internal-cert reset

**版本：**在版本 2026.3.0 中新增。

將單一內部服務還原為 TSM 產生的自我簽署憑證。在大多數失敗情況下，執行此命令足以將服務恢復為乾淨的自我簽署憑證狀態。

此命令會暫存暫止的變更。 若要套用，請執行 `tsm pending-changes apply`。

### 概要

`tsm security internal-cert reset --name <service> [global options]`

### 選項

\--name <service>

必要。要重設的內部服務的名稱。若要查看可用的服務名稱，請執行 `tsm security internal-cert list`。

## tsm security internal-cert reset-all

**版本：**在版本 2026.3.0 中新增。

將所有內部服務還原為 TSM 產生的自我簽署憑證。在大多數失敗情況下，執行此命令足以將所有服務恢復為乾淨的自我簽署憑證狀態。

與 [`tsm security internal-cert set-all`](#internal-cert-set-all) 一樣，此命令會立即執行並重新啟動 Tableau Server。您無需單獨執行 `tsm pending-changes apply`。使用 `--ignore-prompt` 跳過重新啟動確認。

### 概要

`tsm security internal-cert reset-all [--exclude <targets>] [--ignore-prompt] [global options]`

### 選項

\--exclude <targets>

可選。要從重設中排除的目標的清單。有效的目標為 `globalCert`、`repositorySSL`、`openSearch`、`controllerSSL`、`coordinationService`，或由 `tsm security internal-cert list` 傳回的任何個別服務名稱。

\--ignore-prompt

可選。在沒有提示確認的情況下執行重新啟動（若必要）。

## tsm security internal-cert set

**版本：**在版本 2026.3.0 中新增。

為單一內部服務設定自訂憑證。對於 mTLS 服務，還必須使用 `--client-cert-file` 和 `--client-key-file` 選項提供用戶端憑證和金鑰。

此命令會暫存暫止的變更。若要套用，請執行 `tsm pending-changes apply`。

**附註**：此命令使用 `--chain` 選項來指定憑證鏈結檔案。大量 [`tsm security internal-cert set-all`](#internal-cert-set-all) 命令使用 `--chain-file` 來達到相同的目的。

### 概要

`tsm security internal-cert set --name <service> --cert-file <file.crt> --key-file <file.key> [--chain <file.crt>] [--passphrase <passphrase>] [--client-cert-file <file.crt>] [--client-key-file <file.key>] [--client-chain <file.crt>] [--client-passphrase <passphrase>] [global options]`

### 選項

\--name <service>

必要。要設定的內部服務的名稱。若要查看可用的服務名稱，請執行 `tsm security internal-cert list`。

\--cert-file <file.crt>

必要。指定有效的 PEM 編碼 X.509 伺服器憑證檔案的路徑。

\--key-file <file.key>

必要。指定有效的 RSA 或 ECC 私人金鑰檔案（PKCS#1 或 PKCS#8）的路徑。

\--chain <file.crt>

可選。指定憑證鏈結檔案的路徑。有關鏈結要求，請參閱[tsm security](#internal-cert-prerequisites)。

\--passphrase <passphrase>

可選。加密私人金鑰檔案的複雜密碼。

\--client-cert-file <file.crt>

mTLS 服務需要。指定有效的 PEM 編碼 X.509 用戶端憑證檔案的路徑。

\--client-key-file <file.key>

mTLS 服務需要。指定有效的 RSA 或 ECC 用戶端私人金鑰檔案（PKCS#1 或 PKCS#8）的路徑。

\--client-chain <file.crt>

可選。對於 mTLS 服務，指定用戶端憑證鏈結檔案的路徑。

\--client-passphrase <passphrase>

可選。對於 mTLS 服務，加密用戶端私人金鑰檔案的複雜密碼。

### 範例

以下範例為 `hyper` 服務設定自訂憑證，然後套用暫止的變更：

`tsm security internal-cert set --name hyper --cert-file server.crt --key-file server.key --chain chain.crt`

`tsm pending-changes apply`

## tsm security internal-cert set-all

**版本：**在版本 2026.3.0 中新增。

一次在所有內部服務中套用一個憑證集。這會設定 12 種內部憑證類型以及三個預先存在的子系統（存放庫 SSL、TSM 控制器 SSL 和 OpenSearch），總計 15 個內部憑證。

**附註**：`set-all` 命令是一項便利功能，可在各服務之間套用相同的憑證資料。從安全性角度來看，使用 [`tsm security internal-cert set`](#internal-cert-set) 個別設定每個憑證更加安全。

與 `tsm security internal-cert set` 不同，此命令會立即執行：它會停止、重新設定並重新啟動 Tableau Server 本身。您無需單獨執行 `tsm pending-changes apply`。使用 `--ignore-prompt` 跳過重新啟動確認。

部署大致分為三個群組：商業服務、TSM 控制器和協調服務。若中途發生失敗，部署會在該點停止。使用 [`tsm security internal-cert reset-all`](#internal-cert-reset-all) 恢復為乾淨狀態，或修正問題並重新套用。

**附註**：此命令使用 `--chain-file` 選項來指定憑證鏈結檔案。單一服務 [`tsm security internal-cert set`](#internal-cert-set) 命令使用 `--chain` 來達到相同的目的。

### 概要

`tsm security internal-cert set-all --cert-file <file.crt> --key-file <file.key> --client-cert-file <file.crt> --client-key-file <file.key> [--chain-file <file.crt>] [--passphrase <passphrase>] [--client-passphrase <passphrase>] [--exclude <targets>] [--ignore-prompt] [global options]`

### 選項

\--cert-file <file.crt>

必要。指定有效的 PEM 編碼 X.509 伺服器憑證檔案的路徑。此憑證會對應到節點和服務憑證。

\--key-file <file.key>

必要。指定有效的 RSA 或 ECC 伺服器私人金鑰檔案（PKCS#1 或 PKCS#8）的路徑。

\--client-cert-file <file.crt>

必要。指定有效的 PEM 編碼 X.509 用戶端憑證檔案的路徑。此憑證會對應到 ActiveMQ 用戶端和 OpenSearch 管理員。

\--client-key-file <file.key>

必要。指定有效的 RSA 或 ECC 用戶端私人金鑰檔案（PKCS#1 或 PKCS#8）的路徑。

\--chain-file <file.crt>

可選。指定憑證鏈結檔案的路徑。此鏈結會對應到 OpenSearch CA。有關鏈結要求，請參閱[tsm security](#internal-cert-prerequisites)。

\--passphrase <passphrase>

可選。加密伺服器私人金鑰檔案的複雜密碼。

\--client-passphrase <passphrase>

可選。加密用戶端私人金鑰檔案的複雜密碼。

\--exclude <targets>

可選。要從作業中排除的目標的清單。有效的目標為 `globalCert`、`repositorySSL`、`openSearch`、`controllerSSL`、`coordinationService`，或由 `tsm security internal-cert list` 傳回的任何個別服務名稱。

若要將共用憑證用於除了一項服務以外的所有服務，請在此排除該服務，然後使用該服務本身的 `tsm security internal-cert set` 命令將其覆寫。最後套用的命令會決定使用哪個憑證。

\--ignore-prompt

可選。在沒有提示確認的情況下執行重新啟動（若必要）。此選項僅抑制提示；重新啟動行為保持不變。

### 範例

以下範例會將一個憑證集套用至除 TSM 控制器以外的所有內部服務，且不會提示重新啟動：

`tsm security internal-cert set-all --cert-file server.crt --key-file server.key --client-cert-file client.crt --client-key-file client.key --chain-file chain.crt --exclude controllerSSL --ignore-prompt`

## tsm security kms set-mode aws  

將 KMS 模式設為 AWS。

您需要從 AWS KMS 取得完整的 ARN 字串。此字串在 AWS KMS 管理頁面的「一般設定」區段中。ARN 會以下列格式顯示：arn:aws:kms:<region>:<account>:key/<CMK\_ID>，例如 `arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567`。

有關詳情，請參閱 [AWS 金鑰管理系統](https://help.tableau.com/current/server-linux/zh-tw/security_kms_aws.htm)。

### 概要

`tsm security kms set-mode aws --key-arn "<arn>" --aws-region "<region>" [global options]`

### 選項

\--key-arn

必要。`--key-arn` 選項從 AWS KMS 管理頁面的「一般設定」區段中，直接複製 ARN 的字串。

\--aws-region

必要。請按照 [Amazon API 閘道表](https://docs.aws.amazon.com/general/latest/gr/rande.html)之「區域」欄中所示指定一個區域。

### 範例

例如，若 AWS KMS 執行個體在 `us-west-2` 區域中執行，帳號為 `867530990073`，而 CMK 金鑰為 `1abc23de-fg45-6hij-7k89-1l0mn1234567`，則命令將為：

`tsm security kms set-mode aws --aws-region "us-west-2" --key-arn "arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567"`

## tsm security kms set-mode azure  

將 KMS 模式設定為 Azure Key Vault。

**附註：**執行 `tsm security kms status` 時，KMS 模式將顯示為「Azure Key Vault」，但將其設定為「azure」。

將需要 Azure Key Vault 的名稱和 Azure 中金鑰的名稱。

有關詳情，請參閱 [Azure Key Vault](https://help.tableau.com/current/server-linux/zh-tw/security_kms_azure.htm)。

### 概要

`tsm security kms set-mode azure --key-name "<key_name>" --vault-name "<vault_name>" [global options]`

### 選項

\--key-name

必要。儲存在 Azure Key Vault 中非對稱金鑰的名稱。

\--vault-name

必要。Azure Key Vault 名稱。

### 範例

例如，若 Azure Key Vault 名稱為`tabsrv-keyvault`，而金鑰為 `tabsrv-sandbox-key01`，則命令將為：

`tsm security kms set-mode azure --key-name "tabsrv-sandbox-key01" --vault-name "tabsrv-keyvault"`

## tsm security kms set-mode local  

將 KMS 模式設定或重設為本機。本機是預設的 KMS 模式。有關詳情，請參閱[Tableau Server 金鑰管理系統](https://help.tableau.com/current/server-linux/zh-tw/security_kms.htm)。

### 概要

`tsm security kms set-mode local [global options]`

## tsm security kms status  

檢視 KMS 組態的狀態。傳回的狀態包括：

- 狀態：OK（確定）表示 Tableau 或控制項目節點（若是多節點安裝）可以存取 KMS。
- 模式：本機、AWS 或 Azure Key Vault。表明正在使用哪種 KMS 模式。
- 加密和解密主加密金鑰：
    
    KMS 儲存一組主擷取金鑰 (MEK)。每個 MEK 有：
    
    - ID，例如 8ddd70df-be67-4dbf-9c35-1f0aa2421521
    - 「加密或解密金鑰」或「僅解密金鑰」狀態。如果金鑰是「加密或解密」，則 Tableau Server 會使用它加密新的資料。否則，只會使用金鑰進行解密
    - 建立時間戳記，例如「建立於：2019-05-29T23:46:54Z」。
    - 第一次轉換至加密及解密：指示金鑰成為加密或解密金鑰的時間戳記。
    - 轉換至僅加密：指示金鑰轉換為僅加密金鑰的時間戳記。

傳回的其他值取決於 KMS 模式。

KMS 模式為 AWS 時，傳回以下內容：

- 客戶主金鑰 (CMK) 的 ARN (ID)。
- CMK 所在區域。
- 正在使用的根主金鑰 (RMK) 的 ID。RMK 是由 CMK 加密的金鑰。Tableau Server 藉由呼叫 AWS KMS 來解密 CMK。然後使用 RMK 來加密/解密主要擷取金鑰 (MEK)。RMK 可以變更，但一次只能有一個。

KMS 模式為 Azure Key Vault 時，傳回以下內容：

- 保存庫名稱：Azure Key Vault 名稱。
- Azure Key Vault 金鑰名稱：保存庫中金鑰的名稱。

### 概要

`tsm security kms status [global options]`

## tsm security maestro-rserve-ssl disable  

停用 Rserve 連線。

有關詳情，請參閱[在您的流程中使用 R (Rserve) 指令碼](https://help.tableau.com/current/prep/zh-tw/prep_scripts._R.htm#configure-rserve-server-for-tableau-server)。

## tsm security maestro-rserve-ssl enable  

設定 Rserve 伺服器和 Tableau Server 版本 2019.3 或更新版本之間的連線。

有關詳情，請參閱[在您的流程中使用 R (Rserve) 指令碼](https://help.tableau.com/current/prep/zh-tw/prep_scripts._R.htm#configure-rserve-server-for-tableau-server)。

### 概要

`tsm security maestro-rserve-ssl enable --connection-type <maestro-rserve-secure | maestro-rserve> --rserve-host <Rserve IP address or host name> --rserve-port <Rserve port> --rserve-username <Rserve username> --rserve-password <Rserve password> --rserve-connect-timeout-ms <RServe connect timeout>`

### 選項

\--connection-type

選取 `maestro-rserve-secure` 以啟用安全連線或選取 `maestro-rserve` 以啟用不安全的連線。如果選取 `maestro-rserve-secure`，請在命令列中指定憑證檔案路徑。

\--rserve-host

主機

\--rserve-port

連接埠

\--rserve-username

使用者名稱

\--rserve-password

密碼

\--rserve-connect-timeout-ms

連線逾時（以毫秒為單位）。例如 `--rserve-connect-timeout-ms 900000`。

## tsm security maestro-tabpy-ssl disable  

停用 TabPy 連線。

有關詳情，請參閱[在您的流程中使用 Python 指令碼](https://help.tableau.com/current/prep/zh-tw/prep_scripts_TabPy.htm)。

## tsm security maestro-tabpy-ssl enable  

設定 TabPy 伺服器和 Tableau Server 版本 2019.3 或更新版本之間的連線。

有關詳情，請參閱[在您的流程中使用 Python 指令碼](https://help.tableau.com/current/prep/zh-tw/prep_scripts_TabPy.htm)。

### 概要

`tsm security maestro-tabpy-ssl enable --connection-type <maestro-tabpy-secure | maestro-tabpy> --tabpy-host <TabPy IP address or host name> --tabpy-port <TabPy port> --tabpy-username <TabPy username> --tabpy-password <TabPy password> --tabpy-connect-timeout-ms <TabPy connect timeout>`

### 選項

\--connection-type

選取 `maestro-tabpy-secure` 以啟用安全連線或選取 `maestro-tabpy` 以啟用不安全的連線。如果選取 `maestro-tabpy-secure`，請在命令列中指定憑證檔案 -cf<certificate file path>。

\--tabpy-host

主機

\--tabpy-port

連接埠

\--tabpy-username

使用者名稱

\--tabpy-password

密碼

\--tabpy-connect-timeout-ms

連線逾時（以毫秒為單位）。例如 `--tabpy-connect-timeout-ms 900000`。

## tsm security regenerate-internal-tokens  

此命令執行下列操作：

1. 若 Tableau Server 正在執行，會將其停止。
2. 為搜尋伺服器的 Postgres 存放庫產生新的內部 SSL 憑證。
3. 為所有內部管理的密碼產生新密碼。
4. 更新所有 Postgres 存放庫密碼。
5. 為資產金鑰管理的產生新的加密金鑰，並利用新的金鑰加密資產金鑰資料。
6. 為設定密碼（主金鑰）產生新的加密金鑰，並用其進行加密。
7. 使用所有這些密碼重新設定和更新 Tableau Server。在分散式部署中，此命令也散佈叢集中所有節點的重新設定及更新。
8. 重新產生新的主金鑰，將其新增至主 Keystore 檔案，然後建立新的內部使用安全性權杖。
9. 啟動 Tableau Server。

如果您計劃在執行此命令之後新增節點至叢集，則需要產生新的節點設定檔來更新由此命令產生的權杖、金鑰及密碼。請參閱[安裝和設定附加節點](https://help.tableau.com/current/server-linux/zh-tw/install_additional_nodes.htm)。

有關內部密碼的詳情，請參閱[管理伺服器密碼](https://help.tableau.com/current/server-linux/zh-tw/security_secret_storage.htm)。

### 概要

`tsm security regenerate-internal-tokens [options] [global options]`

### 選項

\--ignore-prompt

可選。

在沒有提示的情況下執行重新啟動（必要時）。此選項僅已知提示。重新啟動行為不會變更。

\--request-timeout <timeout in seconds>

選用。

等待指定的時間以完成命令。預設值為 1800（30 分鐘）。

## tsm security repository-ssl disable

停止加密存放庫與其他伺服器元件之間的流量，並停止支援 Tableau 用戶端的直接連線。

這會刪除正在使用的憑證和金鑰檔案。若使用的是自訂憑證（從版本 2026.2.0 開始的選項）

從版本 2026.2.0 開始，若使用自訂 SSL 憑證和金鑰進行加密存放庫通訊，此命令將移除自訂憑證和金鑰檔案。若要重新啟用存放庫 SSL，則需要再次提供檔案。

### 概要

`tsm security repository-ssl disable [global-options]`

## tsm security repository-ssl enable

此命令已為與 PostgreSQL 存放庫的通訊啟用 SSL 加密。命令的用法和行為取決於您擁有的 Tableau Server 版本。

### 2025.3.x 及之前的版本

- 本機存放庫
    
    若存放庫位於本機，請使用此命令啟用 SSL 加密，並自動產生伺服器的 `.crt` 和 `.key` 檔案，用於加密 Postgres 存放庫和其他伺服器元件之間的流量。
- 外部存放庫
    
    若使用外部存放庫，此命令會匯入伺服器的 `.crt` 和 .`.key` 檔案，用於加密外部 PostgreSQL 存放庫和 Tableau Server 元件之間的流量。

如果啟用此項，則還會提供透過從 Tableau 用戶端到伺服器的直接連線來啟用 SSL 的選項。

### 版本 2026.2.0 或更高版本

除了上述命令功能之外，從版本 2026.2.0 開始，還可以選取透過包含有效的 PEM 編碼 x509 憑證檔案和金鑰檔案的路徑來指定自訂憑證。若使用自訂憑證，則無法在 TSM Web UI 中變更存放庫 SSL 的選項。有關如何設定 Tableau 以將自訂憑證用於存放庫 SSL 的詳細資訊，請參閱下文的[選項](#RepoEnable-Options)。

### 概要

`tsm security repository-ssl enable [options] [global options]`

### 選項

\-i, --internal-only

選用。此選項僅適用於存放庫位於 Tableau Server 本機的情況。此選項不應用於設定有外部存放庫的 Tableau Server。

如果設定為 `--internal-only`，則 Tableau Server 在存放庫與其他伺服器元件之間使用 SSL，它支援但不需要 SSL，即可透過 **tableau** 或 **readonly** 使用者進行直接連線。

如果未設定此選項，則對於存放庫與其他伺服器元件之間的流量，以及 Tableau 用戶端的直接連線（透過 **tableau** 或 **readonly** 使用者進行的連線），Tableau Server 需要使用 SSL。

指定此選項時，還必須完成[設定 Postgres SSL 以允許從用戶端直接連線](https://help.tableau.com/current/server-linux/zh-tw/ssl_config_direct_cx.htm)中所描述的步驟。

\-c, --certificate

可選。此選項的行為會有所變更，取決於因您擁有的 Tableau Server 版本：

- 版本 2021.4.0 至 2025.3.x 中，此選項僅適用於已設定外部存放庫的 Tableau Server，可用於在安裝後啟用或停用 SSL 連線。此選項允許您在 Tableau Server 和外部存放庫之間啟用 SSL/TSL 連線。使用此選項時，請提供 SSL 憑證檔的完整路徑，包括外部存放庫的檔名。此檔案與啟用外部存放庫時使用的檔案相同。
- 在版本 2026.2.x 及更高版本中，此選項適用於內部存放庫和外部存放庫安裝，並且可以在安裝後用於啟用或停用 SSL 連線。當您還包括 SSL 憑證檔案的完整路徑（包括檔案名）時，此選項也可用於指定自訂憑證，並使用 `--key-file` 選項以指定與憑證關聯的 RSA 或 DSA 私人金鑰檔案。

\--key-file

版本 2026.2.0 中的新增功能

可選。指定有效的 RSA 或 DSA 私人金鑰檔案，副檔名為 `.key`。將此與 `--certificate` 選項一起使用，以指定自訂 SSL 憑證。

\--passphrase

版本 2026.2.0 中的新增功能

可選。若需要，可以使用密碼保護金鑰檔案。請確保您執行的 Tableau Server 版本支援相關的加密演算法。Tableau Server 使用 OpenSSL 開啟受密碼保護的金鑰檔案。

\--chain-file

版本 2026.2.0 中的新增功能

可選。若適用，請指定有效憑證鏈結檔案的路徑，該檔案包含伺服器憑證，後跟其中繼 CA 憑證。

## tsm security repository-ssl get-certificate-file

獲取用於與 Tableau 存放庫進行 SSL 通訊的公共憑證檔案。憑證檔案將自動分發給 Tableau Server 叢集中的內部存放庫用戶端。為了使遠端用戶端能夠透過 SSL 連線到存放庫，您必須將公共憑證檔案複製到每個用戶端。

從版本 2026.2.0 開始，此命令也會在啟用自訂存放庫憑證時取得公用憑證。

此命令僅適用於使用本機存放庫的 Tableau Server，在使用外部存放庫設定 Tableau Server 會導致錯誤。

### 概要

`tsm security repository-ssl get-certificate-file [global-options]`

### 選項

\-f, --file

必要。

應在其中儲存憑證檔案的完整路徑和檔案名稱（副檔名為 `.cert`）。如果存在重複檔案，則將覆寫檔案。

## tsm security repository-ssl list

返回現有存放庫 (Postgres) SSL 組態。

### 概要

`tsm security repository-ssl list [global-options]`

## tsm security rotate-coordination-service-secrets

**版本：**版本 2022.1 中的新增功能

產生協調服務用於安全連線的新憑證、金鑰和信任存放區。

### 概要

`tsm security rotate-coordination-service-secrets [options][global options]`

### 選項

\--coord-svc-restart-timeout <seconds>

可選。

等待指定的秒數讓協調服務重新啟動。預設值：1200（20 分鐘）。

\--ignore-prompt

可選。

在沒有提示的情況下執行重新啟動（如有必要）。

\--request-timeout <seconds>

可選。

等待指定的秒數以讓命令完成。預設值：1800（30 分鐘）。

## 全域選項

\-h, --help

可選。

顯示命令說明。

\-p, --password <password>

在會話不是活動狀態的情況下為必需，`-u` 或 `--username` 也為必需。

為在 `-u` 或 `--username` 中指定的使用者指定密碼。

如果密碼包括窗格或特殊字元，請將其括在引號中：

`--password 'my password'`

\-s, --server https://<hostname>:8850

可選。

對 Tableau 服務管理器使用指定的位址。URL 必須以 `https` 開頭（包括連接埠 8850），並使用伺服器名稱而不是 IP 位址。例如 `https://<tsm_hostname>:8850`。如果沒有指定伺服器，則假定為 `https://<localhost | dnsname>:8850`。

\--trust-admin-controller-cert

可選。

使用此旗標來信任 TSM 控制器上的自我簽署憑證。如需有關憑證信任和 CLI 連線的詳細資訊，請參閱[連接 TSM 用戶端](https://help.tableau.com/current/server-linux/zh-tw/tsm_overview.htm#Connecti)。

\-u, --username <user>

在會話不是活動狀態的情況下為必需，`-p` 或 `--password` 也為必需。

請指定使用者名稱。如果未包括此選項，則使用您登入所使用的認證執行該命令。