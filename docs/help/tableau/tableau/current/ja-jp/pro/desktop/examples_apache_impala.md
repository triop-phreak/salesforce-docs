---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33109c12d88d1accca069c406b0ef291700496f16a4132acbbd0c3c65da77272
title: Apache Impala
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aff54b0b401328cdb62c026b8a500cb1fbf9fb721c66ceab34882b626275659
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Apache Impala

この記事では、Tableau を オープンソース Apache Apache Impala に接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続先のデータベースをホストするサーバーの名前とポート番号
- 認証:
    
    - なし
    - LDAP
    - 統合 (Kerberos)
- 選択した認証方法に応じたユーザー名とパスワード
- トランスポート モード
- データベース
- Thrift プロトコルのバージョン
- SSL サーバーに接続している場合

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] で \[Apache Impala\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. **サーバー**名と**ポート**を入力します。
    2. **認証**方法を選択し、プロンプトが表示されたらユーザー名とパスワードを入力します。
    3. **\[トランスポート モード\]** を選択します
    4. (オプション) 接続する**データベース**を入力します。
    5. SSL が必要な場合は、**\[SSL の使用\]** を **\[True\]** に設定します。
    6. (オプション) SSL サーバー証明書を完全な PEM 形式で指定するか、証明書へのローカル ファイル パスを指定します。指定しない場合、マシンが信頼している証明書はすべて受け入れられます。
    7. Thrift **プロトコルのバージョン**を選択します。
    8. **\[サインイン\]** を選択します。
        
        **注**: Tableau が接続できない場合は、認証資格情報が正しいことを確認します。それでも接続できない場合は、データベース管理者またはネットワーク管理者に連絡してください。
2. データ ソース ページで次の手順を行います。
    
    1. (オプション) ページ上部にあるデータ ソース名を選択し、一意のデータ ソース名を入力します。
    2. \[データベース\] ドロップダウン リストから、データベースを選択します。
    3. \[テーブル\] で、テーブルを選択するか、検索フィールドを使用して名前でテーブルを検索します。
    4. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。