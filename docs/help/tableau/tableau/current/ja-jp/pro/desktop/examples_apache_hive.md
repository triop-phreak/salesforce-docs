---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcdd1cce5ca49ad6968d3f01d7c84f5a406b1b9635762dd4778ab0ced1594584
title: Apache Hive
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_apache_hive.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_apache_hive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e384569b36bb7e3c000ea79bf5b7913bbee01c8d4294bc6c97b818f9f2dd1db
description: Connect Tableau to open-source Apache Hive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Apache Hive

この記事では、Tableau を オープンソース Apache Hive に接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続先のデータベースをホストするサーバーの名前とポート番号
- 認証方法:
    
    - なし
    - 匿名
    - プレーン
    - LDAP
    - 統合 (Kerberos)
- 選択した認証方式に応じたユーザー名とパスワード
- トランスポート モード
- データベース
- SSL サーバーに接続している場合

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] で \[Apache Hive\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. **サーバー**名と**ポート**を入力します。
    2. **認証**方法を選択し、プロンプトが表示されたらユーザー名とパスワードを入力します。
    3. **\[トランスポート モード\]** を選択します。
    4. (オプション) 接続する**データベース**を入力します。
    5. SSL が必要な場合は、\[SSL の使用\] を \[True\] に設定します。
    6. (オプション) SSL サーバー証明書を完全な PEM 形式で指定するか、証明書へのローカル ファイル パスを指定します。指定しない場合、マシンが信頼している証明書はすべて受け入れられます。
    7. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[データベース\] ドロップダウン リストから、データベースを選択します。
    3. \[テーブル\] で、テーブルを選択するか、検索フィールドを使用して名前でテーブルを検索します。
    4. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。