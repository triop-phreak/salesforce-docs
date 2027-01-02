---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13f737eddbf7b58e1c8d819523725f127155a84e217bbd6ab72b7ab30d8c9611
title: 「データに聞く」 (Ask Data) から Viz を埋め込み、保存する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/ask_data_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/ask_data_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a23f12f51af9f62f179ae534bd1afebbb67313c03fc214c4bf0ecafc2ae003f
description: 「データに聞く」とメトリクスへの重要な変更点
products:
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# 「データに聞く」 (Ask Data) から Viz を埋め込み、保存する

**「データに聞く」とメトリクスへの重要な変更点**

Tableau の「データに聞く」機能とメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、「[Tableau AI と Tableau Pulse によるデータ エクスペリエンスの再構築](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-gpt)」を参照してください。

Tableau Creator である場合は、[「データに聞く」 (Ask Data) 使用して Viz を作成](https://help.tableau.com/current/pro/desktop/ja-jp/ask_data.htm)した後に、Viz を埋め込んで保存できます。

## Web ページに「データに聞く」 (Ask Data) レンズを埋め込む

「データに聞く」 (Ask Data) レンズに質問すると、\[埋め込みコード\] アイコンがツールバーに表示されます。これをクリックすると、任意の Web ページに組み込み可能なコードがコピーされます。

![ダッシュボードの一部に強調表示された埋め込みアイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_embed.png)

レンズが埋め込まれている Web ページを読み込むと、Viz を使用しなくてもレンズが開き、ユーザーが質問するのを待機します。

Web ページに埋め込まれているレンズを表示するには、ユーザーは、データ ソースに接続するための Tableau ライセンスとパーミッションを持っている必要があります。これらのユーザーは Tableau Cloud や Tableau Server のインターフェイスと同様に「データに聞く」 (Ask Data) を操作可能ですが、結果の Viz は保存できません。

## Viz を新しいワークブックで保存する

「データに聞く」 (Ask Data) から Viz を保存して、それをワークブック内の他の Tableau ビューおよびダッシュボードと組み合わせると、そこから Tableau のすべてのデータ分析および視覚化ツールにアクセスできます。

**ヒント:** 作成した Viz の代わりにインタラクティブな「データに聞く」 (Ask Data) エクスペリエンスをワークブックに組み込むには、[ダッシュボードに「データに聞く」レンズを追加する](https://help.tableau.com/current/pro/desktop/ja-jp/ask_data_lenses.htm#Add)を参照してください。

1. Viz の上で保存アイコン ![保存アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/ask_data_save_icon.png) をクリックし、初めて Viz を保存する場合は \[名前を付けて保存\]、以前保存したバージョンを上書きするには \[保存\] を選択します。
2. \[名前を付けて保存\] を選択し、アクセス権を持っていないユーザーが Viz を表示する場合は、\[データ ソースのパスワードの埋め込み\] を選択します。
    
    保存したワークブックにすばやく移動するには、もう一度保存アイコンをクリックし、\[ワークブックの編集\] を選択します。