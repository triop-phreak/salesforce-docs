---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d85ee6fa04f7abd1d456441c527a87af8e565083641a49832bc4975297bec00
title: Dropbox
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b064a4361d89582dcee63d78dadb5f84ca1ca295ee49978fe2df936ab9fcbd32
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Dropbox

この記事では、Tableau を Dropbox データに接続してデータ ソースを設定する方法について説明します。

**注:** "チーム" フォルダーは現在 Dropbox コネクタを介して利用することはできません。

## はじめる前に

開始する前に、Dropbox アカウントの電子メール アドレスとパスワードを取得します。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] の下で \[Dropbox\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。既定のブラウザーのタブで Tableau を開き、以下を実行します。
    
    1. 電子メール アドレスとパスワードを入力し、\[サインイン\] を選択します。
    2. \[許可\] をクリックして、Tableau Desktop が Dropbox のファイルやフォルダーにアクセスできるようにします。
    3. 通知されたらブラウザー ウィンドウを閉じます。
    4. 接続するファイルを検索または選択し、\[接続\] を選択します。
        
        **注:** このコネクタでは、すべてのファイル タイプがサポートされているわけではありません。サポートされていないファイル タイプは灰色で表示されます。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. シート タブを選択して分析を開始します。

注: Tableau は Dropbox でのピボット テーブルをサポートしていません。

## Data Interpreter を使用してデータをクリーンアップする

データ ソースを分析用に最適化すると役立つ可能性があることを Tableau が検出した場合、Data Interpreter を使用するよう求めるプロンプトが表示されます。Data Interpreter は試用できるサブテーブルを検出し、分析で後から問題の原因となる可能性がある一意の書式設定を削除できます。詳細については、[Excel、CSV、PDF、および Google スプレッドシートからのデータ インタープリターを使用するデータのクリーニング](https://help.tableau.com/v0.0/pro/desktop/ja-jp/data_interpreter.htm)を参照してください。

## Dropbox に関する問題のトラブルシューティング

### 複数のアカウントへの接続

Web 作成時、または Web へのパブリッシュ時に、同じワークブックで複数の Dropbox アカウントを使用することはできません。Desktop では、複数の Dropbox アカウント接続を使用できます。

### Internet Explorer 11 および Edge での Web 作成

Internet Explorer 11 および Edge では、非セキュア接続 (http) を使用してサーバーにアクセスすることができません。セキュア接続 (https) を使用するか、別のブラウザーに切り替えてください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/v0.0/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/v0.0/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。