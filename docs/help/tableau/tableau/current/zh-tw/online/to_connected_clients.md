---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 959f2cb4e1201e438254995c5f37f695375c640de214794dfb86bfd72fd09a57
title: 直接從連線的用戶端中存取網站
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_connected_clients.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca9bfef9598d5c53f18670907797b84e808cfc0ff37d6a448e3d33a6543b7544
description: Manage direct access to sites from connected Tableau clients.
---
[跳至主要內容](#main-content)

# 從連線的用戶端中存取網站

預設情況下，Tableau Cloud 允許使用者直接從 Tableau _用戶端_中存取其網站。使用者首次從用戶端中登入時提供認證後即可允許此類存取。在這種情況下，用戶端是指可與 Tableau Cloud 交換資訊的 Tableau 應用程式或服務。Tableau 用戶端的範例包括 Tableau Desktop、Tableau Prep Builder、Tableau Bridge 和 Tableau Mobile。

Tableau Cloud 透過建立安全 重新整理權杖建立_已連線用戶端_，該權杖在使用者從用戶端中登入時唯一識別使用者。

### Tableau Bridge 的連線用戶端要求

網站的預設_連線用戶端_選項必須保持啟用狀態，以让 Tableau Bridge 用戶端在無人參與的情況下執行，並且若已啟用，則支援對 Tableau 驗證進行多因素驗證。若已停用站台的連線用戶端，Bridge 僅能支援 Tableau 使用者名稱和密碼驗證。

**附註：**若已透過 Tableau 身份驗證啟用多重身份驗證 (MFA)，則 Bridge 用戶端必須執行 Tableau Bridge 版本 2021.1 及更高版本。有關具有 MFA 的 Tableau 的詳細資訊，請參閱[關於多重要素驗證和 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/security_auth.htm#mfa_requirement)。

## 關於重新整理權杖過期

連線的用戶端工作階段由 重新整理權杖。從連線的用戶端成功登入 Tableau Cloud 後會產生重新整理權杖。如果重新整理權杖在 14 天內未使用就會過期。重新整理權杖過期後，需要從連線的用戶端重新登入 Tableau Cloud。

如果定期使用 重新整理權杖，其有效期取決於站台的啟動時間。使用 2023 年 6 月 (Tableau 2023.2) 或更高版本啟動的站台產生的重新整理權杖將在 180 天後過期。所有其他站台上產生的重新整理權杖將在一年後過期。

重新整理權杖過期後，使用者必須從連線的用戶端登入才能重新建立與 Tableau Cloud 經過驗證的連線。

## 選取不允許連線的用戶端

網站管理員可以停用此功能，以要求使用者在每次存取 Tableau Cloud 時顯式登入。

如果您的站台上啟用了 SAML，並且您希望在從 IdP 的 SAML 目錄移除了使用者後使用者無權存取 Tableau Cloud，則建議不要選擇允許的連線用戶端。

1. 使用網站管理員認證登入 Tableau Cloud。
2. 選取「設定」，然後選取「驗證」索引標籤。
3. 在「連線的用戶端」下，清除「讓用戶端自動連線到此 Tableau Cloud 網站」核取方塊。

如果選取不使用連線的用戶端，請記住以下幾點：

- 一些用戶端提供了「儲存我的資訊」核取方塊，使用者可以選中該核取方塊以記住他們的使用者名。使用者始終需要提供其密碼。
- 對於設定為使用 SAML 驗證進行單一登入的網站，使用者可在首次登入後直接存取網站。如果使用者未透過選取「登出」連結顯式登出，則可以這樣做。

## 移除使用者的已連線用戶端

站台管理員可以移除與特定使用者關聯的已連線用戶端（重新整理權杖），例如，如果該使用者不再是該站台的成員或看到有關超出其帳戶中最大用戶端數量的訊息。

1. 選取「使用者」，並在「網站使用者」頁面上選取使用者顯示名稱上的連結。
2. 在該使用者的頁面上，選取「設定」索引標籤。
3. 在「連線的用戶端」部分，移除相應的用戶端。

使用者也可以轉到其自己的帳戶設定頁面來移除特定用戶端。

## 監視重新整理權杖的使用情況

如果有含有 Advanced Management 的 Tableau Cloud，可以使用活動記錄檔來監視重新整理權杖的使用情況。活動記錄檔中獲取重新整理權杖使用情況的事件包括但不限於：發行權杖、兌換權杖和撤銷。有關事件詳情，請參閱[活動記錄檔站台事件類型參考](https://help.tableau.com/current/online/zh-tw/activity_log_schema.htm)。

## 另請參閱

[登入 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_signin.htm)

[OAuth 連線](https://help.tableau.com/current/online/zh-tw/protected_auth.htm)