---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1aafe02516627ccf8144641541ea32c870bb361746a3a826644b820353067ee
title: クリップボード データを使用したデータ ソースの作成と新しい接続の追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/clipboard_datasource.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/clipboard_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54237c3b61dbbb2113a1beef09896ff9bf5b495e744a9803f8b112f5d0d086a5
description: Copy and paste data directly into Tableau to create a data source for quick analysis.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# クリップボード データを使用したデータ ソースの作成と新しい接続の追加

外部ソースからデータを入手し、すばやく分析する必要がある場合があります。新しくデータ ソース全体を作成してから Tableau に接続するのではなく、データをコピーして直接ワークブックに貼り付けることができます。Tableau により自動的にデータ ソースが作成され、分析を開始することができます。

データ ソース ページでデータを貼り付けると、Tableau によって既存のデータ ソース内に新しい接続が作成されます。

シートにデータを貼り付けると、分析を開始できる新しいデータ ソースが Tableau によって作成されます。データをデータ ソースとして貼り付けると、ワークブックを保存したときにデータ ソースはテキスト ファイルとして Tableau リポジトリに保存されます。

データは、Microsoft Excel や Microsoft Word などのさまざまなオフィス アプリケーションからコピーして貼り付けることができます。Web ページから HTML 表をコピーして貼り付けることもできます。Tableau にはコンマ区切りまたはタブ区切りの値としてコピーされた表を貼り付けることができます。

注: コピーする際にすべてのアプリケーションでこれらの書式設定が使用されるとは限りません。

1. コピーするデータを選択し、クリップボードにコピーします。
2. Tableau Desktop を開き、次のいずれかを実行します。
    
    1. データ ソース ページで、\[データ\] > \[データを接続として貼り付け\] または \[データをデータ ソースとして貼り付け\] を選択します。
        
        ![「データを接続として貼り付け」および「データをデータ ソースとして貼り付け」のメニュー オプションを表示するデータのドロップダウン メニュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/clipboard_datasource_datasourcepage.png)
    2. シートで、\[データ\] \> \[貼り付け\] を選択し、データをデータ ソースとして貼り付けます。
        
        ![貼り付けメニュー オプションを表示するデータのドロップダウン メニュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/clipboard_datasource2.png)
3. \[ファイル\] \> \[保存\] を選択して、データ ソースを保存します。
    
    ワークブックを保存すると、どちらのメソッドを選択するかによって、データは既存のデータ ソースの一部となるかリポジトリに追加されます。データをデータ ソースとして貼り付けると、パッケージ化されたワークブック (.twbx) としてワークブックを保存したときに、データ ソースがワークブックとともに保存されます。
    
    ![クリップボード データが保存されたアイコンとダイアログ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/clipboard_datasource6.png)