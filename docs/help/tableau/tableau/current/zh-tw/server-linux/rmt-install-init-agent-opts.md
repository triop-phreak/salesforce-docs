---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba834ff05e8a63b11edd4153598768d769e6407b44d55ed657c90786bc85a3dd
title: RMT 代理程式初始化指令碼選項
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2582df191316cb82664a84d8d9dd1dad4d7852f05badc43e4cb1f9b76c2fd531
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# RMT 代理程式初始化指令碼選項

安裝 RMT 代理程式後，需要初始化代理程式。預設情況下，執行初始化指令碼時必須包含的唯一必需標幟是 `--accepteula`。其他選項使您可以根據環境和企業的安全要求彈性地自訂安裝。

## RMT 代理程式初始化選項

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

\--rmt-authorized-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有安裝基礎安裝目錄和 `install_dir/prerequisites` 資料夾的分組名稱。如果指定，則 `--unprivileged-user` 也必須指定。

預設值：「`rmtagentapp`」或 `--default-group` 值

\--rmt-config-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 `install_dir/agent/config` 目錄的分組名稱。如果指定，則 `--unprivileged-user` 也必須指定。

預設值：「`rmtagentconfig`」或 `--default-group` 值

\--rmt-logs-group=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

擁有 `install_dir/agent/logs` 目錄的分組名稱。如果指定，則 `--unprivileged-user` 也必須指定。

預設值：「`rmtagentlogs`」或 `--default-group` 值

\--unprivileged-user=<value>

**版本：**在版本 2023.1.0 中新增。

可選。

用於執行 Tableau RMT 代理程式的非特權使用者帳戶名稱。初始化 RMT 後無法變更帳戶。

預設值：「`tabrmt-agent`」