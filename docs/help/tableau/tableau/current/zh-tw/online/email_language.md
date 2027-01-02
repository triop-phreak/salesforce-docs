---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df9e16f5b498320c1d19a539642643333e14386864aac6d14c19c7e76cab5b4d
title: 設定邀請電子郵件的語言
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/email_language.md
canonical_url: https://help.tableau.com/current/online/zh-tw/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e12da46c1f9b76002a367f88038ffd7afef5eba4304cd4ca9e7a6958aa6614f2
description: Set the default language for invitation emails.
---
[跳至主要內容](#main-content)

# 設定邀請電子郵件的語言

可以設定站台邀請電子郵件（也稱為歡迎通知）的預設語言，此類電子郵件會在將新使用者新增至 Tableau Cloud 站台或 Tableau Cloud Manager (TCM) 租用戶時傳送給他們。為邀請電子郵件通知設定單一語言，或透過 Tableau REST API 或 TCM REST API 為每個使用者設定語言。

## 方法 1：設定站台層級預設語言（僅限 Tableau Cloud）

站台層級電子郵件語言設定可為每個站台邀請電子郵件通知提供可預測的語言。對於未設定個別語言的任何使用者（所有新使用者），新邀請電子郵件通知會使用預設語言。若未設定預設語言，則會以英文（美國）傳送使用者的邀請電子郵件通知。

1. 以站台管理員身分登入 [Tableau Cloud](https://online.tableau.com/)。
2. 在左側瀏覽窗格中，前往設定，並捲動至電子郵件語言。
3. 從語言下拉式功能表中，選取您要用於站台邀請電子郵件通知的語言。
4. 按一下儲存。

## 方法 2：為使用者設定語言

這種依使用者設定的方法可讓您為個別使用者設定語言，例如區域團隊的成員。若未為使用者設定語言，則會以英文（美國）傳送使用者的邀請電子郵件通知。

### Tableau Cloud

作為站台管理員，您可以使用 Tableau REST API 為特定使用者設定語言。以這種方式設定的語言會複寫該使用者邀請電子郵件通知的站台層級電子郵件語言設定。

有關更多資訊，請參閱[「將使用者新增至站台」](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_users_and_groups.htm#add_user_to_site)和[「更新使用者」](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_users_and_groups.htm#update_user)方法。

### Tableau Cloud Manager (TCM)

作為雲端管理員，您可以使用 TCM REST API 為租用戶和站台上的特定使用者設定語言。為 TCM 使用者（雲端管理員）設定語言，即會設定租用戶層級邀請電子郵件通知的語言。為站台使用者設定語言也會設定站台層級邀請電子郵件通知的語言，並覆寫可能已設定的預設站台層級電子郵件語言設定。

有關更多資訊，請參閱[「新增租用戶使用者」](https://help.tableau.com/current/api/cloud-manager/zh-tw/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole)和[「更新租用戶使用者」](https://help.tableau.com/current/api/cloud-manager/zh-tw/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole)方法。