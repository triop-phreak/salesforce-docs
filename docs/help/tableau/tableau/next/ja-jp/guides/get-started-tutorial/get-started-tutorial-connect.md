---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4f5b750b604608cfa590610edf0196172913bfaedce29fde14c6c2496f3c9be
title: "ステップ 1: サンプル データ ソースへの接続"
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/guides/get-started-tutorial/get-started-tutorial-connect.md
canonical_url: https://help.tableau.com/v0.0/guides/get-started-tutorial/ja-jp/get-started-tutorial-connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7364f7a59f3670aa392d51d713d4e2a50e91617c60d8ef10ae6634078e3c34c1
description: "Tutorial step 1: connect to a sample data source in Tableau Desktop."
---
[メイン コンテンツに進む](#main-content)

# ステップ 1: データへの接続

あなたは上司から会社の全体的な売上と収益性を調べ、改善が必要な重点エリアを特定するよう依頼されました。大量のデータがあっても、どこから手をつければよいかわからない場合があります。まず、Tableau Desktop Free Edition をダウンロードすることから始めます。

関連リソースとビデオについては、「[Tableau Desktop でのデータへの接続](https://www.tableau.com/ja-jp/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089)」を参照してください。

## Tableau Desktop を開いて開始する

Tableau Desktop を開いて最初に目に入るのは、[スタート ページ](https://help.tableau.com/current/pro/desktop/ja-jp/environment_startpage.htm)です。ここでは、Tableau がデータにアクセスするために必要なコネクタを選択します。

![Tableau スタート ページ](/tableau/next/ja-jp/guides/get-started-tutorial/ja-jp/Img/gs_Connect1.png)

スタート ページでは、さまざまなオプションが提供されており、そこから選択することができます。

**1.** **Tableau アイコン。**任意のページの左上隅にある ![Tableau ロゴのアイコン](/tableau/next/ja-jp/guides/get-started-tutorial/ja-jp/Img/gs_Connect2.png) をクリックすると、スタート ページと作成ワークスペースが切り替わります。

**2.** **\[接続**\] ペイン

- Microsoft Excel、PDF、空間ファイルなどのファイル内のデータに接続します。
- Google Drive、Amazon Redshift、Oracle などのサーバーベースのプラットフォームにあるデータ、または Tableau Cloud や Tableau Server にパブリッシュされたデータ ソースに接続します。
- 以前に接続したことのあるデータ ソースに接続します。

Tableau は、さまざまな場所に保存された広範な種類のデータへの接続機能をサポートします。\[接続\] ペインには接続先として最も一般的な場所がリストされます。また、\[詳細\] リンクをクリックすると、その他のオプションが表示されます。データ ソースへの接続の詳細については、このチュートリアルの[「学習ライブラリ」](https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-next.htm)を参照してください。

**3.** クイック スタート **アクセラレーター**: 独自のデータに接続できる事前作成されたテンプレート。

**4.** クイック スタート **サンプル ワークブック**: Tableau Desktop に付属するサンプル ワークブック。

**5.** **オープン**: 最近開いたワークブック。

**6.** **ディスカバー**: その他のリソース。

\[接続\] ペインの \[保存されたデータ ソース\] で **\[サンプル - スーパーストア\]** をクリックして、サンプル データセットに接続します。「スーパーストア」には、架空の小売会社内で改善が必要な重点エリアの特定に使用できる、商品や顧客、売上などに関する情報が含まれています。

[\[Tableau Public のサンプル データ\]](https://public.tableau.com/app/learn/sample-data) ページにある「スーパーストア」のデータセットをダウンロードするには、Microsoft Excel コネクタを使用します。

![サンプル - スーパーストア にリストされているスーパーストア](/tableau/next/ja-jp/guides/get-started-tutorial/ja-jp/Img/gs_Connect_Superstore.png)

**\[サンプル - スーパーストア\]** を選択すると、画面は次のようになります。

![空白のワークシート](/tableau/next/ja-jp/guides/get-started-tutorial/ja-jp/Img/gs_Connect4.png)

詳細: Tableau はデータにどのような処理を行うのでしょうか。

データに接続した後、Tableau は以下の処理を行います。

- 新しいワークシートを開きます。最初のビューを作成できる空白の状態です。
- 接続先のデータ ソースを表示します。複数のデータ ソースを使用している場合は、ここにそれらがすべてリストされます。
- データ ソースの列を左側の **\[データ\]** ペインに追加します。列はフィールドとして追加されます。
- データに対して、データ型 (日付、数値、文字列など) や役割 (ディメンションやメジャー) を自動的に割り当てます。(これらの用語については、後で詳しく説明します。)

データの詳細を確認する場合は、左下隅の **\[データ ソース\]** ページを選択できます。ここでは、データの最初の 1,000 行を表示でき、一部の分析を好きなように実行できます。フィールドの並べ替えまたは非表示、フィールドを複数の列に分割する、列ヘッダーの名前変更などのすべての操作を、元のデータ ソースを変更せずに実行できます。Tableau 内の処理は Tableau 内に留まり、データは安全です。

詳細を確認するために **\[データ ソース\]** ページに移動したい場合は、**\[シート 1\]** のタブをクリックすると開始した場所に戻ります。

データ ソースページの詳細については、[「学習ライブラリ」](https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-next.htm)参照してください。

詳細: 自分のデータを準備します

自分のデータ ソースに接続すると、Tableau でデータ ソースに接続する前に、いくつかの準備作業を行う必要があります。これは、Tableau が操作するデータを正しく表示できるよう、データに関する推測を行うためです。

データの準備の詳細については、[「学習ライブラリ」](https://help.tableau.com/current/guides/get-started-tutorial/ja-jp/get-started-tutorial-next.htm)を参照してください。

[ステップ 2: ドラッグ アンド ドロップによる初期表示](https://help.tableau.com/v0.0/guides/get-started-tutorial/ja-jp/get-started-tutorial-drag.htm)に続きます。