---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7716b916646ffcfc87b711d823ffd15f91a146dec2be6314b7dd4aaa92700ce9
title: Tableau Desktop からパブリッシュされた抽出の更新
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/v0.0/online/ja-jp/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 963dc42837381ae8fa6c2f01c7ea7bb155b85f913affb1ab4edb9514b3dab643
description: Refresh published extracts from Tableau Desktop.
---
[メイン コンテンツに進む](#main-content)

# Tableau Desktop からパブリッシュされた抽出の更新

Tableau Desktop から、パブリッシュされた抽出に更新を送信することができます。このオプションは、ローカル ネットワークで維持するデータの抽出の更新に最も適しています。

1. Tableau Desktop で、Tableau Cloudにパブリッシュされたデータ ソースに接続するか、それに接続するワークブックを開きます。
    
    サーバーに接続するには、**https://online.tableau.com** のアドレスを使用します。
    
    \[データ\] ペインで、TableauServer にパブリッシュされたデータ ソースは名前の横に Tableau アイコンが表示されます。
    
    ![サーバー上のサンプル スーパーストアのデータ ソース。](/tableau/next/ja-jp/online/ja-jp/Img/DataSourceOnServer.png)
2. \[データ\] > \[Tableau データ サーバー\] を選択し、次のオプションのいずれかを選択します。
    
    - ソースからの更新
        
        元のデータ ソースにあるデータを使用して抽出を更新 (完全または増分) します。
        
        このコマンドは、元のデータ ソースへの接続を含む抽出のみに使用できます。抽出ファイルに直接接続してからパブリッシュした場合、元のデータ ソースへの接続は含まれません。
    - データ ソースからデータを追加
        
        ワークブックに含まれる別のデータ ソースから抽出を更新します。
    - ファイルからデータを追加
        
        抽出の元のデータ ソースの種類が同じファイル ベースのデータ ソースまたは抽出ファイルである場合、ファイルのコンテンツからの抽出を更新します。

**注:** Tableau データ サーバー オプションが表示されない場合、データ ソースが Tableau Cloud にパブリッシュされていない可能性があります (この場合、上記のアイコンが表示されていません)。Tableau データ サーバー オプションが表示されていても更新コマンドを使用できない場合、データ ソースはサーバー上に存在していても抽出ではありません。たとえば、それはインターネットでホストされるデータへのライブ接続です。

## 関連項目

Tableau ヘルプの[「データの抽出」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#extracting_data.htm)セクションのトピックです。