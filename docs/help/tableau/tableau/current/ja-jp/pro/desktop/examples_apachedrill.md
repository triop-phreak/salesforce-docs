---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f15d037b021d45a6811b3c3adcfd4be7731c66c1755535aad31e19bb9ebc7423
title: Apache Drill
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6d3720dea2c1ddc5ff7ac28cff9fec4484ff2cf174b2ac30a41852894795beb
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Apache Drill

この記事では、Tableau を Apache Drill データに接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 接続のタイプ:
    
    - 直接: サーバー名
    - Zookeeper: クォーラムおよびクラスター ID
- 認証:
    
    - 認証なし
    - ユーザー名とパスワード

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Apache Drill\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. 接続方法の選択:
        
        - 直接 - サーバー名を入力します。
        - Zookeeper - クォーラムとクラスター ID を入力します。
    2. 認証方法の選択:
        
        - 認証なし
        - ユーザー名とパスワード - ユーザー名とパスワードを入力します。
    3. \[サインイン\] を選択します。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[スキーマ\] ドロップダウン リストから、スキーマを選択します。
    3. \[表\] から表を選択し、キャンバスまでドラッグします。
        
        複数の表への接続については、[データの結合](https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm)を参照してください。
    4. シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

## Mac でのサインイン

Mac で Tableau Desktop を使用するには、サーバー名を入力して接続するとき、「mydb」や「mydb.test」などの相対ドメイン名ではなく、「mydb.test.ourdomain.lan」などの完全修飾ドメイン名を使用してください。

また、Mac コンピューターの \[検索ドメイン\] リストにドメインを追加し、接続する際には、サーバー名のみを提供する必要があります。\[検索ドメイン\] リストを更新するには、\[システム環境設定\] > \[ネットワーク\] > \[詳細\] に移動し、\[DNS\] タブを開きます。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。