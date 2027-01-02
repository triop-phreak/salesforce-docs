---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0bb3bff4e23308406cec2d2d8cf0028e71346a298ff1c3a9d485982c6a9c446
title: Salesforce Data 360
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_data_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35bdeaea94e2a6b04fd6a8f3dd22911c271061ccbf7522c387a78dd411824dab
description: Connect Tableau to Salesforce Data 360 (formerly Data Cloud) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Data Cloud
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Salesforce Data 360

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

Salesforce Data Cloud コネクタは、Tableau Desktop 2023.2 でリリースされました。このコネクタは Tableau を Data Cloud にシームレスに接続します。コネクタは Tableau Desktop、Tableau Cloud、Tableau Server、Tableau Prep で利用できます。古い CDP コネクタと比べて、Salesforce Data Cloud コネクタは接続が簡単で、API 名の代わりにオブジェクト ラベルが表示され、クエリが高速化されています。

**注:** Data Cloud は、以前は Customer Data Platform (CDP) と呼ばれていました。Customer Data Platform コネクタは 2023 年 10 月に非推奨になり、Tableau Desktop 2024.2 の新しい接続では利用できなくなり、Tableau Desktop 2024.3 以降は完全に削除されます。CDP コネクタを使用する既存のアセットは、Salesforce Data Cloud コネクタを使用してもう一度作成する必要があります。

Tableau Desktop 2023.1 以前のバージョンを使用している場合は、「[Tableau Desktop (バージョン 2023.1 以前)](#Tableau)」を参照してください。

## Tableau Desktop (バージョン 2023.2 以降)

次のステップを実行して、Salesforce Data 360 に接続します。

1. \[データ\] メニューから \[新しいデータ ソース\] を選択します。(Tableau Desktop を起動したばかりの場合は、このステップを無視してください。)
2. \[接続\] ペインの \[サーバーへ\] セクションで、\[Salesforce Data Cloud\] を選択します。
3. ログインし、プロンプトが表示されたらアクセスを許可します。
4. \[データ スペース\] を選択します。データ スペースは、Data Cloud 内のデータの論理的な分離を表します。データ スペースは、Salesforce の 2023 年 6 月リリース以前にはなかった機能です。
5. Tableau Desktop 2024.1 以降を使用している場合は、\[オブジェクト\] を使用して Data Cloud オブジェクトのタイプでフィルターするか、\[すべてのオブジェクト\] を選択します。

## Tableau Desktop (バージョン 2023.1 以前)

> [!WARNING]
> 
> **警告:** Customer Data Platform (CDP) は 2023 年 10 月に非推奨になり、Tableau Desktop 2024.2 の新しい接続では利用できなくなり、Tableau Desktop 2024.3 以降は完全に削除されます。CDP コネクタを使用する既存のアセットは、Salesforce Data Cloud コネクタを使用してもう一度作成する必要があります。

### ステップ 1: Salesforce Data Cloud JDBC ドライバーをインストールする

**注:**Tableau Desktop のバージョン 2023.1 は、JDBC ドライバーのバージョン 18 以上とのみ互換性があります。

1. Salesforce CDP GitHub サイト [Salesforce-CDP-jdbc](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases) から最新の JDBC ドライバー (Salesforce-CDP-jdbc-\[バージョン\].jar ファイル) をダウンロードします。
2. ダウンロードした Salesforce-CDP-jdbc-\[バージョン\].jar ファイルを次の場所に移動します。

- Windows: `C:\Program Files\Tableau\Drivers`
- macOS: `/Users/[user]/Library/Tableau/Drivers`

**注:** フォルダーの非表示を解除して表示します。

### ステップ 2: Tableau から Salesforce へのアクセスの有効化

Tableau では、Salesforce への接続を確立する際に「接続アプリケーション」機能を利用します。Salesforce ナレッジ ベースの「[Salesforce で Tableau からのアクセスを制御する方法](https://help.salesforce.com/s/articleView?id=004691758&type=1)」で説明されているように、Salesforce が構成されている場合、アクセスは特定のパーミッション セットまたはプロファイルに割り当てられた Salesforce ユーザーに制限されます。

### ステップ 3: Tableau Desktop で Salesforce Data 360 に接続する

1. Tableau Desktop (2021.1 以降) を起動します。
2. \[接続\] > \[サーバーへ\] に移動し、\[Salesforce CDP\] を選択します。
3. \[Salesforce CDP\] ダイアログで、\[認証\] セクションで \[_OAuth_\] が選択され、\[OAuth インスタンスの URL\] セクションで _https://login.salesforce.com_ が選択されていることを確認します。
4. \[サインイン\] をクリックして、Web ブラウザーでペインを開きます。
5. ユーザー名とパスワードを入力して Salesforce にサインインします。
6. \[許可\] を選択します。
7. ブラウザー ペインを閉じます。

Tableau Desktop が Salesforce Data 360 に接続され、Tableau の操作を実行できるようになりました。

## Tableau Cloud と Tableau Server

Tableau Cloud Web 作成を使用した接続は、Tableau Desktop と似ています。

- **Tableau Cloud:**[Tableau Cloud Web 作成を Data Cloud に接続する](https://help.tableau.com/current/online/ja-jp/config_oauth_sfdc_cdp_online.htm)

Tableau Server には追加の構成が必要です。詳細については、次のリンクを参照してください。

- **Tableau Server (Windows)**: [Tableau Server を Data Cloud に接続する](https://help.tableau.com/current/server/ja-jp/config_oauth_sfdc_cdp.htm)
- **Tableau Server (Linux)**: [Tableau Server を Data Cloud に接続する](https://help.tableau.com/current/server-linux/ja-jp/config_oauth_sfdc_cdp.htm)

## 次のステップ

### アクセラレーターを使用してデータ インサイトを迅速に取得する

アクセラレーターを使用すると、データをすばやく視覚化できます。Tableau アクセラレーターは、データ分析を迅速に開始できるように設計された、事前に構築済みのダッシュボードです。特定の業界やエンタープライズ アプリケーションに合わせて調整されています。アクセラレーターは、サンプル データで構築されています。それらを自社のデータに置き換えると、最小限の設定でインサイトを得ることができます。アクセラレーターは [Tableau Exchange](https://exchange.tableau.com/) で入手できます。アクセラレータの詳細については、「[アクセラレーターを使用してデータを迅速に可視化する](https://help.tableau.com/current/online/ja-jp/accelerators.htm)」を参照してください。以下の Salesforce Data Cloud アクセラレーターをお試しください。

#### Salesforce Data Cloud ID 解決アクセラレーター

Identity Resolution アクセラレーターを使用すると、Salesforce Data Cloud の ID 解決がビジネスでどのように機能しているかを調べることができます。取り込まれたソース、それらが統合された個人にどのように寄与しているか、およびその構成を表示できます。詳細については、「[Salesforce Data Cloud Identity Resolution](https://exchange.tableau.com/products/624)」を参照してください。

#### Salesforce Data Cloud Email Marketing Campaign アクセラレーター

Salesforce CDP Email Marketing Campaigns アクセラレーターを使用すると、メール キャンペーンの効率性をエンド ツー エンドで監視できます。コンバージョン率の高いキャンペーンや、時系列でのメールの傾向などを調べることができます。詳細については、「[Salesforce Data Cloud Email Marketing Campaigns](https://exchange.tableau.com/products/688)」を参照してください。

#### Salesforce Data Cloud Customer Engagement アクセラレーター

このアクセラレーターは、マーケティング チームとセールス チームが、以下のチャネルにおける顧客のエンゲージメント レベルを包括的に把握するための探索的ダッシュボードです。

- 売上
- メール
- メッセージ (SMS)
- Web サイト
- プッシュ通知

このアクセラレーターを使用すると、これらのチームが、顧客とのやりとりに最適なチャネルを選択して、適切なメッセージを開発し、ロイヤリティと保持率を高めるためのポジティブなカスタマー エクスペリエンスを実現できます。詳細については、「[Salesforce Data Cloud Customer Engagement](https://exchange.tableau.com/products/727)」を参照してください。

### 関連項目:

- Salesforce ヘルプ: [顧客データ プラットフォームで Tableau を設定する](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=ja_JP)
- Salesforce ヘルプ: [Tableau で顧客データ プラットフォームのデータを使用する](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=ja_JP)