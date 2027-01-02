---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d758a6d4a42040ff91524ae02c4d8b4426908413e135d6fc39a4ce10058faff
title: データ ソース属性の表示
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fd990eb1577f1bce0a9220abf58a78d0e7568cda5b11b5596873bdcd5077f1d
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[メイン コンテンツに進む](#main-content)

# データ ソース属性の表示

Tableau Server の Web 作成環境の \[コンテンツ\] エリアでは、ビューをフィルターすることにより、データ ソースまたは接続とその属性のみを表示することができます。

## 名前別にデータ ソースを表示

データ ソース名別にフィルターするには、\[検索\] で \[データ ソース\] を選択します。

![](/tableau/current/ja-jp/server-linux/ja-jp/Img/ds_connect1.png)

データ ソース名リストの属性には、次が含まれます。

- **タイプ** - データ ソース名の横のアイコンは、そのデータ ソースがライブ接続としてパブリッシュされているか (![](/tableau/current/ja-jp/server-linux/ja-jp/Img/datasource_icon_published.png))、抽出接続か (![](/tableau/current/ja-jp/server-linux/ja-jp/Img/datasource_icon_extract.png))、またはワークブックに埋め込まれているか (![](/tableau/current/ja-jp/server-linux/ja-jp/Img/datasource_icon_embedded.png)) を示します。
    
    - パブリッシュされたデータ ソースの名前を選択してそのデータ ソース ページとタブを開き、接続や接続元のワークブックを表示します。
    - 埋め込みデータ ソースの名前を選択して関連付けられたワークブックを開き、そのワークブックに接続されているその他のデータを確認するタブを表示します。
- 接続先 — データベース サーバーまたはデータ ファイルの名前を示します。これは、Tableau Server 以外のデータベース、抽出、またはパブリッシュされたデータ ソースです。
- ライブまたは前回の抽出 - この列は、データへの接続がライブか、抽出への接続か、抽出が最後に更新されたのはいつかを表示します。

## 接続のリストの表示

接続タイプ別にフィルターするには、\[表示\] リストで \[接続\] を選択します。

![データ ソースまたは接続として表示するためのオプションを含む \[表示形式\] ドロップダウン メニュー。](Img/ds_connect2.png)

接続属性には、次が含まれます。

- 接続先 — データベース サーバーまたはデータ ファイルの名前を示します。これは、Tableau Server 以外のデータベース、抽出、またはパブリッシュされたデータ ソースです。
- 接続タイプ — データ型を表示します。**Tableau Server** は、接続先がサイト上でパブリッシュされたデータ ソースであることを示します。Tableau Data Engine とは、データ ソースが抽出を Tableau データ サーバーに抽出を保存したことを意味します。