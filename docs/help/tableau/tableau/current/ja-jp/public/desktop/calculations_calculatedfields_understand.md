---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a8b7ea359ab8852ed58755a8cb74a396bbc46c48d34b54576e3bbb28fed1936
title: Tableau での計算を理解する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac06667323931d385562faa049e078afe7619fc221419226651b1841c6e0af5e
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau での計算を理解する

このシリーズでは、Tableau における計算の基本について説明します。このトピックでは、計算を使用する理由と状況について学習します。

## 計算を使用する理由

計算によって、データ ソースに既に存在するデータから新しいデータを作成することができます。また、データに対して計算を実行することもできます。これにより、複雑な分析を行ったり、独自のデータ ソースにすばやくフィールドを追加したりできるようになります。

## 計算を使用する状況

Tableau で計算について学習する際の最初のハードルは、実際に計算を使用する必要が発生する状況について認識することです。計算は多くの用途に使用できます。次にいくつか例を挙げます。

- データのセグメント化
- 文字列を日付に変換するなど、フィールドのデータ タイプを変換する
- データの集計
- 結果のフィルターリング
- 比率を計算する

次のような一般的なシナリオがあります。

- 分析に必要なデータがデータ ソースにない。
    
    たとえば、データ ソースに "Sales (販売)" フィールドと "Profit (収益)" フィールドがあり、コストの計算をする必要がある場合は、次のような式を使用して "Cost (コスト)" フィールドを_作成_します。
    
    `[Sales] - [Profit]`
    
    ![数式を使用して \[コスト\] フィールドを作成します。](Img/calcs_understand_when2.gif)
- ビジュアライゼーションで値を変換したい。
    
    たとえば、年毎の収益の差を計算する必要があるとします。簡易表計算を使用してビジュアライゼーションに収益の差を表示します。
    
    ![簡易表計算を作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_understand_when3.gif)
- データをすばやく分類したい。
    
    たとえば、ビジュアライゼーションで収益の高いデータと低いデータを簡単に色分けする必要があるとします。以下のような計算を使用して計算フィールドを作成し、\[マーク\] カードの \[色\] に追加できます。
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Tableau で計算フィールドを作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_understand_when1.gif)

  

## このセクションの他の記事