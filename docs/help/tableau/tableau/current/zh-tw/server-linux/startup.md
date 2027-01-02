---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 083a6fd7caac5d5a2da6c88e6e787ec6fe48bcba83645ec6e4184dd848c0854e
title: 新增管理員帳戶
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/startup.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 822d9d995d6fb52d0012edb4c8e0dfdfecae29847e4d218937b7bd912cc98ec8
description: Add the initial administrator account to activate Tableau Server.
---
[跳至主要內容](#main-content)

# 新增管理員帳戶

啟動 Tableau Server 的最後一步是新增初始管理員帳戶。管理員將具有伺服器的完全存取權限，包括管理使用者、群組和專案的權限。

建立初始管理員使用者時，伺服器必須正在執行。

如果您已將 Tableau Server 標識存儲設定為使用 LDAP 或 Active Directory，則您指定的初始管理使用者必須是該目錄中的帳戶。初始管理使用者通常與用於執行 `tsm` 的 Tableau Server 電腦上的使用者帳戶不同。

但是，如果您已將 Tableau Server 標識存儲設定為使用 LDAP 或 Active Directory，並且初始管理員使用者是 Tableau Server 電腦上 `tsmadmin` 組的成員，則這些帳戶可以相同。

## 必要條件

在繼續執行本主題中的過程之前，請完成[安裝和設定 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/install_config_top.htm)中簡述的以下必要條件：

- [安裝和初始化 TSM](https://help.tableau.com/current/server-linux/zh-tw/setup.htm)
- [啟用並註冊 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/activate.htm)
- [設定初始節點設定](https://help.tableau.com/current/server-linux/zh-tw/config_general.htm)

Tableau Server 完成初始化後，安裝程式將顯示一個用於建立 Tableau Server 管理員的頁面。

- 如果在設定過程中設定了本機身分識別存放區，則指定要使用的名稱和密碼。
- 如果在設定過程中設定了 LDAP 或 Active Directory 身分識別存放區，則必須指定一個作為該目錄成員的使用者帳戶。
- `username` 值不能包含 at 符號 (@)，除非使用者名稱尾碼與 Tableau Server 的主要網域相符。例如，若 Tableau Server 連線到網域「myco.com」，則不能使用使用者名稱「user@example.com@myco.com」。

如果以遠端方式進行安裝，則必須登入到正在安裝 Tableau Server 的物理電腦上的 TSM，或者可以遠端存取該電腦，並從 shell 中執行 tabcmd [initialuser](https://help.tableau.com/current/server-linux/zh-tw/tabcmd_cmd.htm#initialu) 命令。

您必須為 Tableau Server 建立初始管理帳戶。

- 如果在設定過程中設定了本機身分識別存放區，則指定要使用的名稱和密碼。
- 如果在設定過程中設定了 LDAP 或 Active Directory 身分識別存放區，則必須指定一個作為該目錄成員的使用者帳戶。
- `username` 值不能包含 at 符號 (@)，除非使用者名稱尾碼與 Tableau Server 的主要網域相符。例如，若 Tableau Server 連線到網域「myco.com」，則不能使用使用者名稱「user@example.com@myco.com」。

若要建立初始使用者，請執行以下 `tabcmd` 命令：

`tabcmd initialuser --server http://localhost --username '<new-admin-username>'`

例如：

`tabcmd initialuser --server http://localhost --username 'tableau-admin'`

如果您執行 HTTP 通訊協定所在的連接埠並非連接埠 80，請在主機名稱之後指定連接埠，例如：`--server http://localhost:8080`。

執行該命令之後，shell 將提示輸入管理密碼。

## 後續步驟

建立了 Tableau Server 管理員帳戶後，請透過完成[安裝後工作](https://help.tableau.com/current/server-linux/zh-tw/config_post_install.htm)中的設定主題繼續進行部署。

**重要資訊：**如果要使用內建的管理檢視，則必須安裝 PostgreSQL 驅動程式。您可以在[驅動程式下載頁面](https://www.tableau.com/zh-tw/support/drivers)上找到所有支援的連接器的驅動程式連結和安裝說明。