---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a87d05e1581fe9b76c87b7a75072a90157cd0a914b8e0949fa72540c2edf1bfc
title: Web データ コネクタ 3.0 SDK を使用して構築されたコネクタ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3af5f272dd76dac36af297e8fd19d0ea59b0d0890180e3345f1f8bf9b938837
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Web データ コネクタ 3.0 SDK を使用して構築されたコネクタ

Web データ コネクタ 3.0 は、Web データ コネクタの最新版であり、ODBC/JDBC ドライバーではなく API を介して公開される Web アプリケーションおよびサービスのデータに接続できるようにする Tableau ソリューションです。

Web データ コネクタ 3.0 SDK は、Web データに対する独自のカスタム コネクタを構築するために必要なツールを提供します。さらに、パートナーが作成したコネクタを Tableau Exchange から使用できます。

**注:** Web データ コネクタ 3.0 は、2022.3 Tableau リリースの一部です。

## Web データ コネクタ 3.0 について

Web データ コネクタ (WDC) 3.0 では、これまでの Web データ コネクタとは異なり、Tableau コネクタ SDK と同様に、Web データへのカスタム コネクタを構築でき、コネクタを .taco ファイルとしてパッケージ化できます。WDC 3.0 コネクタは、Tableau コネクタ SDK を使用して構築されたドライバー ベースのコネクタと同じように使用でき、独自の Web サーバーでコネクタをホストする必要はありません。

WDC 3.0 コネクタは、他の .taco コネクタと同様に、XML および Javascript や TypeScript ファイルのセットを含む署名済みのパッケージ化された .jar ファイルです。これらのファイルでは、以下を含むコネクタの外観と動作を定義します。

- Web ベースのコネクタ UI
- アプリケーションまたはサービス エンドポイントからデータを取得するための API 呼び出し
- 取得したデータを Tableau 抽出にマッピングする手順

### WDC 3.0 コネクタの制限事項

- Tableau の接続で WDC 3.0 データ ソースを使用する場合、他のデータ ソースに複数の接続を追加することは_できません_。
- Web データ コネクタ 3.0 は抽出専用ですが、他のデータ ソースと同様に、データを視覚化して分析をパブリッシュできます。

## 独自のコネクタを構築する

独自のカスタム コネクタの構築を開始するには、公式の「[Web データ コネクタ 3.0 ドキュメント](https://help.tableau.com/current/api/webdataconnector/ja-jp/index.html)」を参照してください。

## Web データ コネクタ 3.0 SDK を使用して構築されたコネクタを使用する

Web データ コネクタ 3.0 SDK を使用してコネクタを作成した後、次の手順に従って、Tableau でコネクタを使用します。

1. コネクタ ファイル (\[コネクタ名\].taco) をダウンロードします。
2. .taco ファイルを次のディレクトリ (既定の場所) に配置します。
    - 2021.2 以降の場合:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> の場合</th><th>Tableau Prep Builder の場合</th><th>Tableau Server の場合</th></tr><tr><td><ul><li>Windows の場合: C:\Users\[Windows ユーザー]\Documents\マイ Tableau リポジトリ\Connectors</li><li>macOS の場合: /Users/[ユーザー]/Documents/マイ Tableau リポジトリ/Connectors</li></ul></td><td><ul><li>Windows の場合: C:\Users\[Windows ユーザー]\Documents\マイ Tableau Prep リポジトリ\Connectors</li><li>MacOS の場合: /Users//Documents/マイ Tableau Prep リポジトリ/Connectors</li></ul></td><td><ul><li><p>Windows: :\Program Files\Tableau\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - 2021.1 以前の場合:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> の場合</th><th>Tableau Prep Builder の場合</th><th>Tableau Server、Tableau Prep Conductor、Tableau Prep Flow Authoring の場合</th></tr><tr><td><ul><li>Windows の場合: C:\Users\[Windows ユーザー]\Documents\マイ Tableau リポジトリ\Connectors</li><li>macOS の場合: /Users/[ユーザー]/Documents/マイ Tableau リポジトリ/Connectors</li></ul></td><td><ul><li>Windows の場合: C:\Users\[Windows ユーザー]\Documents\マイ Tableau Prep リポジトリ\Connectors</li><li>MacOS の場合: /Users//Documents/マイ Tableau Prep リポジトリ/Connectors</li></ul></td><td><ul><li>Tableau Server:[Tableau_Server_Installation_Directory]/data/tabsvc/vizqlserver/Connectors</li></ul><p>Prep のコネクタを有効にするには、次の場所に taco を追加する必要もあります。</p><ul><li>Tableau Prep Conductor: [Tableau_Server_Installation_Directory]/data/tabsvc/flowprocessor/Connectors</li><li>Tableau Prep Flow Authoring: [Tableau_Server_Installation_Directory]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**注:** コネクタをインストールすると、Tableau のコネクタのリストに表示されます。

WDC ライブラリ、シミュレータ、または開発者サンプルで問題を発見した場合は、[Github で問題を送信してください](https://github.com/tableau/wdc3/issues)。

## データへの Tableau の接続

1. Tableau を起動し、\[接続\] でインストールしたばかりのコネクタの名前を選択します。データ コネクタの完全なリストについては、\[サーバーへ\] の下にある \[詳細\] を選択します。
2. 要求された情報を入力して、\[サインイン\] を選択します。
3. コネクタがデータを Tableau に取り込むまで待機します。
4. シート タブを選択して分析を開始します。

## コネクタの読み込み順序

コネクタのクラスが既に登録されているコネクタのクラスと同じである場合、新しいコネクタは拒否されます。2 つのコネクタがクラス名を共有している場合、最初に読み込まれたコネクタが優先されます。

Tableau は、次の順序でディレクトリごとにコネクタを読み込みます。

1. Tableau のネイティブ コネクタ
2. `C:\Program Files\Tableau\Connectors` (Windows) または`/opt/tableau/connectors` (Linux) にあるコネクタ
3. `My Tableau Repository/Connectors` にあるコネクタ
4. (オプション) `-DConnectPluginsPath` で指定された開発パス内のコネクタ

## 既知の問題 (Tableau Server のみ)

Tableau Server 上の WDC 3.0 ベースのコネクタに接続しようとすると、「Tableau Server (バージョン <バージョン番号>) でこのワークシートの操作中にエラーが発生しました」というエラー メッセージが表示される場合があります。

このエラーは、ワークブックの作成に使用された Web データ コネクタ 3.0 ベースのコネクタが、マルチノード Tableau Server と互換性がないために発生します。この問題は、メンテナンス リリースで解決されました。詳細については、ナレッジ記事「[WDC 3.0 ベースのコネクタを使用して Web 作成を行うと、HTTP 503 を受信し「エラーが発生しました」というエラーが表示される](https://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving-http-status-code-503)」(英語) を参照してください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/public/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/public/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。

- [Tableau コネクタ SDK](https://github.com/tableau/connector-plugin-sdk) - 独自のカスタマイズされたコネクタを構築してテストするための情報とツールを参照してください。
- [Tableau Exchange からパートナーが作成したコネクタを使用する](https://help.tableau.com/current/public/desktop/ja-jp/gallery_connectors.htm) - Tableau Exchange からコネクタを検索してインストールしてください。