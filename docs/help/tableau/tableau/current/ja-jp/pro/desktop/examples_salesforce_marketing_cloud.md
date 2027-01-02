---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de0ba5740408e650c1d36a99119440229b1c2beadf9e5eff613c966aaeec6e65
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fab6120f5746fb1fb8bc8383b0a67967a28c0f29c8eb5cf862ecf32d79b88394
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Salesforce Marketing Cloud

この記事では、Tableau を Salesforce Marketing Cloud コネクタに接続する方法について説明します。開始するには、コネクタをインストールし、アプリケーション プログラミング インターフェイス (API) 接続を受け入れるようにインスタンスを構成する必要があります。Marketing Cloud コネクタには、プラグイン (.taco ファイル) とドライバーが必要です。

**注:** 多要素認証 (MFA) はサポートされていません。

## 必要なドライバー

ドライバーがコンピューターにインストールされていることを確認します。ドライバーがコンピューターにインストールされていない場合、Tableau で「[ドライバーのダウンロード](https://www.tableau.com/ja-jp/support/drivers)」ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## MFA の回避策

Salesforce Marketing Cloud での MFA の使用に問題がある場合、まず Web UI ログインで MFA を有効にし、次に Tableau Exchange の手順を実施する必要があります。手順を確認するには、次を参照してください。

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### コネクタをインストールする

Tableau でコネクタをインストールするには、次の手順を実行します。

1. Tableau の **\[接続\]** パネルで、**\[サーバーへ\]** セクションを見つけます。
2. 接続リストから \[詳細\] を選択し、**\[Salesforce Marketing Cloud\]** を選択します。必要に応じて、Tableau でコネクタをインストールして再起動します。
3. 表示されるダイアログに次の情報を入力します。
    1. \[ユーザー\] に、Marketing Cloud API ユーザーの名前を入力します。
    2. \[パスワード\] に、Marketing Cloud の API ユーザー アカウントに関連付けられているパスワードを入力します。
    3. \[サブドメイン\] に、Marketing Cloud で構成サマリーの SOAP ベース URI の一部としてリストされているサブドメインを入力します (例: `https://<<SubDomain>>.soap.marketingcloudapis.com/`)。
4. \[サインイン\] をクリックして、接続の作成を完了します。

## Marketing Cloud インスタンスを構成する

Marketing Cloud コネクタに API 統合を構成し、適切な権限を付与する必要があります。構成が完了すると、インスタンスには、Tableau のコネクタ ダイアログに入力できるサブドメイン値が設定されます。

Salesforce Marketing Cloud の[ドキュメント](https://deDeveloper.salesforce.com/docks/marketing/marketing-cloud/groups.html "Salesforce Marketing Cloud サブドメインのドキュメントへのリンク")を使用して、サブドメインを特定します。

**注:** Marketing Cloud 管理者のみがサブドメインを構成できます。

## データの更新

Tableau は、Marketing Cloud コネクタのデータ抽出接続のみをサポートします。データを更新するには、抽出を更新します。詳細については、「[抽出の更新](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_refresh.htm)」を参照してください。更新スケジュールの詳細については、[「ワークブックをパブリッシュする際に抽出更新をスケジュールする」](https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_schedules.htm)を参照してください。

#### 関連項目

- [データ ソースのセットアップ](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。
- Salesforce ヘルプ: [顧客データ プラットフォームで Tableau を設定する](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=ja_JP)
- Salesforce ヘルプ: [Tableau で顧客データ プラットフォームを有効にする](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=ja_JP)
- Salesforce ヘルプ: [Tableau で顧客データ プラットフォームのデータを使用する](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=ja_JP)