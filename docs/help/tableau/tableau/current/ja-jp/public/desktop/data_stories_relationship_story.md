---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a04a13381ace7336035051ef8926d9180c351a0b34b0dbf5e034dd252c804bbe
title: Tableau データ ストーリーでカスタム メジャー関係を作成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a63043b355435438a06adefdddca31b2c5b90691ee6b2a7684fd73f8f5fbe7c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau データ ストーリーでカスタム メジャー関係を作成する

**Tableau データ ストーリーの重要な変更**

Tableau データ ストーリーは、2025 年 1 月 (2025.1) の Tableau Desktop、Tableau Cloud、Tableau Server で廃止されます。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、[「Tableau AI を搭載した Tableau Pulse がデータ エクスペリエンスを刷新」](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-ai)を参照してください。

Tableau データ ストーリーで関係ストーリーを作成すると、データを別のデータセットと比較して確認することができます。関係ストーリーを作成するには、少なくとも 2 つのメジャーと 1 つのディメンションが必要です。多くの場合、比較したいデータはある列のデータでグループ化されています。たとえば、「年」や「月」などの名前の列で、「2022」や「3 月」などの値が設定されています。

[簡単な計算フィールドを作成](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_formulas.htm)して「2022」と「2021」あるいは「2 月」と「3 月」で分離すると、2 つの期間を関係ストーリーで比較できます。  
  

1. データ ストーリーで使用するシートから始めます。
2. \[分析\] をクリックして \[計算フィールドの作成\] を選択します。
3. 「現在の期間」などの名前の計算フィールドを作成します。  
      
    ![計算フィールド: If DATETRUNC (‘年’, \[年\])= {MAX(DATETRUNC(‘年’, \[年\]))} THEN \[レコード数\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **ヒント:** 計算フィールドはここに示した構造に従いますが、ディメンションやメジャーの名前 (オレンジ色のテキスト) はご利用の名前に置き換えてください。  

1. 「前の期間」などの名前の計算フィールドを作成します。  
      
    ![計算フィールド: If DATETRUNC (‘年’, \[年\])= DATEADD(‘年’, -1, {MAX(DATETRUNC(‘年’, \[年\]))}) THEN \[レコード数\] END](Img/data_stories_calcfield_previous.png)

1. 新しいメジャーを \[詳細\] マークにドラッグします。
2. ダッシュボードでストーリーをクリックし、2 つの新しいメジャーをデータ ストーリーに追加します。  
      
    ![使用可能なディメンションとメジャーを表示した \[フィールド\] タブが開いた \[データ ストーリー\] ダイアログ ボックス。](Img/data_stories_calcfield_addnew.png)

1. ダッシュボードで、データ ストーリー オブジェクトの左上隅にある \[設定\] アイコンをクリックします。
2. \[データ ストーリー\] ダイアログ ボックスで \[関係\] タブをクリックします。
3. 2 つのカスタム メジャーを使用した関係ストーリーを設定します。  
      
    ![\[関係\] タブが開いた \[データ ストーリー設定\] ダイアログ ボックス。\[現在/最新の期間 vs 前の期間\] ボックスがオンになっています。関連するメジャーは、SUM(前の期間) と SUM(現在の期間) です。](Img/data_stories_set_relationship.png)

1. \[保存\] をクリックします。

これで、カスタム メジャーを比較する文がストーリーに記述されるようになりました。