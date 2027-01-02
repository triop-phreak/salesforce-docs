---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21acd6a9bfc3625f51d71194a0836aabfb3cc813e78ff23527d1d5bc4618d0ca
title: ワークブックを作成するかまたは開く
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b425d8b7c0408feb777c6aedc3618dae9de399e0260063083d0c96ed4c387f6
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ワークブックを作成するかまたは開く

ワークブックには、ワークシート、ダッシュボード、またはストーリーのいずれかである 1 つまたは複数のシートが含まれています。ワークブックにより、結果を整理、保存、共有、およびパブリッシュすることができます。

- [ワークブックを作成するかまたは開く](#open-workbook-windows)
- [Mac でサポートされていないデータ接続が含まれているワークブックを開く](#open-workbook-mac)
- ローカルで[パブリッシュされたワークブックをサーバーから開く](#open-from-server)

## ワークブックを作成するかまたは開く

Tableau を開くと、新しい空白のワークブックが自動的に開きます。

**新しいワークブックを作成するには、**\[ファイル\] > \[新規\] を選択します。

**既存のワークブックを開くには**、スタート ページにあるワークブックのサムネイル イメージをクリックします。

複数のワークブックを同時に開くことができます。各ワークブックは、それぞれのウィンドウに表示されます。

**注:** Mac 版の Tableau Desktop で複数のワークブックを開く場合、アプリケーションのインスタンスが Dock 内のアイコンと共に複数作成されます。これは、アプリケーションの 1 つのインスタンスがすべての開かれているドキュメントを処理するという一般的な Mac アプリケーションの挙動とは異なります。

## Mac でサポートされていないデータ接続が含まれているワークブックを開く

Mac 版の Tableau Desktop で作業を行う場合、Mac 版の Tableau Desktop でサポートされていないデータ ソースを含む Windows ワークブックを開くことが必要になる場合があります。これを行うには、次の手順を実行します。

1. Windows 版 Tableau Desktop で、ワークブックを抽出として保存します。抽出を作成して保存するには、\[データ\] メニューでデータ ソースを選択し、次に \[データの抽出\] を選択します。

![Mac OS でデータ パスを抽出します。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/extract_data_macQSG.png)

3. 保存した抽出ファイル (.hyper) を Mac 版 Tableau Desktop で開きます。

## パブリッシュされたワークブックをサーバーから開く

パブリッシュされたワークブックの \[ダウンロード/コピーを保存\] パーミッションが付与されている場合、Tableau Desktop を使用してサーバーからワークブックを開くことができます。ワークブックをサーバーから開いて変更したとき、それをコンピューターに保存できますが、\[編集\] パーミッションが付与されている場合は、直接サーバー上で変更を保存できます。

**サーバーからワークブックを開くには**

1. \[サーバー\] > \[ワークブックを開く\] を選択します。
    
    ![サインアウト、ワークブックを開く、ワークブックをパブリッシュする、ユーザー フィルターを作成する、Tableau Public にアクセスするなどの選択肢があるドロップダウン メニュー。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/open1.png)
2. Tableau Server または Tableau Cloud にまだサインインしていない場合は、サインインするよう求められます。
    
    使用しているサーバーにサインインする方法が分からない場合は、[Tableau Desktop から Tableau Server または Tableau Cloud へのサインイン](https://help.tableau.com/v0.0/pro/desktop/ja-jp/sign_in_server.htm)を参照してください。
3. \[Tableau Server からワークブックを開く\] ダイアログ ボックスで、開くワークブックを選択し、\[開く\] をクリックします。
    
    **ヒント:**  \[検索\] ドロップダウン リストまたは \[検索\] ボックスを使用して、必要なワークブックを閲覧または検索することができます。サイト上のすべてのワークブックを検索するか、タグ、パブリッシャー、プロジェクト、またはパブリッシュしたワークブックごとに検索できます。