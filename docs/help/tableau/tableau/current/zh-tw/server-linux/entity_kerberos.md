---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6032d61e47991119f7d68c99fc89cd476a8e4bcf497137912f9dfc9b82925951
title: kerberosSettings 實體
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4918489bf41de94baed211fb79e6425929f9d90b85244c2e8d83eee32b4af603
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[跳至主要內容](#main-content)

# kerberosSettings 實體

在設定 Kerberos 驗證之前，請檢閱[Kerberos 需求](https://help.tableau.com/current/server-linux/zh-tw/kerberos_requ.htm)。

使用下面的組態檔範本建立一個 json 檔案。使用適當的值填寫各個選項之後，使用以下命令傳遞 json 檔案並應用設定：

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

如果擱置組態需要重新啟動伺服器，`pending-changes apply` 命令將顯示提示，讓您知道即將重新啟動。即使伺服器已停止，也會顯示提示，但在這種情況下不會重新啟動。您可以使用 `--ignore-prompt` 選項隱藏提示，但這樣做不會改變重新啟動行為。如果變更不需要重新啟動，則不會出現提示即可套用變更。有關詳情，請參閱 [tsm pending-changes apply](https://help.tableau.com/current/server-linux/zh-tw/cli_pending-changes.htm#pending-changes-apply)。

## 組態範本

使用此範本來設定 Kerberos 設定。

**重要事項**所有實體選項均大小寫視為相異。

有關組態檔、實體和金鑰的更多說明，請參閱[組態檔範例](https://help.tableau.com/current/server-linux/zh-tw/config_file_example.htm)。

完成 Kerberos 驗證的初始設定後，使用[tsm authentication kerberos <commands>](https://help.tableau.com/current/server-linux/zh-tw/cli_authentication_tsm.htm#TSMKerb) 子類別來設定其他值。

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

## 組態檔參考

以下清單包括可隨 `"kerberosSettings"` 實體集一起包括的所有選項。

選項

值

enabled

選項：`true` 或 `false`。

啟用 Kerberos 驗證

keytabFile

必需。

有效 Kerberos Keytab 檔案的路徑。

dBClasses

全域認證的資料庫類的逗號分隔清單。連線到 Cloudera 資料來源時可能必需。