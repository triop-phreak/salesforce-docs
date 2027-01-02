---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 426d8cabc945be01aeafabf3ba1254dd30f5fd0b61eddefbfaba187fed2a56b4
title: Amazon EMR Hadoop Hive
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_amazonemr.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_amazonemr.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0f5eeec93ad6280458c1b390223ad830162c686996be3aea1e0697727173675
description: Connect Tableau to an Amazon EMR Hadoop Hive database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Amazon EMR Hadoop Hive

この記事では、Tableau を Amazon EMR (Elastic MapReduce) Hadoop Hive データベースに接続してデータ ソースを設定する方法について説明します。

> [!WARNING]
> 
> **重要:** リリース 2026.1 以降、このコネクタは Tableau Cloud でライブ接続や Web 作成に使用できなくなります。Tableau Cloud で Amazon EMR Hadoop Hive のデータを使用する必要がある場合は、Tableau Bridge を使用することをお勧めします。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータベースをホストするサーバーの名前とポート番号
- 認証方法:
    
    - 認証なし
    - Kerberos
    - ユーザー名
    - ユーザー名とパスワード
    - Microsoft Azure HDInsight Service (バージョン 10.2.1 以降)
- 転送オプションは選択する認証方法によって異なり、次が含まれることがあります。
    
    - バイナリ
    - SASL
    - HTTP
- サインイン認証資格情報は選択する認証方法によって異なり、次が含まれることがあります。
    
    - ユーザー名
    - パスワード
    - 領域
    - ホスト FQDN
    - サービス名
    - HTTP パス
- SSL サーバーに接続している場合
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

注: 利用可能な最新のドライバーを使用していることを確認します。最新のドライバーを取得するには、Tableau ドライバー ダウンロード ページで[「Amazon EMR Hadoop Hive」](http://www.tableau.com/ja-jp/support/drivers#awshadoophive)を参照してください。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Amazon EMR Hadoop Hive\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. データベースをホストするサーバー名および使用するポート番号を入力します。
    2. \[認証\] ドロップダウン リストで、使用する認証方式を選択します。要求される情報は、選択する認証方法によって異なります。
    3. \[転送\] ドロップダウン リストが使用できる場合は、使用する転送の種類を選択します。
    4. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    5. \[サインイン\] を選択します。
        
        SSL サーバーに接続する場合は、\[SSL が必須\] オプションを選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。 
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[スキーマ\] ドロップダウン リストで、検索アイコンを選択するかテキスト ボックスにスキーマ名を入力して検索アイコンを選択し、スキーマを選択します。
    3. \[表\] テキスト ボックスで、検索アイコンを選択するか表名を入力して検索アイコンを選択し、表を選択します。
    4. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。
    
    カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

## Hadoop Hive データの操作

### 日付/時刻のデータの操作

Tableau はネイティブで TIMESTAMP および DATE タイプをサポートします。ただし、Hive 内に日付/時刻データを文字列として格納する場合は、ISO 形式 (YYYY-MM-DD) で格納する必要があります。また、DATEPARSE または DATE 関数を使用して文字列を日付/時刻形式に変換する計算フィールドを作成できます。抽出を操作している場合は DATEPARSE()、それ以外の場合は DATE() を使用します。詳細については、[日付関数](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_date.htm)を参照してください。

Hive データ型の詳細については、Apache Hive Web サイトの[「日付」](https://cwiki.apache.org/confluence/display/Hive/Languagemanual+Types#LanguageManualTypes-date)を参照してください。

### NULL 値が返される

Tableau 9.0.1 以降および 8.3.5 以降の 8.3.x リリースで、それより前のバージョンで作成され、Hive がサポートしていない形式で日付/時刻データが文字列として格納されたワークブックを開くと、NULL 値が返されます。この問題を解決するには、フィールド型を文字列に変更し、DATEPARSE() または DATE() を使用して日付に変換する計算フィールドを作成します。抽出を操作している場合は DATEPARSE()、それ以外の場合は DATE() 関数を使用します。

### 高レイテンシの制限

Hive は、バッチ指向システムであり、単純なクエリに非常に迅速な対応で応答することがまだできません。この制限により、新しいデータ セットの探索や計算フィールドの拡張が困難な場合があります。また、新しい SQL-on-Hadoop 技術の一部 (Cloudera の Impala、Hortonworks の Stringer プロジェクトなど) は、この制限に対処するように設計されています。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。