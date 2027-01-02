---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09c9b1e1626921c438d82b9339f40795c5038bb2ea9e3476172f548c682e53c5
title: Google アナリティクス 4
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e31e4e4e371e5ddbd5ec1178a63f219bb4954945b5d3145f9f0b2e5aa7f5f0ad
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Google アナリティクス 4

**注:** Tableau は、Google API を使用したり、Google API から他のアプリに情報を転送したりする場合、「[Google API サービスのユーザーデータに関するポリシー](https://developers.google.com/terms/api-services-user-data-policy)」と限定的な使用に関する要件に従います。

この記事では、Tableau を Google Analytics 4 に接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- Google アナリティクスのメール アドレスとパスワード

## 推奨事項

### カスタム OAuth クライアントを設定して会社の IT ポリシーを適用する

カスタム OAuth クライアントを使用すると、独自の IT ポリシーに従って OAuth 設定を制御できます。独自の OAuth クライアントを使用するオプションにより、Tableau のリリース サイクルや、Tableau の OAuth クライアントのローテーション スケジュールに縛られることがなくなります。独自の OAuth クライアントを設定する方法については、[「サイトのカスタム Oauth の構成」](https://help.tableau.com/current/server/ja-jp/config_oauth_google.htm#custom)を参照してください。

## 接続してデータ ソースを設定する

1. Tableau を起動し、**\[接続\]** で、**\[追加のコネクタ\]** のリストから **\[Google アナリティクス 4\]** を選択します。
2. **\[Tableau のインストールと再起動\]** を選択し、コネクタをインストールします。
3. Tableau の再起動後、**\[接続\]** で、インストールされたコネクタのリストから **\[Google アナリティクス 4\]** を選択します。
4. Google メール アドレスとパスワードを入力してサインインします。
5. パーミッション ボックスをオンにして、Tableau が Google アナリティクスのデータを表示したり、ダウンロードしたりできるようにします。
6. Google アナリティクス 4 のダイアログ ウィンドウの手順に従って接続を完了します。

1. **\[アカウント\]** と **\[プロパティ\]** を選択します。
2. **\[日付範囲\]** で、既定の日付範囲または特定の日付を選択します。

日付範囲には、固定開始日と終了日を指定できます。終了日は、固定開始日または更新日 (つまり、接続が作成または更新された現在の日付) を基準とした日付です。

4. ディメンションとメトリクス (メジャー) を追加します。
    
    **注:** ディメンションとメジャーの中には、一緒に使用できないものもあります。詳細については、Google Developers Web サイトの[「ディメンションおよびメトリクス リファレンス ガイド」](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/)を参照してください。
5. 接続属性を確認し、**\[接続\]** を選択します。

1. (任意) **\[データ ソース\]** ページで、ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。
    
    たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
2. シート タブを選択して分析を開始します。シート タブを選択すると、Tableau は抽出を作成してデータをインポートします。

**注:** Tableau では、Google アナリティクス 4 用の抽出のみがサポートされます。データを更新するには、抽出を更新します。詳細については、[「データの抽出」](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm)を参照してください。

## Google アナリティクス 4 のトラブルシューティング

### レポート タイプ

Google アナリティクス 4 コネクタは、Google アナリティクス データ API の基本的なコア レポート機能を使用しています。現在、コホート、ピボット、リアルタイム、およびファネル レポートはサポートされていません。

## 割り当て

Google アナリティクス 4 コネクタの使用には、コア割り当てカテゴリの Google アナリティクス データ API 割り当てが適用されます。追加の詳細については、[Google アナリティクス データ API に関するガイド](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)を参照してください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/public/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/public/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。

[Google アナリティクスを活用する５つのヒント](https://www.tableau.com/ja-jp/learn/whitepapers/5-tips-get-more-google-analytics) - Tableau ホワイトペーパーをお読みください (登録またはサインインが必要です)。