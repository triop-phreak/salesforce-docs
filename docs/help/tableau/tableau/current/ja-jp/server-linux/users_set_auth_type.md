---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45b02fb75e0bb9828e202f3381a27b9c522338a65e11439a304061835f1fbebb
title: ユーザーの認証タイプを SAML 用に設定する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3f5ec0d639ece7ac773092674cc2e7068245141df31ec3a19df60d9e836d14e
description: Set the authentication method for users on a Tableau Cloud site.
---
[メイン コンテンツに進む](#main-content)

# ユーザーの認証タイプを SAML 用に設定する

サイト固有の SAML 用に構成されているサイトでは、管理者がユーザーの認証タイプを指定できます。たとえば、Tableau Server がサイト固有の SAML およびサーバー全体の SAML がどのように構成したかによって、管理者はサイト固有の SAML を使用して認証するユーザー、およびサーバー全体の SAML を使用して認証するユーザーを指定できます。

認証方式は、Tableau Server へのユーザーの追加時やその後の任意のタイミングで割り当てることができます。

1. Tableau Server サイトにサインインし、**\[ユーザー\]** を選択します。
2. \[サイト\] \[ユーザー\] ページで、認証タイプを割り当てたり変更したりするユーザーの隣にあるチェック ボックスを選択します。
3. \[アクション\] メニューで、\[認証\] を選択します。
    
    ![認証オプションを含むアクション メニュー。](/tableau/current/ja-jp/server-linux/ja-jp/Img/users_set_authentication.png)
4. \[認証\] ダイアログ ボックスで \[サイト SAML\] または \[サーバー既定\] を選択します。

## 注

- サイト固有の SAML を使用して認証するユーザーは、1 つのサイトにのみ所属できます。ユーザーが複数のサイトに所属する必要がある場合、認証タイプをサーバーの既定に設定します。サーバー管理者によってサイト固有の SAML がどのように構成されたかによって、サーバーの既定はローカル認証またはサーバー全体の SAML のいずれかになります。
- ユーザーの認証をサイト固有の SAML に変更すると、そのユーザーが次にサインインする際、認証資格情報を入力するためにアイデンティティ プロバイダーのサイトにリダイレクトされます。