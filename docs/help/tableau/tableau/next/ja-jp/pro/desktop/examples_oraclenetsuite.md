---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0bf58edf31bbfba0f607fe52515945b169eeadc83ccb47285586b33214acfef
title: Oracle Netsuite
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64e74dbd02d08712139b51003d429fde4a893dfafe1adf1a9146b9aa867174b9
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Oracle NetSuite

この記事では、Tableau を Oracle NetSuite に接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- 環境アカウント ID。
- 認証情報

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] で \[Oracle NetSuite\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。

1. アプリケーション IDを入力します。
2. 認証情報を入力します。
3. \[サインイン\] を選択します。
**注**: Tableau が接続できない場合は、認証資格情報が正しいことを確認します。それでも接続できない場合は、データベース管理者またはネットワーク管理者に連絡してください。

3. \[データ ソース\] ページで次のステップを行います。

a. (任意) ページ上部にあるデータ ソース名を選択し、一意のデータ ソース名を入力します。

b. \[データベース\] ドロップダウン リストから、データベースを選択します。

c. \[表\] で、表を選択するか、検索フィールドを使用して名前で表を検索します。

d. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/v0.0/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/v0.0/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。