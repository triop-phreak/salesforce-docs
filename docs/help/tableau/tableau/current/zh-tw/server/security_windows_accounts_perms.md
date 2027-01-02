---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 789350d54226714d99e1eb1601bbe63b8bb1289adb69c3f6a197f93e40c698b5
title: Windows 帳戶和權限
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/security_windows_accounts_perms.md
canonical_url: https://help.tableau.com/current/server/zh-tw/security_windows_accounts_perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ece9d5403d3df4ba738e12c1bf16cfe2e0c2d04d7c6324631ee331077cf17c2e
description: Understand Windows accounts and folder permissions used by Tableau Server.
---
[跳至主要內容](#main-content)

# Windows 帳戶和權限

本主題介紹 Tableau Server 所使用的帳戶以及 Tableau Server 安裝設定的資料夾權限。

## 帳戶

Tableau Server 使用下列帳戶：

**本機管理員帳戶**：用來安裝 Tableau Server 的帳戶必須是本機管理員群組的成員。若要執行 TSM 命令或存取 TSM Web UI，該帳戶必須是本機系統管理員群組的成員。請參閱[登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server/zh-tw/sign_in_tsm.htm)。

**執行身分服務帳戶**：許多服務都在設定為執行身分服務帳戶的帳戶下執行。預設情況下，網路服務帳戶設定為執行身分服務帳戶。但是，如果 Tableau Server 必須存取 Active Directory 中的資源，則您需要設定執行身分服務帳戶，才能使用 Active Directory 使用者帳戶。指定執行身分服務帳戶的網域使用者帳戶時，Tableau Server 將在本機電腦上為您指定的使用者帳戶設定適當權限。此帳戶不應是本機管理員群組的成員。有關詳情，請參閱[執行身分服務帳戶](https://help.tableau.com/current/server/zh-tw/runas.htm)。

**網路服務**：下列服務始終作為網路服務執行：

- Tableau Server 協調服務
- Tableau Server 使用者端檔案服務
- Tableau Server 管理控制器

**本機服務**：授權服務在本機服務帳戶下執行。

**系統**：Tableau Server 管理代理程式服務在系統帳戶下執行。管理代理程式服務負責進行服務安裝、設定及監視。

## 權限

Windows 會將預設權限指派到每個硬碟的根目錄。這些權限設定為由子資料夾和檔案繼承。Tableau Server 功能依賴預設安裝的這些權限模型：

- 本機管理員群組：此群組會獲得電腦上所有目錄的完整權限。系統帳戶隱式地屬於本機管理員群組。如上一節所述，用於安裝和執行 TSM 的帳戶必須為本機管理員群組中的成員才會具有對電腦的完整存取權限。但是，安裝 Tableau Server 後，可以為 TSM 管理指定 Windows 群組。請參閱[設定自訂 TSM 管理群組](https://help.tableau.com/current/server/zh-tw/security_tsm_admin_group.htm)。
- 本機使用者群組會獲得讀取執行權限。您指定為執行身分服務帳戶的帳戶必須是本機使用者群組的成員。網路服務和本機服務隱式地屬於本機使用者群組。

有關目錄結構如何在自訂安裝中實現，請參閱[安裝之前...](https://help.tableau.com/current/server/zh-tw/requ.htm#Non-defa)。