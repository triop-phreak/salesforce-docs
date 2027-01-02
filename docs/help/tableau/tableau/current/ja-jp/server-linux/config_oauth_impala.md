---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a1c76ecd26bfb3f3d25c5792817157d6b07c2722a185ef3ae80a64bc86a4c48
title: Impala 用に外部 OAuth を構成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/config_oauth_impala.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ace75a9f0833265fbf6f38cfbc6fc3c1850e160ed507f21c06c22e128b27052a
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Impala 用に外部 OAuth を構成する

Tableau Desktop および Tableau Server では 2025.3 以降から、Tableau Cloud では 2026.1 以降から、OAuth 2.0/OIDC を使用して、外部 ID プロバイダーから Impala に ID をフェデレーションすることができます。

ID プロバイダーによって、統合を設定するために必要な手順は異なります。これはおおまかな概要です。

## Impala で IdP を構成する

Impala での IdP の構成の詳細については、Cloudera ドキュメントの「[OAuth 認証の構成 (英語)](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Impala で OAuth を構成するための Cloudera ドキュメントへのリンク")」を参照してください。

## IdP を設定する

1. IDP で Tableau Desktop、Tableau Server または Tableau Cloud の OAuth クライアントを作成します。Tableau Desktop クライアントでは、[`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) を有効にし、`http://localhost` リダイレクトを使用する必要があります。
2. Tableau OAuth 構成ファイルを作成します。作成方法の詳細については、[GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "GitHub の OAuth のドキュメント") の[「OAuth の設定と使用方法」](https://tableau.github.io/connector-plugin-sdk/docs/oauth)(英語)、および[こちら](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "GitHub の OAuth の例")の例を参照してください。他の IDP の例も歓迎します。
    
    1. Tableau OAuth 構成 ID には必ず「`custom_`」というプレフィックスを付けてください。
        
        **注:** OAuth 構成 ID の最大文字数は 36 文字です。これより長い ID ではエラーが発生しない可能性がありますが、機能しません。
    2. IDP が動的 localhost ポートをサポートしている場合、`OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL` を無効にします。IDP がサポートしていない場合は、構成ファイルおよび IDP の許可リストにいくつかの localhost コールバック URL を追加してください。
3. Desktop ホスト (Tableau Desktop、Tableau Prep Builder、Tableau Bridge) 上の各アプリケーションに関連付けられた `OAuthConfigs` フォルダー、およびサイト設定ページを介して OAuth を使用する各 Tableau Server および Tableau Cloud サイトに、新しい Tableau OAuth 設定ファイルをインストールします。詳細については、「[Tableau Desktop 上のカスタム OAuth 構成](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop)」および「[サイト レベルの OAuth クライアント](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients)」を参照してください。

## Impala への接続

ユーザーは、\[OAuth を使用してサインイン\] を選択し、以前にインストールされた OAuth プロバイダーを選択する必要があります。

![](/tableau/current/ja-jp/server-linux/ja-jp/Img/impala_oauth_connect.png)