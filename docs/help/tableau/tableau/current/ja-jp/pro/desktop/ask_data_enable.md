---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 797f395602a956584afaf5fd437bc90d23fc3a5f3ea86ccce705b2eba6b49f58
title: サイトでの「データに聞く」 (Ask Data) 機能の無効化または有効化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3d9dc5b1d6f2a62e97003d3a10469a4a0e0eb321479e3a16bdf758f0b276d6a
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