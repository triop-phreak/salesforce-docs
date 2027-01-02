---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d911eca0131a764291c488b201f6fff23bdb6dbbc21255c7ca1c938ae912b3c9
title: Box
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18020188f6a026d681b3b239e690d564757f5c40df60a1251f8618ef8784e466
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Box

この記事では、Tableau を Box データに接続してデータ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、Box アカウントの電子メール アドレスとパスワードを取得します。

## 接続してデータ ソースを設定する

1. スタートページの \[接続\] で Box をクリックします。接続の完全なリストについては、\[サーバーへ\] の \[詳細\] を選択します。既定のブラウザーのタブで Tableau を開き、以下を実行します。
    
    1. 電子メール アドレスとパスワードを入力し、\[認証\] をクリックします。
    2. \[Grant access to Box (Box にアクセス権を付与する)\] をクリックします。
    3. 通知されたらブラウザー ウィンドウを閉じます。
    4. 接続するファイルを検索または選択し、\[接続\] をクリックします。
        
        **注:** このコネクタでは、すべてのファイル タイプがサポートされているわけではありません。サポートされていないファイル タイプは灰色で表示されます。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. シート タブをクリックして分析を開始します。

## Data Interpreter を使用してデータをクリーンアップする

データ ソースを分析用に最適化すると役立つ可能性があることを Tableau が検出した場合、Data Interpreter を使用するよう求めるプロンプトが表示されます。Data Interpreter は試用できるサブテーブルを検出し、分析で後から問題の原因となる可能性がある一意の書式設定を削除できます。詳細については、[Excel、CSV、PDF、および Google スプレッドシートからのデータ インタープリターを使用するデータのクリーニング](https://help.tableau.com/current/pro/desktop/ja-jp/data_interpreter.htm)を参照してください。

## Tableau を Box アカウントに追加する

Box アカウントで承認されたアプリとして正式に Tableau を有効にできます。この機能の有効化の詳細については、Box Web サイトで「[Box App Center の概要](https://support.box.com/hc/ja-jp/articles/360043692634-Introducing-Box-App-Center "外部リンク")」を参照してください。

## 制限事項と既知の問題

Box コネクターは単一の Excel、JSON、またはテキストベースのファイルにのみ接続します。

### 既知の問題

- 認証フェーズ中に \[Grant Access to Box (Box にアクセス権を付与する)\] を繰り返しクリックするとエラーが発生する。
- ファイル名が長い場合に列が配列外に押し出される。
- ファイル ウィンドウのサイズを変更できない。
- Web 作成時、または Web へのパブリッシュ時に、同じワークブックで複数の Box アカウントを使用できない。Desktop では、複数の Box アカウント接続を使用できます。
- Internet Explorer 11 および Edge では、非セキュア接続 (http) を使用してサーバーにアクセスすることができません。セキュア接続 (https) を使用するか、別のブラウザーに切り替えてください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。