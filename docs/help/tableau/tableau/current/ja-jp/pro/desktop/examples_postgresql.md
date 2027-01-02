---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dc032cccb63c8e322af0e605df7cc33183eb11554bf533acc449d936af7d2df
title: PostgreSQL コネクタ - Tableau
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 310da17166d77500c15c2d63a377c83d3a8c928744b912d540efdec1499897ae
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# PostgreSQL

この記事では、Tableau を PostgreSQL データベースに接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続先データベースをホストするサーバーの名前
- データベース名
- 認証方法: 統合認証またはユーザー名とパスワード
- SSL サーバーに接続している場合
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[PostgreSQL\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. 接続対象のデータベースをホストするサーバーの名前を入力します。
    2. データベースの名前を入力します。
    3. サーバーにサインインする方法を選択します。\[統合認証\]を使用するか、\[ユーザー名とパスワード\] を使用するかを指定します。サーバーがパスワードで保護されていて、Kerberos 環境でない場合は、ユーザー名とパスワードを入力する必要があります。
        
        **注:** Mac を使用していて、それがドメインに正しく接続されていない場合、Mac はドメインで Kerberos が使用されていることを認識しないため、\[認証\] ドロップダウン リストは利用できません。
        
        SSL サーバーに接続する場合は、\[SSL が必須\] チェック ボックスをオンにします。
    4. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    5. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[表\] で、表を選択するかテキスト ボックスを使用して、名前で表を検索します。
        
        Tableau バージョン 2019.2 以降では、空間列に接続できます。詳細については、[データベースの空間データへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/maps_spatial_sql.htm)を参照してください。
    3. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

**注:** Tableau はステートフル接続に依存しているため、[pgBouncer](https://www.pgbouncer.org/config.html) を使用することは推奨されていません。Tableau で pgBouncer を使用する必要がある場合は、次の方法で構成する必要があります。

server\_reset\_query=DISCARD ALL (既定)

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。