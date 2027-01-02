---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2affc329bfc216886c0874e6268822301af992ecc1d44174c4f2ecfc7c20c8b5
title: "Tableau データ ストーリー設定の構成: 表示"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44ca853cf099cb41289d41a23e4f691de0af878fa2b6392dff978beb6e16be08
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau データ ストーリー設定の構成: 表示

**Tableau データ ストーリーの重要な変更**

Tableau データ ストーリーは、2025 年 1 月 (2025.1) の Tableau Desktop、Tableau Cloud、Tableau Server で廃止されます。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、[「Tableau AI を搭載した Tableau Pulse がデータ エクスペリエンスを刷新」](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-ai)を参照してください。

フォントの色やサイズなど、Tableau データ ストーリー内のテキストの表示方法を構成できます。ストーリーで箇条書きまたは段落を使用するかどうかを選択することもできます。

## ストーリーの表示を構成する

1. [ダッシュボードに Tableau データ ストーリーを追加する](https://help.tableau.com/current/public/desktop/ja-jp/data_stories_create.htm)。
2. ダッシュボードで、データ ストーリー オブジェクトの左上隅にある \[設定\] アイコンをクリックします。
3. \[データ ストーリー\] ダイアログ ボックスで \[表示\] タブをクリックします。
4. ストーリー構造を箇条書きにするか段落にするかを選択します。
5. フォント サイズを選択します。
6. 良い変化と悪い変化を表す色を選びます (連続したストーリーで利用可能)。
7. 動的順序付けを使用するかどうかを選択します。
8. 圧縮ビューを使用するかどうかを選択します。
9. \[保存\] をクリックします。

## ストーリー表示設定を使用するタイミングを理解する

色を使用するには、ストーリーが連続している必要があります。色を使用する場合、パレットから色を選択して、良い変化と悪い変化を表すことができます。ストーリーが良い変化と悪い変化を判断できるようにするには、\[特性\] タブで大きな値に意味を割り当てる必要があります。詳細については、「[Tableau データ ストーリー設定の構成: 特性](https://help.tableau.com/current/public/desktop/ja-jp/data_stories_characteristics.htm)」を参照してください。表示を構成した後、傾向線またはセグメント分析のしきい値に基づいて、スタイルと色がストーリーに適用されます。

\[Dynamic Ordering (動的順序付け)\] をオンにすると、ストーリー内のメジャーのインサイトが、平均値の最高値から最低値の順に動的に順序付けられます。維持したい順序がすでにある場合は、\[Dynamic Ordering (動的順序付け)\] をオフにします。

\[Condensed View (圧縮ビュー)\] をオンにすると、ストーリーから追加のスペースが削除されます。これは、ダッシュボードに余計なスペースがあまりない場合、またはダッシュボードに複数のデータ ストーリー オブジェクトがある場合に役立ちます。