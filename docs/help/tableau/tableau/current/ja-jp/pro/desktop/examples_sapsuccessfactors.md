---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccbd23c9b86180da9ece32c994f752e5666f6890c5ff8412d4fb6bba7b263252
title: SAP SuccessFactors
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a10a45786370e01a6c70365fad46cf329c3c5e45cc86f3314ba18c604ff802f2
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# SAP SuccessFactors

この記事では、Tableau を SAP SuccessFactors アプリケーションに接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 環境アカウント ID
- 認証情報

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] で \[SuccessFactors\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] の \[詳細\] を選択します。その後、次を実行します。
    
    1. アプリケーション IDを入力します。
    2. 認証情報を入力します。
    3. **\[サインイン\]** を選択します。
    
    **注**: Tableau が接続できない場合は、認証資格情報が正しいことを確認します。それでも接続できない場合は、ネットワーク管理者またはデータベース管理者に連絡してください。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、他のユーザーが接続すべきデータ ソースをすぐに見つけられるようにするため、データ ソースの命名規則を使用します。
    2. **\[データベース\]** ドロップダウン リストから、データベースを選択します。
    3. **\[テーブル\]** で、テーブルを選択するか、検索フィールドを使用して名前でテーブルを検索します。
    
    ## 関連項目
    
    - [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
    - [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。