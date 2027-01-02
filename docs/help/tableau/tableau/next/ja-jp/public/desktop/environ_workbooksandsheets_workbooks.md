---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ad2d6bde2d4dd6202e7151f4cb50fe32f74058ea0fd9458f0038046f0379992
title: ワークブックを作成するかまたは開く
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c135fcc38c9d41ae6bfc223036a4baa7d5813dc5897e7714e69230ff1b79b4b2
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

![Mac OS でデータ パスを抽出します。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/extract_data_macQSG.png)

3. 保存した抽出ファイル (.hyper) を Mac 版 Tableau Desktop で開きます。