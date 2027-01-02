---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3b282927b6b570920affcd696a1da71f3e384a22fba48b24b4ae822a812d78d
title: IBM Netezza Performance Server
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_netezza.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_netezza.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad758600d72416afc58fa990330b533dca474621771c79ea6fbdbf7c87367708
description: Connect Tableau to an IBM Netezza Performance Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# IBM Netezza Performance Server

この記事では、Tableau を IBM Netezza Performance Server のデータベースに接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータベースをホストするサーバーの名前
- データベース名
- ユーザー名とパスワード
- SSL サーバーに接続している場合
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

Windows コンピューター上の Tableau Desktop でこのコネクターを使用します。

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[IBM Netezza Performance Server\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. データベースをホストするサーバーの名前を入力します。
    2. 接続するデータベースの名前を入力します。
    3. ユーザー名およびパスワードを入力します。
        
        SSL サーバーに接続する場合は、\[SSL が必須\] オプションを選択します。
    4. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    5. \[サインイン\] を選択します。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[表\] で、表を選択するかテキスト ボックスを使用して、名前で表を検索します。
    3. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。