---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f90e46e1f8c4456c26c4ea687cb5fae0a8c77f05807e627204fdf84f3f6e7ce9
title: 在 Tableau Resource Monitoring Tool（RMT） 中管理使用者和驗證
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 237426e2d757334d4296926e121f03a8e2717415013e87c4f73e445c3a72c895
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 在 Tableau Resource Monitoring Tool（RMT） 中管理使用者和驗證

安裝 RMT 時，要在設定期間建立管理員使用者。該使用者有權在 RMT 伺服器上執行所有任務。可以稍後新增其他使用者並指定他們能夠執行哪些與 RMT 相關的任務。

## 新增本機使用者

要將使用者新增到 RMT，請點一下「管理員」功能表並選取「使用者」（如果沒有設定環境，此選項可能不可用）。

要在 Resource Monitoring Tool 中新增新的使用者：

1. 從 **Admin** 功能表中，選取 Users。
2. 按一下 New User。
3. 輸入使用者名稱、密碼並套用伺服器角色。
4. 按一下 Save。

## 新增委派使用者

從版本 2023.1 開始，使用者可以使用其網域帳戶認證，而不是使用本機存放在 RMT 中的單獨密碼進行驗證。設定委派驗證的使用者登入 RMT 時，RMT 會將使用者和他們輸入的密碼傳遞給電腦作業系統 (OS) 進行驗證。

**附註：** 從版本 2025.2 開始，可以使用 PAM 驗證進行委派驗證。有關詳情，請參閱 [Tableau Resource Monitoring Tool (RMT) 中基於 PAM 的驗證](https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-authentication-PAM.htm)。

要在 Resource Monitoring Tool 中新增新的委派使用者：

1. 從 **Admin** 功能表中，選取 Users。
2. 按一下 New User。預設為本機使用者。
3. 選取「作業系統（已委派）」。
4. 提供「使用者名稱」。
    
    請務必_僅_輸入使用者名稱。不可包含任何網域。
    
    登入 RMT 時，使用者將提供他們的標準網路密碼，作業系統將對此進行驗證。
5. 選取使用者應具有的伺服器角色。有關伺服器角色的詳情，請參閱下文。
6. 按一下 Save。

## 變更使用者驗證

使用 2023.1.0 或更高版本，可以將現有使用者從一種驗證類型變更為另一種驗證類型。要變更現有使用者的驗證：

1. 點一下「編輯」圖示。
2. 選取想要的「驗證模式」：
    - 如果要變更為 「作業系統（已委派）」模式，只需要輸入使用者名稱（不含網域）。使用者將在登入時提供自己的密碼。存放在 RMT 中的現有密碼將被刪除且無法還原。
    - 如果要變更為「RMT（本機）」 模式，需要輸入使用者名稱和密碼。這些由 RMT 存放在本機。
3. 確認為使用者選取的「伺服器角色」。
4. 點一下**「儲存」**以儲存變更。

## Tableau Resource Monitoring Tool 中的伺服器角色

Tableau Resource Monitoring Tool 具有各種伺服器角色，您可以將角色分配給使用者，以便提供他們執行某些工作的權限。

下表列出可用角色，以及每個角色允許使用者執行哪些操作：

| 伺服器角色 | 角色說明 |
| --- | --- |
| 下載記錄套件組合 | 下載記錄檔。 |
| 下載 TDS 檔案 | 下載 **.tds** 檔案。 |
| 產生使用計量報告 | 建立使用計量報告。 |
| 伺服器/環境管理 | 有權更新所有組態。 |
| 使用者管理 | 建立和編輯使用者。 |
| Webhook 管理 | 管理 Slack 通知設定。 |

### 驗證問題疑難排解

有關使用者登入和驗證問題疑難排解的詳情，請參閱[使用者驗證疑難排解](https://help.tableau.com/current/server-linux/zh-tw/rmt-troubleshoot-user-signin.htm)。

## 此區段的其他文章