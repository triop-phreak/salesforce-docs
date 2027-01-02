---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8414c207dc47269c57a8470ece2319e7d8baf7d57463e0a8e983c66b17b41e3
title: Tableau Server の抽出の更新
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52f64b7a920baa166bda24bff57ac0eaa9076b5fd59f61ad5570482a1dffa7ed
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 抽出を使用しているサーバー データ ソースの更新

Tableau Server または Tableau Cloud へパブリッシュされた抽出データ ソースを更新するためには、次のオプションがあります。

- **オプション 1:** Tableau Server または Tableau Cloud 上の更新スケジュールに接続するためのデータ ソースまたはワークブックを追加できます (クラウドベースのデータ ソースのみ)。
- **オプション 2:** Tableau Desktop でデータ ソースを更新し、それをもう一度パブリッシュできます。
- **オプション 3:** 予め Tableau Desktop で抽出を追加または更新することなく、Tableau Desktop から、Tableau Server または Tableau Cloud 上でデータ ソースを追加または更新できます。

このトピックの残りの部分では、オプション 3について説明します。

## Tableau Desktop からの Tableau Server または Tableau Cloud 抽出の更新

Tableau Server または Tableau Cloud 上の抽出データ ソースの更新を試みる前に、パブリッシュされたデータ ソースに Tableau Desktop が接続されていることをまず確認します。Tableau Desktop がパブリッシュされたデータ ソースに接続されていることは、\[データ\] ペインのデータ ソース名の隣にある Tableau Server アイコンで確認できます。

![サーバー上のサンプル スーパーストアのデータ ソース。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/DataSourceOnServer.png)

パブリッシュされたデータ ソースを更新するには、以下に従ってください。

1. Tableau Desktop で、\[データ\] ペインのデータ ソースを右クリック (Mac では Control キーを押しながらクリック) します。
2. \[Tableau データ サーバー\] を選択し、次のオプションのいずれかを選択します。

- サーバーとサイト パスの編集
    
    Tableau Server または Tableau Cloud でデータ ソースの場所を変更した場合は、このオプションを選択して Tableau Desktop が新規の正しい場所をポイントするように指定します。
- ソースからの更新
    
    元のデータを使用して抽出を更新 (完全または増分) します。
    
    このコマンドは、元のデータへの接続を含む抽出のみに使用できます。抽出ファイル (.hyper) に直接接続してそれをパブリッシュした場合、元のデータへの接続は含まれていないため、このオプションは使用できません。
- データ ソースから追加
    
    別のオープン (および互換性のある) データ ソースから抽出を更新します。抽出ファイル (.hyper) に直接接続してそれをパブリッシュした場合、元のデータへの接続は含まれていないため、このオプションは使用できません。

**注:** \[Tableau データ サーバー\] オプションが表示されるのにサブメニューのコマンドが使用できない場合、データ ソースはサーバー上に存在しますが、抽出ではありません。

コマンド ライン ユーティリティを使用して Tableau Server 上の抽出を更新することもできます。詳細については、[Tableau データ抽出コマンド ライン ユーティリティ](https://help.tableau.com/v0.0/pro/desktop/ja-jp/extracting_TDE.htm)を参照してください。