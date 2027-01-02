---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2336a6dc24b2ee74148db55c9ad3b689afd9493d458bde6af06aad0c75b54d5d
title: サイトでの「データに聞く」 (Ask Data) 機能の無効化または有効化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38425133fcae62a12ebb73aeb5d0faeaa49f7f9ef8c5f610cee668d03f9783fc
description: 「データに聞く」とメトリクスへの重要な変更点
products:
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# サイトでの「データに聞く」 (Ask Data) 機能の無効化または有効化

**「データに聞く」とメトリクスへの重要な変更点**

Tableau の「データに聞く」機能とメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、「[Tableau AI と Tableau Pulse によるデータ エクスペリエンスの再構築](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-gpt)」を参照してください。

既定で「データに聞く」 (Ask Data) はサイトに対して有効になっていますが、Tableau 管理者はそれを無効にすることができます。

1. \[全般\] サイト設定に移動します。
2. (Tableau Server のみ) \[Web 作成\] セクションで、\[Let users edit workbooks in their browser (ユーザーが自分のブラウザーでワークブックを編集するのを許可する)\] を選択します。
3. \[Availability of Ask Data (「データに聞く」の可用性)\] セクションで、次のオプションから選択します。
    
    - \[有効\] にすると、パブリッシュされたすべてのデータソースに対して「データに聞く」 (Ask Data) のレンズを作成できます。
    - \[無効\] にすると、サイト全体で「データに聞く」 (Ask Data) が非表示になりますが、以前作成したレンズに関する情報は保持されるため、「データに聞く」 (Ask Data) を再度有効にする場合はレンズを復元できます。

**注:** バージョン 2019.4.5 以降、Tableau サーバー管理者は「データに聞く」 (Ask Data) を既定で有効にするかどうかを設定できます。