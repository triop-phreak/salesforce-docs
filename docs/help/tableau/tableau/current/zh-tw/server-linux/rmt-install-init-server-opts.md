---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 447197b1a12fb0f0234eeafe71ec64dccd1b5123122469469004413c7eb1ece9
title: RMT 伺服器初始化指令碼選項
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfd092472c842019c5e39c9489b9480582c4363fedfb57115410ebd706bcbfc7
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# RMT 伺服器初始化指令碼選項

安裝 RMT 伺服器後，需要初始化伺服器。預設情況下，執行初始化指令碼時必須包含的唯一必需標幟是 `--accepteula`。其他選項使您可以根據環境和企業的安全要求彈性地自訂安裝。

\--accepteula

必要。

表示您已閱讀並接受使用者授權合約 (EULA) 的條款。

\-a <username>

可選。

將提供的使用者名稱新增到適當的分組，而不是執行初始化指令碼的使用者。這讓使用者可以存取分組所擁有的資源。這不同於執行身分使用者帳戶。

預設值：執行初始化指令碼的使用者

\-f

可選。

略過警告訊息或分佈版本檢查。

\-h | -?

可選。

顯示指令碼的說明文字。

\-q

可選。

安靜，抑制除了錯誤和警告之外的輸出。

\--debug

可選。

出於偵錯目的，在執行時印出每個命令。產生大量輸出。

\--default-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

允許授權存取 Tableau RMT 代理程式分組的名稱。如果指定，則 `--unprivileged-user` 也必須指定。

\---disable-account-creation

**版本：**在版本 2023.1.0 中新增。

可選。

不存在的帳戶/分組將不會被建立。如果指定，則還必須指定 `--unprivileged-user` 參數和 `--default-group` 和/或其他 `--rmt-<...>-group` 參數的組合。這些參數引用的使用者 ID 和分組必須已經存在。

\--enable-fips

**版本：**在版本 2025.3.0 中新增。僅限 RHEL 8 Linux。詳情請參閱 [Tableau Resource Monitoring Tool 中的 FIPS 合規性](https://help.tableau.com/current/server-linux/zh-tw/rmt-fips-compliance.htm) 中的 FIPS 合規。

可選。

在 RHEL 8 電腦上安裝時，在 RMT 中啟用 FIPS 模式。

\--rmt-authorized-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有安裝基礎安裝目錄和 `install_dir/prerequisites` 資料夾的分組名稱。如果指定，則 `--unprivileged-user` 也必須指定。

預設值：「`rmtmasterapp`」或 `--default-group` 值

\--rmt-config-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 `install_dir/master/config` 目錄的分組名稱。如果指定，則 `--unprivileged-user` 也必須指定。

預設值：「`rmtmasterconfig`」或 `--default-group` 值

\--rmt-logs-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 `install_dir/master/logs` 目錄的分組名稱。如果指定，則 `--unprivileged-user` 也必須指定。

預設值：「`rmtmasterlogs`」或 `--default-group` 值

\--rmt-openssl-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 `install_dir/prerequisites/openssl` 目錄的分組名稱。

預設值：「`rmtopenssl`」或 `--default-group` 值

\--rmt-postgres-app-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 `install_dir/prerequisites/postgresql13` 目錄的分組名稱。

預設值：「`rmtpostgresapp`」或 `--default-group` 值

\--rmt-postgres-data-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 install\_dir/master/logs 目錄的分組名稱。如果指定，則 `--unprivileged-user` 也必須指定。

預設值：「`rmtmasterlogs`」或 `--default-group` 值

\--rmt-rabbitmq-app-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 `install_dir/prerequisites/rabbitmq` 目錄的分組名稱。

預設值：「`rmtrabbitmqapp`」或 `--default-group` 值

\--rmt-rabbitmq-data-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 `install_dir/data/rabbitmq` 目錄的分組名稱。

預設值：「`rmtrabbitmqdata`」或 `--default-group` 值

\--unprivileged-user=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

執行 Tableau RMT Master 的非特權使用者帳戶名稱。初始化 RMT 後無法變更帳戶。

預設值：「`tabrmt-master`」