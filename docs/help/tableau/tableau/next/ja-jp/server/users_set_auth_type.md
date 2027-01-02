---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47d5b1cd463319347270551702e5d404112b1144d43c6c953517e7c1a34124a5
title: ユーザーの認証タイプを SAML 用に設定する
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 997bfc2da8fae4a02eb8bd6761fb8d606ecf1fbdae98d86f1f0a7ae2f57e5278
description: Set the authentication method for users on a Tableau Cloud site.
---
[メイン コンテンツに進む](#main-content)

# ユーザーの認証タイプを SAML 用に設定する

サイト固有の SAML 用に構成されているサイトでは、管理者がユーザーの認証タイプを指定できます。たとえば、Tableau Server がサイト固有の SAML およびサーバー全体の SAML がどのように構成したかによって、管理者はサイト固有の SAML を使用して認証するユーザー、およびサーバー全体の SAML を使用して認証するユーザーを指定できます。

認証方式は、Tableau Server へのユーザーの追加時やその後の任意のタイミングで割り当てることができます。

1. Tableau Server サイトにサインインし、**\[ユーザー\]** を選択します。
2. \[サイト\] \[ユーザー\] ページで、認証タイプを割り当てたり変更したりするユーザーの隣にあるチェック ボックスを選択します。
3. \[アクション\] メニューで、\[認証\] を選択します。
    
    ![認証オプションを含むアクション メニュー。](/tableau/next/ja-jp/server/ja-jp/Img/users_set_authentication.png)
4. \[認証\] ダイアログ ボックスで \[サイト SAML\] または \[サーバー既定\] を選択します。

## 注

- サイト固有の SAML を使用して認証するユーザーは、1 つのサイトにのみ所属できます。ユーザーが複数のサイトに所属する必要がある場合、認証タイプをサーバーの既定に設定します。サーバー管理者によってサイト固有の SAML がどのように構成されたかによって、サーバーの既定はローカル認証またはサーバー全体の SAML のいずれかになります。
- ユーザーの認証をサイト固有の SAML に変更すると、そのユーザーが次にサインインする際、認証資格情報を入力するためにアイデンティティ プロバイダーのサイトにリダイレクトされます。