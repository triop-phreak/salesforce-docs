---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9288f99bcadbd93746dc986db2fd3d788a20f627465f4a386e0d06e88c3e0cec
title: 針對 SAML 設定使用者驗證類型
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a449d81cff512e40c6e30d2fec52f141f8b686462289d024007a4cc0d84d0c5
description: Set the authentication method for users on a Tableau Cloud site.
---
[跳至主要內容](#main-content)

# 針對 SAML 設定使用者驗證類型

在為網站特定 SAML 設定的網站上，管理員可以指定使用者的驗證類型。例如，如果為網站特定的 SAML 和伺服器範圍的 SAML 設定了 Tableau Server，則管理員可以指定哪些使用者使用網站特定的 SAML 進行驗證，哪些使用者使用伺服器範圍的 SAML 進行驗證。

可以在向 Tableau Server 新增使用者時指派驗證方法，也可以在之後的任何時間這樣做。

1. 在登入 Tableau Server 站台時，選取 **\[使用者\]**。
2. 在 站台使用者頁面中選中要向其指派變更的使用者旁邊的核取方塊。
3. 在 \[動作\] 功能表上，選取 \[驗證\] 。
    
    ![含身分驗證選項的動作功能表。](/tableau/next/zh-tw/server-linux/zh-tw/Img/users_set_authentication.png)
4. 在 \[驗證\] 對話方塊中，選取 \[網站 SAML\] 或 \[伺服器預設值\]。

## 說明

- 使用特定於網站的 SAML 進行驗證的使用者只能屬於一個網站。如果使用者需要屬於多個網站，請將其驗證類型設定為伺服器預設值。根據伺服器管理員設定特定於網站的 SAML 的方式，伺服器預設值為本機驗證或伺服器範圍 SAML。
- 如果將使用者的驗證變更為網站特定的 SAML，則下次使用者登入時，使用者將被帶到您的身分識別提供者的網站以提供其認證。