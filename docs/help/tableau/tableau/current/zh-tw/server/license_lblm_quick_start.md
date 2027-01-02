---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97dbf19e2608309b18b0820b1fe119828c82d9fb7b88fbedb803f5e2da43d49a
title: 快速入門：在 Tableau Server 上使用基於登入的授權管理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server/zh-tw/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e689fe74f926ca90d4f2d76e4f389177e84a1d60192905707c39a174a29f430
description: Quick start for using login-based license management with Tableau Server.
---
[跳至主要內容](#main-content)

# 快速入門：在 Tableau Server 上使用基於登入的授權管理

可以使用以下步驟快速啟動並執行 以登入為基礎的授權管理。

### 第 1 步：安裝 Tableau Server

要使用 以登入為基礎的授權管理 啟用 Tableau，必須安裝 Tableau Server 版本 2021.1 或更高版本，並使用已為 以登入為基礎的授權管理 啟用的產品金鑰進行啟用。以登入為基礎的授權管理 可讓 Tableau Creator 使用者登入並啟用 Tableau Desktop 或 Tableau Prep Builder。

**附註：**若未在 Tableau 客戶入口網站中為 以登入為基礎的授權管理 啟用 Tableau Server 產品金鑰，請聯絡您的 Tableau 客戶代表。

以下主題提供了有關安裝 Tableau Server 和使用 以登入為基礎的授權管理 啟用 Tableau Desktop 和 Tableau Prep Builder 的附加資訊：

- [安裝和設定 Tableau Server](https://help.tableau.com/current/server/zh-tw/install_config_top.htm)
- [Windows 版 Tableau Server 入門指南](https://help.tableau.com/current/server/zh-tw/get_started_server.htm)

要變更 以登入為基礎的授權管理 設定，或停用 Tableau Server 上的 以登入為基礎的授權管理，請參閱[變更基於登入的授權管理設定](https://help.tableau.com/current/server/zh-tw/license_lblm.htm#Step_2)。

### 第 2 步：將授權使用者新增到 Tableau Server

啟用 Tableau Server 後，可以[新增授權使用者](https://help.tableau.com/current/server/zh-tw/users_add.htm)。新增使用者時，需要為該使用者選取網站角色，例如 Creator、Explorer 或網站管理員。將啟用 Tableau Desktop 或 Tableau Prep Builder 的使用者必須指派 Creator 網站角色（Creator 或網站管理員 Creator）。有關網站角色的詳情，請參閱[設定使用者的網站角色](https://help.tableau.com/current/server/zh-tw/users_site_roles.htm)。

### 第 3 步：啟用 Tableau Desktop 或 Tableau Prep Builder

Creator 必須在其電腦上先下載並安裝 Tableau Desktop 和/或 Tableau Prep Builder，然後才能使用 以登入為基礎的授權管理 進行啟用。有關詳細資訊，請參閱[從使用者介面安裝 Tableau Desktop 或 Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_download_and_install.htm)。

1. 啟動 Tableau Desktop 或 Tableau Prep Builder。
    
    若您是首次啟動 Tableau Desktop 或 Tableau Prep Builder，可以選取開始 14 天的 Tableau Prep Builder 免費試用、下載 Tableau Desktop Free Edition 或啟用 Tableau。
2. 按一下啟用 Tableau。
3. 在啟用 Tableau畫面上，按一下透過登入伺服器啟用，以使用 以登入為基礎的授權管理 登入並啟用 Tableau。
4. 出現提示時，請指定 Tableau Server 的 URL，以使用認證進行登入。
5. 在您通過 Tableau Server 驗證後，Tableau Desktop 和/或 Tableau Prep Builder 已啟用並可以使用。