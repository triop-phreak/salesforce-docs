---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0827de5489de125e3940993e57e5f71b675161de22e889f34e20493314f35783
title: Tableau データ ストーリーにデータを追加する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 439cbc3d41831836c546058a1e805bd9b0083f0d57e6a96d48e1d4d93bfcef7a
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau データ ストーリーにデータを追加する

**Tableau データ ストーリーの重要な変更**

Tableau データ ストーリーは、2025 年 1 月 (2025.1) の Tableau Desktop、Tableau Cloud、Tableau Server で廃止されます。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、[「Tableau AI を搭載した Tableau Pulse がデータ エクスペリエンスを刷新」](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-ai)を参照してください。

データ ストーリーは、現在、2 つのディメンションと 1 つのメジャー、または 1 つのディメンションと最大 10 個のメジャーが含まれるストーリーをサポートしています。ダッシュボードに表示する必要のないデータについて記述する場合は、、非表示のシートを使用してダッシュボードを簡素化します。ストーリーに 3 つ以上のディメンションを追加する場合は、ディメンションを連結するか、複数のデータ ストーリーを作成して積み重ねます。  
  

## 非表示のシートを使用する

Tableau データ ストーリーに含めたいデータがあり、インサイトの獲得をサポートしたすべてのデータを表示する必要がない場合は、非表示のシートを使用して、ダッシュボードを煩雑にすることなく、ストーリーに追加のメジャーとディメンションを取り込むことができます。  
  

1. データ ストーリー オブジェクトをダッシュボードにドラッグして、\[データ ストーリー\] ダイアログ ボックスに記述できるワークシートを確認します。この例では、記述できる 2 つのワークシートがあります。  
      
    ![\[Tourism by Country/Region (国/地域別の観光)\] と \[Tourism Over Time (経時的な観光)\] という 2 つの利用可能なシートが示されている \[データ ストーリー\] ダイアログ ボックス。](Img/data_story_configure_view.png)

1. 左側のメニューに移動して、\[Floating (フローティング)\] を選択し、そのシートをダッシュボードにドラッグすることにより、「人口」などの別のデータ ソースを取り込みます。  
      
    ![\[Population (人口)\]、\[Tourism by Country/Region (国/地域別の観光)\]、\[Tourism Over Time (経時的な観光)\] という 3 つの利用可能なシートが示されている \[データ ストーリー\] ダイアログ ボックス。](Img/data_stories_hidden_3.png)

\[データ ストーリー\] ダイアログ ボックスが、利用可能な新しいデータ ソースで更新されます。  

1. \[レイアウト\] をクリックし、サイズを 1 x 1 に調整してシートを非表示にしますが、参照元データはストーリーに残します。  
      
    ![\[Floating (フローティング)\] が選択された \[ダッシュボード\] ペイン。](Img/data_stories_hidden_1.1.png)

これで、この非表示のシートを使用してストーリーを構成できます。  

**注:** シートを非表示のままにするには、追加の凡例要素の選択を解除する必要がある場合があります。  

## ディメンションを連結する

データに 3 つのディメンションと 1 つのメジャーが含まれていて、データが \[Discrete Story (不連続ストーリー)\] である場合、計算フィールドを作成することにより、これらのディメンションのうちの 2 つを連結 (リンク) できます。  
  

1. ストーリーで使用するワークシートで、\[分析\] をクリックし、\[計算フィールドの作成\] を選択します。
2. 計算フィールドに名前を付け、次の式を使用して計算を作成し、+ 記号を使用してディメンションを結合します。  
    \[Dimension 1\] + \[Dimension 2\]  
      
    !["\[Population 0-14\]+\[Population 15-64\]" と書かれた計算ボックス](Img/data_stories_concatenate.png)

> [!TIP]
> 
> **ヒント:** ディメンションを \[計算フィールド\] ボックスにドラッグして、式に配置します。  

1. \[OK\] をクリックします。
2. 新しい計算フィールドを \[Detail (詳細)\] ペインにドラッグして、データ ストーリーでアクセスできるようにします。

## 複数のデータス トーリーを積み重ねる

複数のデータ ストーリーを作成し、ダッシュボードに垂直または水平に積み重ねて、さらに多くのメジャーとディメンションについて記述します。  

たとえば、実際の収益とベンチマーク収益についてのストーリーを作成したい場合は、2 つの異なるストーリー (1 つは実際の収益と最初のベンチマーク、もう 1 つは実際の収益と 2 番目のベンチマークについてのストーリー) を作成して、これらのストーリーを比較することができます。