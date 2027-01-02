---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb20fc31beb7aa955e6a339140be2be896a5cf7ecfdf8914bdc7ed3574ce356a
title: Splunk JDBC
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12aa16c48d23a5a5ffe3a67b09ec4a77ae1bf518743de1830076c7ab5c6d0037
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Splunk JDBC

**注:** このコネクタの代わりに、[Tableau Exchange の Splunk JDBC コネクタ](https://exchange.tableau.com/Products/931 "Tableau Exchange の Splunk JDBC コネクタに関する情報へのリンク")を使用することをお勧めします。Exchange ページの指示に従い、Denodo JDBC コネクタを使用して接続してください。

この記事では、Tableau を Splunk データに接続し、Splunk JDBC コネクタを使用してデータ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- サーバー URL (複数のデータベースがある場合はデータベース名を含む)
- ユーザー名とパスワード
- アクセス トークン
- HTTPEventCollectorToken

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] で \[Splunk JDBC\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. サーバーの URL を入力します。HTTPS を使用して Splunk データに接続することをお勧めします。
    2. ユーザー名とパスワードを入力します。
    3. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[Saved Search\] で、テキスト ボックスに保存された検索名を入力するか、リストから保存された検索を選択したら、それをデータ ソース ページの上部領域にドラッグします。
    3. シート タブを選択して分析を開始します。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。