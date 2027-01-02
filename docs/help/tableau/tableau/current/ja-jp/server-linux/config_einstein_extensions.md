---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 388635d3b0074ff9bcb14eb938929c9ceae34138e4e7de3c10d1cc7c05fecc58
title: Einstein Discovery 統合の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4aa2b5d463be9fa600f50546307c389ede32ec1c5dae4cc855ccc79457b65c51
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# Einstein Discovery 統合の構成

バージョン 2021.1.0 以降の Tableau Server では Einstein Discovery と統合することができます。ワークブックやダッシュボードの作成者と閲覧者が Einstein Discovery の予測を利用できるようになりました。バージョン 2021.2.0 以降では、Web 上でフローを作成するときに Einstein Discovery 予測も利用できるようになりました。

Tableau の Einstein Discovery は [salesforce.com](http://salesforce.com/) が提供しています。適用条件については、[salesforce.com](http://salesforce.com/) との契約を確認してください。

Tableau Server と Einstein Discovery を統合するには、いくつかの構成手順を実施する必要があります。手順のいくつかは Tableau Server 側で必要であり、手順のいくつかは Einstein Discovery を実行している Salesforce 組織側で必要です。ここでは、ダッシュボードの拡張機能、分析の拡張機能、および Tableau Prep 拡張機能の手順の概要を説明し、サーバーの構成手順が記載されている特定のトピックへのリンクを示します。

Tableau における Einstein Discovery 予測の使用方法 (ライセンス発行とパーミッションの要件を含む) については、Tableau Desktop および Web 作成ヘルプの「[Tableau の Einstein Discovery 予測の統合](https://help.tableau.com/current/pro/desktop/ja-jp/einstein_discovery_predictions.htm)」を参照してください。予測をフローに追加する方法については、[「Einstein Discovery 予測をフローに追加する」](https://help.tableau.com/current/prep/ja-jp/prep_predictions.htm)を参照してください。

## Einstein Discovery ダッシュボードの拡張機能

Einstein Discovery のダッシュボード拡張機能を使用すると、ワークブックの作成者は Tableau で予測をリアルタイムに表示できます。ダッシュボード拡張機能は、Tableau ワークブックのソース データと、Salesforce にデプロイされた Einstein Discovery を利用したモデルを使用して、インタラクティブにオンデマンドで予測を提供します。

Einstein Discovery ダッシュボードの拡張機能を使用するように Tableau Server を構成するには、以下を行う必要があります。

1. Tableau Server で次の手順を実行します。
    1. Tableau Server のデータ接続と拡張機能に対して OAuth の保存済みトークンを有効にします。[保存済みアクセス トークンの許可](https://help.tableau.com/current/server-linux/ja-jp/allow_saved_tokens.htm)
    2. サーバーのダッシュボード拡張機能を有効にします。「[Tableau Server でダッシュボードと Viz の拡張機能を管理する](https://help.tableau.com/current/server-linux/ja-jp/dashboard_extensions_server.htm)」を参照してください。
2. Salesforce で、Einstein Discovery を実行している組織において次の手順を実行します。
    1. [Salesforce.com で CORS を構成して、Einstein Discovery を Tableau Server に統合する](https://help.tableau.com/current/server-linux/ja-jp/config_cors_sfdc.htm)。
    2. Salesforce で、Tableau CRM を実行している組織において接続アプリを作成します。「[ステップ 1: Salesforce でのアプリ統合の構成](https://help.tableau.com/current/server-linux/ja-jp/config_oauth_sfdc.htm#createSF-connectedApp)」を参照してください。
3. Tableau Server で、接続アプリからの情報を使用して、Salesforce の保存済み OAuth 認証資格情報用にサーバーを構成します。「[ステップ 2: Salesforce.com の Oauth 用に Tableau Server を構成する](https://help.tableau.com/current/server-linux/ja-jp/config_oauth_sfdc.htm#configServerSF-SavedOAuth)」

## Einstein Discovery の分析拡張機能

Einstein Discovery 分析拡張機能を使用すると、Tableau の計算フィールドに予測を直接埋め込むことができます。Salesforce にデプロイされたモデルからの予測をテーブル計算スクリプトで要求するには、関連する予測 ID とモデルに必要な入力データを渡します。Salesforce の Model Manager を使用して Tableau のテーブル計算スクリプトを自動生成し、そのスクリプトを Tableau ワークブックで使用できるように計算フィールドに貼り付けます。

Einstein Discovery の分析拡張機能を使用するように Tableau Server を構成するには、以下を行う必要があります。

1. Tableau Server で次の手順を実行します。
    1. Tableau Server のデータ接続と拡張機能に対して OAuth の保存済みトークンを有効にします。[保存済みアクセス トークンの許可](https://help.tableau.com/current/server-linux/ja-jp/allow_saved_tokens.htm)
    2. サーバーの分析拡張機能を有効にし、接続タイプを構成します。[分析拡張機能を使用した接続の構成](https://help.tableau.com/current/server-linux/ja-jp/config_r_tabpy.htm)を参照してください
2. Salesforce で、Einstein Discovery を実行している組織の接続アプリを作成します。[ステップ 1: Salesforce でのアプリ統合の構成](https://help.tableau.com/current/server-linux/ja-jp/config_oauth_sfdc.htm#createSF-connectedApp)を参照してください。
3. Tableau Server で、接続アプリからの情報を使用して、Salesforce の保存済み OAuth 認証資格情報用にサーバーを構成します。「[ステップ 2: Salesforce.com の Oauth 用に Tableau Server を構成する](https://help.tableau.com/current/server-linux/ja-jp/config_oauth_sfdc.htm#configServerSF-SavedOAuth)」

## Einstein Discovery Tableau Prep の拡張機能

_バージョン 2021.2.0 以降の Tableau Server および Tableau Cloud でサポートされています_

Einstein Discovery Tableau Prep の拡張機能を使用すると、ユーザーは Web 上でフローを作成するときに、Einstein 予測をフローに直接埋め込むことができます。

Einstein Discovery Tableau Prep の拡張機能を使用するように Tableau Server または Tableau Cloud を構成するには、次を行う必要があります。

1. Tableau Server で次の手順を実行します。
    1. Tableau Server のデータ接続と拡張機能に対して OAuth の保存済みトークンを有効にします。[保存済みアクセス トークンの許可](https://help.tableau.com/current/server-linux/ja-jp/allow_saved_tokens.htm)を参照してください。
    2. サーバーに対して Tableau Prep 拡張機能を有効にします。[Tableau Prep 拡張機能を有効にする](https://help.tableau.com/current/server-linux/ja-jp/web_author_flows.htm#prep_extensions)参照してください。
2. Salesforce で、Einstein Discovery を実行している組織の接続アプリを作成します。[ステップ 1: Salesforce でのアプリ統合の構成](https://help.tableau.com/current/server-linux/ja-jp/config_oauth_sfdc.htm#createSF-connectedApp)を参照してください。
3. Tableau Server で、接続アプリからの情報を使用して、Salesforce の保存済み OAuth 認証資格情報用にサーバーを構成します。「[ステップ 2: Salesforce.com の Oauth 用に Tableau Server を構成する](https://help.tableau.com/current/server-linux/ja-jp/config_oauth_sfdc.htm#configServerSF-SavedOAuth)」

## このセクションの他の記事