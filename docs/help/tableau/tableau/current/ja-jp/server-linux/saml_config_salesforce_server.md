---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef23a7667e973777374ca04208a0d6be1a38893615a5a800c6f56172a0c7582f
title: Tableau Server で Salesforce IdP を使用した SAML を構成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/saml_config_salesforce_server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/saml_config_salesforce_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdd5b79316bb46195cceb37933a91c63fe881d081849c235140c0e1269e5eb0e
description: Configure Salesforce as a SAML identity provider on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server で Salesforce IdP を使用した SAML を構成する

このトピックでは、Saleforce IdP を使用して Tableau Server で SAML を構成する方法を示すロード マップのステップを説明します。

このトピックでは、Lightning Web Component (LWC) を有効にする方法についても説明します。LWC を使用すると、Salesforce 管理者は Tableau ビジュアライゼーションを Lightning ページに埋め込むことができます。Tableau Server で Tableau Viz LWC 用に SSO が構成されている場合、ユーザー エクスペリエンスはシームレスになります。ユーザーが Salesforce にサインインした後、Tableau の埋め込みビューは、Tableau Server へのそれ以上の認証が行われなくても機能します。

## Salesforce をアイデンティティ プロバイダーとして有効にする

Salesforce を IdP としてまだ設定していない場合は、Salesforce ヘルプ サイトの[「SAML ID プロバイダとしての Salesforce の有効化」](https://help.salesforce.com/articleView?id=sf.identity_provider_enable.htm&type=5)の手順に従います。

Salesforce を SAML IdP として有効にするプロセス中に、証明書を指定するか、Salesforce が SAML で使用するための自己署名証明書を生成します。この証明書 (.crtファイル) とそれに関連するプロバイダー メタデータ ファイル (.xml) をダウンロードします。これらのアセットは次のステップで必要になります。

## Tableau Server で SAML を構成する

前のステップでダウンロードした証明書ファイルとメタデータ ファイルを使用して、[サーバー全体の SAML の構成](https://help.tableau.com/current/server-linux/ja-jp/config_saml.htm)の手順に従います。

構成プロセスの一部として、Tableau Server の SAML エンティティ ID とログイン URL を生成します。これらのアセットは次のステップで必要になります。

(オプション) サーバー全体の SAML を構成したら、Tableau Server でサイト固有の SAML を構成できます。[サイト固有の SAML の構成](https://help.tableau.com/current/server-linux/ja-jp/saml_site_specific.htm)を参照してください。

## Tableau Server を Salesforce の外部クライアント アプリケーションまたは接続アプリケーションとして追加する

Tableau と Salesforce の統合を有効にするには、最初に Salesforce でアプリケーションの統合を有効にする必要があります。外部クライアント アプリを使用することを強くお勧めします。利用可能な場合は、Salesforce 接続済みアプリを使用できます。

### 外部クライアント アプリケーション (推奨)

Salesforce ヘルプのトピック『[外部クライアント アプリケーションとしての SAML SSO サービス プロバイダーの統合](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_saml.htm&type=5)』に記載されている手順に従います。

### 接続アプリケーション (非推奨)

> [!WARNING]
> 
> **重要:** Salesforce の Spring '26 リリース以降、接続アプリケーションの作成には制限が設けられています。既存の接続済みアプリは 2026 年春以降も利用できますが、外部クライアント アプリを使用することを強くお勧めします。詳細については、Salesforce ヘルプの[「2026 年春、接続済みアプリは新しく作成できなくなりました」](https://help.salesforce.com/s/articleView?id=005228017)、[「外部クライアント アプリの作成」](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)、[「接続アプリから外部クライアント アプリへの移行」](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)を参照してください。

Salesforce ヘルプのトピック「[SAML 2.0 を使用した接続アプリケーションとしてサービス プロバイダーを統合](https://help.salesforce.com/articleView?id=sf.connected_app_create_saml_sso.htm&type=5)」に記載されている手順に従います。

このプロセスでは、新しい接続アプリ (Tableau Server) を作成します。いくつかの重要な詳細は次のとおりです。

- \[SAML の有効化\] を選択します
- 前のセクションで Tableau を構成するときに生成したエンティティ ID とログイン URL を入力します。デフォルトでは、ログイン URL は `https://<tableauserver>/wg/saml/SSO/index.html` です。
- IdP 証明書については、Salesforce を SAML プロバイダーとして有効にしたときに指定または生成したものと同じ証明書を必ず選択してください。
- ユーザーが組織から Tableau Server にサインインできるようにするには、適切なプロファイルまたはパーミッション セットを割り当てて、接続アプリへのアクセスを管理します。

## Lightning Web コンポーネントを有効にする

Tableau Server で SAML SSO の LWC を有効にするには、フレーム内認証を有効にする必要があります。LWC を有効にする前に、Tableau Server の最新のメンテナンス リリースにアップグレードしてください。追加バージョンの次の2 つの重要事項に留意してください。

- 最新のメンテナンス リリースを実行していないときに、ユーザーが Chrome ブラウザーを実行して Salesforce Lightning にアクセスしている場合は、Tableau の KB 記事[「Chrome を 80 以降に更新すると、埋め込みビューの読み込みに失敗する」](https://kb.tableau.com/articles/issue/embedded-views-fail-to-load-after-updating-to-chrome-80?lang=ja-jp)を参照してください。
- Tableau Server でサイト固有の SAML を構成して LWC を使用している場合は、Tableau Server 2020.4 以降を実行している必要があります。

Tableau Server で SAM Lを構成したら、次の Tableau サービス マネージャー コマンドを実行してフレーム内認証を有効にします。

`tsm configuration set -k wgserver.saml.iframed_idp.enabled -v true`

`tsm pending-changes apply`

## Tableau ビューを Salesforce に埋め込む

Tableau Server を SSO 用に構成したら、Salesforce org に LWC をインストールし、Tableau ビューを埋め込むことができます。[「Tableau ビューを Salesforce に埋め込む」](https://help.tableau.com/current/pro/desktop/ja-jp/embed_ex_lwc.htm)を参照してください。