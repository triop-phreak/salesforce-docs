---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37463d964e5cdef3feed6a80f194465ba6795aabd51f44745527ff19fe53aa23
title: Tableau データ ストーリーで表計算を使用する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ce72825a5376b457f514384c8cafdc4bfb3ae1420e9f88c68a0f983c38c976f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau データ ストーリーで表計算を使用する

**Tableau データ ストーリーの重要な変更**

Tableau データ ストーリーは、2025 年 1 月 (2025.1) の Tableau Desktop、Tableau Cloud、Tableau Server で廃止されます。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、[「Tableau AI を搭載した Tableau Pulse がデータ エクスペリエンスを刷新」](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-ai)を参照してください。

表計算の作成に使用したメジャーに加えて、Tableau データ ストーリーのメジャーとして表計算を使用することができます。

1. マーク カードから、フィールドの右側をクリックしてメニューを開き、\[簡易表計算\] をクリックします。  
      
    ![マーク カードのフィールドを右クリックすると開くメニュー。簡易表計算が選択されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/data_stories_quick_tablecalc.png)

1. 表計算を作成したら、それを\[データ\] ペインの\[メジャー\] にドラッグして名前を変更します。  
      
    ![計算をシェルフからデータ ペインにドラッグするアニメーション。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/data_stories_tablecalc_1.gif)

1. 元のメジャー (例: 売上高) を\[行\] シェルフにドラッグして戻し、新しい計算 (例: 売上高の合計) を\[ツールヒント\] にドラッグします。ビジュアライゼーションは同じままでも、新しいメジャーにアクセスできるようになりました。  
      
    ![メジャーをシェルフドラッグするアニメーション。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/data_stories_tablecalc_2.gif)

1. ダッシュボードに移動し、データ ストーリー オブジェクトをダッシュボードにドラッグします。ストーリーを作成すると、両方のメジャーが表示されます。