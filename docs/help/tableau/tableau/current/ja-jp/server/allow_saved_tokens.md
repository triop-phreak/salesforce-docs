---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1b171e18abd761dd182ac2b1d37618d1a492767957dd0d45e76e7951c91a3ef
title: 保存済みアクセス トークンの許可
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server/ja-jp/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9dc9950cfb1fcc93bc151f8248b9cda1a6fd1c64d7580050f8d951dff4f8fb61
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[メイン コンテンツに進む](#main-content)

# 保存済みアクセス トークンの許可

OAuth 用の Tableau Server を構成したら、OAuth 認証資格情報の管理をユーザーに許可するか、または一元的に管理するかを決定できます。ユーザーに自分の認証資格情報の管理を許可する場合は、ユーザー プロフィール設定をサーバーから有効化する必要があります。

**注:** OAuth データ接続を有効にするようにまだサーバーを構成してない場合は、次の関連するトピックを参照してください。

**注**: 現在 Tableau への OAuth 接続では、使い捨ての更新トークンはサポートされていません。ほとんどの場合、代わりにローリング更新トークンを使用するように ID プロバイダー (Okta や Redshift IDC など) を設定できます。詳細については、プロバイダーの OAuth ドキュメントを参照してください。

1. Tableau Server にサーバー管理者としてサインインします。
2. **単一のサイト**:\[設定\] \> \[全般\] をクリックします。
    
    **マルチサイト**: サイト メニューで、**\[管理\]** をクリックします。**\[すべてのサイト\]** を選択し、\[設定\] > \[全般\] をクリックします。
3. \[データ ソースの保存された認証資格情報\] セクションで、以下を選択します。
    
    - \[データ ソースのパスワードの保存をユーザーに許可\] (ユーザーがデータ ソースとともに個別の認証資格情報を保存できるようにします)。
    - データ ソースの OAuth アクセス トークンの保存をユーザーに許可する
    
    ![](/tableau/current/ja-jp/server/ja-jp/Img/allow_saved_tokens.png)
4. \[保存\] をクリックします。

これらのチェック ボックスを選択すると、ユーザーのプロファイル設定には \[認証資格情報の管理\] セクションが表示され、ここでユーザーは OAuth データ接続用のアクセス トークンを追加できます。

![](/tableau/current/ja-jp/server/ja-jp/Img/allow_saved_tokens3.png)

## 認証資格情報の一元管理

サーバー管理者は、OAuth 認証資格情報を一元的に管理することもできます。これは、たとえば、複数のユーザーが同じデータから操作を行い、データ プロバイダー向けの専用のユーザー アカウントがある場合に適しています。

認証資格情報を一元管理するには、次の手順を行います。

- 前の手順で説明したチェック ボックスをオフにします。
- データ ソースをパブリッシュしたあとに、データ情報を編集します。
    
    接続を編集するときは、個々のユーザー名とパスワードではなく、OAuth アクセス トークンを使用する認証資格情報を埋め込みます。

パスワードとアクセス トークンの保存の設定が有効でない場合、ユーザーのプロファイル設定には \[認証資格情報の管理\] セクションは表示されません。

## OAuth 認証用フォワード プロキシ

Tableau Server の Oauth 認証を使用したフォワード プロキシの設定 (Windows のみ) の詳細については、Tableau ヘルプの[「OAuth 認証用フォワード プロキシの設定」](https://help.tableau.com/current/pro/desktop/ja-jp/config_proxy_oauth.htm#server)を参照してください。

## 関連項目

[Google での OAuth の設定](https://help.tableau.com/current/server/ja-jp/config_oauth_google.htm)

[Salesforce.com OAuth を保存済み認証資格情報に変更する](https://help.tableau.com/current/server/ja-jp/config_oauth_sfdc.htm)

[Tableau Server での Snowflake 接続用 OAuth の設定](https://help.tableau.com/current/server/ja-jp/config_oauth_snowflake.htm)

[Intuit QuickBooks Online 向け OAuth の設定](https://help.tableau.com/current/server/ja-jp/config_oauth_qbo.htm)