---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da672ceaebf175a5bc61f5089c8f8f93a2aa86fd4608a8452d8d92c1ce0feeb5
title: 設定自訂 TSM 管理群組
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d653d056885a3b0595f365edc9546497eaf0a367581cb67855e3b2cfcc1174a
description: Configure a custom TSM administration group on Tableau Server.
---
[跳至主要內容](#main-content)

# 設定自訂 TSM 管理群組

本主題會介紹如何設定自訂 TSM 管理群組。

預設情況下，Tableau Server 安裝流程會建立名為 `tsmadmin` 的群組。此群組中的使用者會被授權為 TSM 的管理員。可以在安裝過程中變更此預設群組。請參閱 [initialize-tsm 指令碼的說明輸出](https://help.tableau.com/current/server-linux/zh-tw/initialize_tsm-h.htm)。

若已安裝 Tableau Server，並希望變更用於 TSM 管理的群組，請按照本主題中的程序進行操作。

可以將 Tableau Server 設定為使用任意群組作為自訂 TSM 管理群組。設定完成後，屬於自訂群組成員的任何使用者都將能夠管理 TSM。

## 步驟 1：建立新群組

在電腦上建立新群組。請勿變更 Linux 建立的預設群組的權限。

## 步驟 2：設定 Tableau Server

自訂的 TSM 管理群組名稱儲存在 `tsm.authorized.groups` 設定金鑰中。若要指定群組名稱（`tsmadmin` 以外的名稱），則需要更新 `tsm.authorized.groups` 設定金鑰，然後重新啟動 Tableau Server。

請使用 tsm configuration set 命令設定群組名稱值。例如，若要將 TSM 管理群組名稱變更為 `myadmingroup`，請執行以下命令：

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**說明**

- 設定 `tsm.authorized.groups` 設定金鑰會覆寫儲存在該金鑰上的任何現有值。
- 若現有 `tsmadmin` 群組中有使用者，並且用新值覆寫 `tsm.authorized.groups` 設定金鑰，則現有 `tsmadmin` 群組中的使用者將不會再取得 TSM 的授權。
- 可以透過輸入以逗號分隔的群組名稱清單作為值來指定多個群組。

## 步驟 3：將使用者新增到新群組

完成設定 `tsm.authorized.groups` 後，指定的新群組中的任何使用者在 Tableau Server 上將具有完整的 TSM 管理權限。