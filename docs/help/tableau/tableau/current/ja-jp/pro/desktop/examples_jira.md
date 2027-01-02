---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f5be8a5895f165c0e4f4f61a8d434a9de5f7b878f6ea8c3ea15bfec9cde9ffb
title: Jira
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b63dc931ed2b99d69d4140fdb3bdf57d115397342a9d584fdf16d67219aae91e
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Jira

この記事では、Tableau を Jira に接続し、データ ソースを設定する方法について説明します。

## はじめる前に

開始する前に、次の接続情報を収集します。

- Jira エンドポイントの URL
- ユーザー名
- API トークンまたはパスワード

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] で \[Jira\] を選択します。データ接続の完全なリストについては、\[サーバーへ\] で \[詳細\] を選択します。その後、次を実行します。
    
    1. Jira エンドポイントの **URL** と**ユーザー**を入力します。
    2. **\[認証スキーム\]** を選択し、必要な API トークンまたはパスワードを入力します。
    3. \[サインイン\] を選択します。
        
        Tableau が接続できない場合は、認証資格情報が正しいことを確認します。引き続き接続に失敗する場合は、コンピューターにおけるサーバーの検出に問題があります。サポートが必要な場合は、ネットワーク管理者またはデータベース管理者にお問い合わせください。
2. データ ソース ページで次の手順を行います。 
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。
    2. \[データベース\] ドロップダウン リストで検索アイコンを選択するか、テキスト ボックスにスキーマ名を入力して検索アイコンを選択して、データベースを選択します。
    3. \[テーブル\] テキスト ボックスでテーブルを選択するか、検索フィールドを使用してテーブルを検索します。
    4. キャンバスにテーブルをドラッグしてから、シート タブを選択して分析を開始します。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/pro/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。