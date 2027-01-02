---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90f765033981b8d6862c6756bbec943c22d2955fd34f032dd7e7df030d00ce31
title: ワークブックを作成するかまたは開く
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a436db30053cc9989b55e95083d6f7c7314ae4635fbc7e5326d47dd9e04b0e2f
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ワークブックを作成するかまたは開く

ワークブックには、ワークシート、ダッシュボード、またはストーリーのいずれかである 1 つまたは複数のシートが含まれています。ワークブックにより、結果を整理、保存、共有、およびパブリッシュすることができます。

- [ワークブックを作成するかまたは開く](#open-workbook-windows)
- [Mac でサポートされていないデータ接続が含まれているワークブックを開く](#open-workbook-mac)

## ワークブックを作成するかまたは開く

Tableau を開くと、新しい空白のワークブックが自動的に開きます。

**新しいワークブックを作成するには、**\[ファイル\] > \[新規\] を選択します。

**既存のワークブックを開くには**、スタート ページにあるワークブックのサムネイル イメージをクリックします。

複数のワークブックを同時に開くことができます。各ワークブックは、それぞれのウィンドウに表示されます。

**注:** Mac 版の Tableau Desktop で複数のワークブックを開く場合、アプリケーションのインスタンスが Dock 内のアイコンと共に複数作成されます。これは、アプリケーションの 1 つのインスタンスがすべての開かれているドキュメントを処理するという一般的な Mac アプリケーションの挙動とは異なります。

## Mac でサポートされていないデータ接続が含まれているワークブックを開く

Mac 版の Tableau Desktop で作業を行う場合、Mac 版の Tableau Desktop でサポートされていないデータ ソースを含む Windows ワークブックを開くことが必要になる場合があります。これを行うには、次の手順を実行します。

1. Windows 版 Tableau Desktop で、ワークブックを抽出として保存します。抽出を作成して保存するには、\[データ\] メニューでデータ ソースを選択し、次に \[データの抽出\] を選択します。

![Mac OS でデータ パスを抽出します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/extract_data_macQSG.png)

3. 保存した抽出ファイル (.hyper) を Mac 版 Tableau Desktop で開きます。