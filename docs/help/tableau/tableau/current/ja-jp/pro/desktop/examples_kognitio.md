---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 960ca2f85024886505e9e924950e4f0d85398dde92bc3712687e70c95c3c15f3
title: Kognitio (非推奨)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_kognitio.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_kognitio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8adf597c0277a3f929fdce8d4fe77440fe473b21144b766faa5ddb79eccd96a8
description: Connect Tableau to a Kognitio database and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Kognitio (非推奨)

この記事では、Tableau を Kognitio データベースに接続し、データ ソースを設定する方法について説明します。

> [!WARNING]
> 
> **警告:** Kognitio コネクタは、2023.1 リリースで非推奨になりました。コネクタは廃止されるまで使用できます。コネクタが廃止されると、Tableau ユーザー インターフェイスから削除され、そのコネクタを使用するデータ ソースは期待通りに動作しなくなります。コネクタは通常、非推奨になってから 1 ～ 2 回のリリースを経て廃止されます。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータベースをホストするサーバーの名前
- ユーザー名とパスワード
- SSL サーバーに接続している場合
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Kognitio\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. 接続先データベースをホストするサーバーの名前を入力します。
    2. ユーザー名およびパスワードを入力します。
    3. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    4. \[サインイン\] を選択します。
        
        SSL サーバーに接続する場合は、\[SSL が必須\] チェック ボックスをオンにします。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[スキーマ\] ドロップダウン リストから、スキーマを選択するかテキスト ボックスを使用して、名前でスキーマを検索します。
    3. \[表\] で、表を選択するかテキスト ボックスを使用して、名前で表を検索します。
    4. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。