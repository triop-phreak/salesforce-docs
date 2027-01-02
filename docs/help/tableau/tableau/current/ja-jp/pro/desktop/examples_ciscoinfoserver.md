---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c13628eba499f74d2ea1103e36051abc12ff7bcf24c036bf3708b7a4539250cf
title: TIBCO Data Virtualization
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b1da6cf1a26c6a9bd5531bb66e2860e8f5cf2e8b16071c8c872c8a19065df08
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# TIBCO Data Virtualization

この記事では、Tableau を TIBCO Data Virtualization (旧称 Cisco Information Server) 仮想データベースに接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータをホストするサーバーの名前
- (オプション) ドメイン名
- データ ソース名
- 認証方法: Windows 認証、Kerberos またはユーザー名とパスワード
- SSL サーバーに接続している場合
- (オプション) Tableau が接続するたびに初期 SQL ステートメントを実行する

Windows コンピューター上の Tableau Desktop でこのコネクターを使用します。

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] から \[TIBCO Data Virtualization\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. 接続対象のデータをホストするサーバーの名前を入力します。
    2. (オプション) ドメイン名を入力します。
    3. 接続先のデータ ソースの名前を入力します。
    4. サーバーにサインインする方法を選択します。Windows 認証、Kerberos またはユーザー名とパスワードのいずれを使用するか指定します。
        
        SSL サーバーに接続する場合は、\[SSL が必須\] チェック ボックスをオンにします。
    5. (任意) ワークブックを開いたときや、抽出を更新、Tableau Server にサインイン、または Tableau Server にパブリッシュするときなど、毎回接続の始めに実行する初期 SQL コマンドを指定するには、\[初期 SQL\] を選択します。詳細については、[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)を参照してください。
    6. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[カタログ\] ボックスから、テキスト ボックスにカタログ名を入力し、リストからカタログを選択します。
    3. \[スキーマ\] ボックスから、テキスト ボックスにスキーマ名を入力し、リストからスキーマを選択します。
    4. \[表\] で、テキスト ボックスに表の名前を入力するか、リストから表を選択します。
    5. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。