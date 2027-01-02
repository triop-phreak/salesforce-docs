---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b01aab53c3d052ba7e6fdc535548cabbddbc265d87207ee1d4387e4df798b80
title: Firebird 3
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d301b6df8430e232ed1f1b3efa30dcd3e6b4f952d364079471401adabcb8ae4
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Firebird 3

この記事では、Tableau を Firebird データベースに接続し、データ ソースを設定する方法について説明します。

**注:** バージョン 2020.1 では、Firebird 3 コネクターが Firebird コネクターに取って代わりました。以前のバージョンの Tableau を使用している場合は、[Tableau ヘルプ](https://www.tableau.com/ja-jp/support/help) ページに移動し、左側のドロップダウン リストから必要なバージョンを選択します。 次に、「Firebird」を検索して、そのコネクター上の情報を検索します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続するデータベースをホストするサーバーの名前
- データベースの場所
- ユーザー名とパスワード

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で、\[Firebird 3\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. データベースをホストするサーバーの名前を入力します。
    2. データベースを入力するか、データベースの場所を参照します。
    3. ユーザー名とパスワードを入力してから、\[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. 表を選択、キャンバスにドラッグし、シート タブを選択して分析を開始します。

2019.2 以降、Firebird コネクタではカスタム SQL 接続がサポートされていません。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

## Firebird 抽出のアップグレード

Tableau バージョン10.5 から、抽出の形式が .hyper 形式に変更されました。この形式変更では、最新バージョンの Tableau で使用したり、.hyper 形式にアップグレードするには、事前に前のバージョンの Tableau で Firebird 抽出を開いて保存する必要があります。前のバージョンの Tableau で Firebird 抽出を開いて保存することで、Firebird 抽出が .tde 形式にアップグレードされます。Firebird 抽出をアップグレードするには、以下の手順に従ってください。

1. 前のバージョンの Tableau Desktop を取得します。前のバージョンの Tableau Desktop を取得するには、[代替ダウンロード サイト](https://www.tableau.com/ja-jp/support/esdalt)のページに移動してください。
2. 前のバージョンの Tableau Desktop をインストールしてからこれを使用して Firebird 抽出を開きます。
3. 抽出を保存します。
4. 最新バージョンの Tableau Desktop を使用してアップグレード後の Firebird 抽出を開きます。これで抽出が期待どおりに動作します。

**注:** バージョン 10.5 以降、Tableau では .hyper 形式を使用します。抽出を .tde から .hyper 形式にアップグレードするには、\[データ\]、\[抽出\]、\[アップグレード\] の順に選択しても実行できます。詳細については、[.hyper 形式への抽出のアップグレード](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_upgrade.htm)を参照してください。Tableau バージョン 2024.3 以降では、.tde ファイルの使用やアップグレードはできません。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。