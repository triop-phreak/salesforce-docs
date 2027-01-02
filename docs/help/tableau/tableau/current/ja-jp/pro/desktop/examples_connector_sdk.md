---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e8e7abf126bbc6c4f0b78a4037eec2d8702abee2ceaaf7664c75e31a7f0d4fb
title: Tableau コネクタ SDK を使用して構築されたコネクタ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_connector_sdk.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8e98f094f4f013854f95d5de93a1468f92974c3b71b002b91e2e6a5a9bf439d
description: Use and install connectors built with the Tableau Connector SDK from the Tableau Exchange.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Tableau コネクタ SDK を使用して構築されたコネクタ

Tableau には、ほぼすべての場所のデータを視覚化できる優れた接続性があります。Tableau は、多数の組み込みコネクタとパートナーが作成した追加のコネクタ ([Tableau Exchange](https://extensiongallery.tableau.com/) で入手できます) に加えて、カスタマイズされたコネクタを Tableau コネクタ SDK で構築するためのツールを提供します。

**注:** Tableau コネクタ SDK を使用して構築されたコネクタは、データに接続できるように Tableau にプラグインを接続するため、プラグインとも呼ばれます。

## Tableau コネクタ SDK とコネクタ ファイルについて

Tableau コネクタ SDK を使用すると、カスタム コネクタを構築できます。パートナーが作成したコネクタ (自分または他のユーザーが作成したコネクタ) は、通常、組み込みの Tableau コネクタとほとんど同じ機能をサポートします。これらの機能には、[データ ソースの定義](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm)、[データの視覚化](https://help.tableau.com/current/pro/desktop/ja-jp/getstarted_buildmanual_ex1basic.htm)、[サーバーへのパブリッシュ](https://help.tableau.com/current/pro/desktop/ja-jp/publish_overview.htm) (サーバーにコネクタがある場合) などが含まれます。

各コネクタは、XML ファイルと JavaScript ファイルのセットで構成され、パッケージ化された単一の .jar ファイルに圧縮されて、".taco" ファイル拡張子が付けられます。この TACO ファイルは、開発者が信頼できるパブリック認証局を使用して署名します。XML ファイルと JavaScript ファイルは、次の内容を記述する構成ファイルです。

- データ ソースへの接続を作成するときに、ユーザー入力を収集するために必要になる UI 要素
- 接続に必要なダイアレクトまたはカスタマイズ
- ODBC または JDBC ドライバーを使用して接続する方法

Tableau コネクタ SDK を使用して開発されたコネクタは、SQL を使用してインターフェイスとして機能する ODBC または JDBC ドライバーへの接続に適しています。この基盤テクノロジーは、リレーショナル データベースで適切に機能します。

## パートナー作成コネクタのサポート

パートナーが作成したコネクタは、直接 Tableau ではサポートしていません。ただし、サポートが必要な場合は、詳しい情報を確認できる方法がいくつかあります。

- Tableau Exchange の一部のパートナー ページには、サポートを直接受けることができるリンクが用意されています。
- コネクタに関連付けられているドライバーのダウンロードページで、サポート リンクまたは README ファイルを確認してください。
- Tableau Exchange の開発者 Web サイトのリンクから、コネクタの作成者に連絡してください。

## 独自のコネクタを構築する

独自のカスタマイズされたコネクタを構築するには、GitHub の [Tableau コネクタ SDK](https://github.com/tableau/connector-plugin-sdk) リポジトリにあるツールと手順を使用します。

**注:** SDK、またはいずれかの開発者サンプルに問題が見つかった場合は、[GitHub に問題を報告してください](https://github.com/tableau/connector-plugin-sdk/issues)。

## コネクタを Tableau Exchange に提出する

コネクタを Tableau Exchange に提出する場合は、[Tableau コネクタ SDK で概説されているステップ](https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission)に従います。

## Tableau コネクタ SDK で構築されたコネクタを使用する

Tableau コネクタ SDK を使用してコネクタを作成した後、次の手順に従って、Tableau でコネクタを使用します。

1. コネクタ ファイル (\[コネクタ名\].taco) をダウンロードします。
2. .taco ファイルを次のディレクトリ (既定の場所) に配置します。
    
    <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> の場合</th><th>Tableau Prep Builder の場合</th><th>Tableau Server、Tableau Prep Conductor、Tableau Prep Flow Authoring の場合</th></tr><tr><td><ul><li>Windows の場合: C:\Users\[Windows ユーザー]\Documents\マイ Tableau リポジトリ\Connectors</li><li>macOS の場合: /Users/[ユーザー]/Documents/マイ Tableau リポジトリ/Connectors</li></ul></td><td><ul><li>Windows の場合: C:\Users\[Windows ユーザー]\Documents\マイ Tableau Prep リポジトリ\Connectors</li><li>MacOS の場合: /Users//Documents/マイ Tableau Prep リポジトリ/Connectors</li></ul></td><td><ul><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowminerva\コネクタ</p></li><li><p>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowprocessor\コネクタ</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
3. 接続する前に、ODBC または JDBC ドライバーをインストールしておきます。データの参照元で提供されるドライバーのインストール手順に従います。

コネクタをインストールすると、Tableau のコネクタのリストに表示されます。

## データへの Tableau の接続

1. Tableau を起動し、\[接続\] でインストールしたばかりのコネクタの名前を選択します。データ コネクタの完全なリストについては、\[サーバーへ\] の下にある \[詳細\] を選択します。
2. 要求された情報を入力して、\[サインイン\] を選択します。
3. コネクタがデータを Tableau に取り込むまで待機します。
4. シート タブを選択して分析を開始します。

## コネクタのロード順序について

コネクタのクラスが既に登録されているコネクタのクラスと同じである場合、新しいコネクタは拒否されます。つまり、2 つのコネクタが同じクラス名を共有している場合、最初に読み込まれたコネクタが優先されます。

Tableau は、次の順序でディレクトリごとにコネクタを読み込みます。

1. Tableau のネイティブ コネクタ
2. `C:\Program Files\Tableau\Connectors` (Windows) または`/opt/tableau/connectors` (Linux) にあるコネクタ
3. `My Tableau Repository/Connectors` にあるコネクタ
4. (オプション) `-DConnectPluginsPath` で指定された開発パス内のコネクタ

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。

- [Tableau コネクタ SDK](https://github.com/tableau/connector-plugin-sdk) - 独自のカスタマイズされたコネクタを構築してテストするための情報とツールを参照してください。
- [Tableau Exchange からパートナーが作成したコネクタを使用する](https://help.tableau.com/current/pro/desktop/ja-jp/gallery_connectors.htm) - Tableau Exchange からコネクタを検索してインストールしてください。