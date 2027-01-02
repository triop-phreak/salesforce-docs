---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a50a109b4f591328b801e927b4de2b7e4d9bf4f39100de861a3f62e44d314d3b
title: Microsoft Access
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/examples_access.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28586885ca5ac257ca263b86fb0c08c0169326308d12d802afa698189a3d7df1
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Microsoft Access

この記事では、Tableau を Microsoft Access ファイル (\*.mdb、\*.accdb) に接続し、データ ソースを設定する方法について説明します。Tableau では、OLE オブジェクトとハイパーリンクを除くすべての Access データ型をサポートしています。

## はじめる前に

開始する前に、次の接続情報を収集します。

- ファイル名にアクセスします。
- ファイルがパスワードで保護されている場合、データベース パスワードが必要です。
- ファイルにワークグループ セキュリティがある場合は、ワークグループ セキュリティ認証資格情報が必要です。
    
    - ワークグループ ファイル名
    - ユーザー
    - パスワード

Windows コンピューター上の Tableau Desktop でこのコネクターを使用します。

### 必要なドライバー

このコネクタにはデータベースとやり取りするためのドライバーが必要です。ドライバーがコンピューターにインストールされていない場合、Tableau によって[「ドライバー ダウンロード」](https://www.tableau.com/ja-jp/support/drivers)ページへのリンクを含むメッセージが接続ダイアログ ボックスに表示されます。このページで、ドライバーのリンクとインストール手順を確認できます。

## 接続してデータ ソースを設定する

1. Tableau を起動し、\[接続\] で \[Microsoft Access\] をクリックし、接続する Access ファイルを選択してから \[サインイン\] をクリックします。
    
    - パスワードによる保護 - Access ファイルがパスワードで保護されている場合は、\[データベース パスワード\] を選択し、パスワードを入力します。
    - ワークグループ セキュリティ - Access ファイルがワークグループ セキュリティによって保護されている場合は、\[ワークグループ セキュリティ\] を選択し、該当するテキスト フィールドにワークグループ ファイル名、ユーザー、およびパスワードを入力します。
2. データ ソース ページで次の手順を行います。
    
    1. (任意) ページ上部にある既定のデータ ソース名を選択し、Tableau で使用する一意のデータ ソース名を入力します。たとえば、データの他のユーザーが、どのデータ ソースに接続するか推測するのに役立つ命名規則を使用します。ファイル名に基づいて、既定の名前が自動的に生成されます。
    2. テーブルをキャンバスにドラッグします。表またはクエリをドラッグできます。
    3. シート タブを選択して分析を開始します。
        
        カスタム SQL を使用して、データ ソース全体ではなく、特定のクエリに接続します。詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/public/desktop/ja-jp/customsql.htm)を参照してください。

**注:** Access ファイルに長さ 254 文字を超える列が含まれている場合、Tableau ではこれらのフィールドを使用することができません。Tableau に接続する前に表からそれらの列を削除するか、254 文字以内に変更してください。

## 関連項目

- [データ ソースの設定](https://help.tableau.com/current/public/desktop/ja-jp/datasource_prepare.htm) – このデータ ソースにさらにデータを追加したり、データ分析の前にデータを準備したりします。
- [グラフの構築とデータの分析](https://help.tableau.com/current/public/desktop/ja-jp/design_and_analyze.htm) – データ分析を開始します。