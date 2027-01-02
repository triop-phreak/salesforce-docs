---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 494e17969b4c57d15457e97defe3f863a9140675b7bd5dc72c847747a6aaa269
title: 無効なユーザー (SharePoint または C#)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bff9c5851f6a1258101d5d7ba3ed68ca8c0965aa93f6b149323117a045dcd78
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# 無効なユーザー (SharePoint または C#)

Tableau Server で信頼できる認証を構成している場合に、このエラーが発生する可能性があります。

SharePoint .dll のサンプル コードは次の GET 要求を参照しています。

SPContext.Current.Web.CurrentUser.Name

上記の要求によって、現在の Windows Active Directory ユーザーの表示名が返されます。ログイン ID を使用する場合は、コードを次のように変更する必要があります。

SPContext.Current.Web.CurrentUser.LoginName

変更後、SharePoint .dll を再コンパイルします。