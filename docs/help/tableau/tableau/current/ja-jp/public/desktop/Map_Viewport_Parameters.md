---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43d2511ae0a881e85404607c6d5666068495c1e1c339364ff57f9b74d781801d
title: マップ ビューポート パラメーター
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b907fcc9fa0ae48df5595a90a407a7c82c05fc72fea0b5eec2baf4192ca72ae
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# マップ ビューポート パラメーター

## マップ ビューポートとは

Tableau のマップ ビューポートは、マップの現在表示されているエリアです。ワークシート上でもダッシュボード上でも、マップの各インスタンスには独自のビューポートがあります。ビューポートは、サイズや形状が変化する窓と考えることができます。マップのさまざまな部分を表示する窓です。たとえば、特定の地域をズームインして地図を表示したり、ズームアウトしてより多くの地理を表示したりできます。同じ地図ですが、表示される範囲が違います。

特定の地域にズームインしたマップ ビューポート。  
  
![ワシントン州にズームインしたマップ ビューポート。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/Map_Viewport_zoomed_in.png)

より多くの地理情報が表示されるようにズームアウトされたマップ ビューポート。  
  
![米国、カナダ、南アメリカの一部が表示されるようにズームアウトされたマップ ビューポート。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/map_viewport_zoomed_out.png)

動的なマップ ビューポートのパラメーターを理解して使用することで、より魅力的でインタラクティブなマップのビジュアライゼーションを Tableau で作成できます。

## 動的なマップ ビューポート パラメーターを使用する理由

Tableau で動的なマップ ビューポート パラメーターを使用して、マップ ビューポートである長方形に空間データ値パラメーターを設定できます。このパラメーターは、ワークブックを開いたときだけでなく、マップ上でズームインとズームアウトの操作を行うたびに自動的に更新されます。ビューポートは、マップの検索機能を使用する場合にも機能します。この機能により、よりインタラクティブで応答性の高いマップのビジュアライゼーションを作成できます。

動的なマップ ビューポート パラメーターの使用方法を次に示します。

**ポイントのフィルタリング**: 現在のマップ ビューポートと交差するポイントをフィルタリングするには、「[交点計算](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_spatial.htm#intersects)」を使用します。

**マーク サイズの調整**: ビューポートのサイズに基づいてマーク サイズを調整するには、「[面積計算](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_spatial.htm#area)」を使用します。

**新しいマップ ポリゴンの作成**: さまざまなマップ ポリゴンを比較し、現在のビューポートに基づいて新しいポリゴンを生成するには、「[空間演算子](https://help.tableau.com/current/pro/desktop/ja-jp/spatial_parameters.htm#spatial-operators)」を使用します。

**パラメーターを直接視覚化**: 計算でパラメーターを使用して現在のビューポートを表示することで、パラメーターを視覚化できます。

**複数のマップの同期**: 1 つ目のマップをビューポートとして選択し、ビューポートを使用して 2 つ目のマップのデータをフィルタリングします。これにより、1 つ目のマップに表示されているエリアに基づいて 2 つ目のマップが更新されます。

この図では、1 つのマップがビューポート パラメーターとして使用されています。「ニューヨークの地下鉄」マップでズームインとズームアウトを行うと、「ニューヨークの学校」マップも同時に変更されます。  
  
![ダッシュボード上の 2 つのマップ。1 つは「ニューヨークの学校」を示し、もう 1 つは「ニューヨークの地下鉄」を示しています。これらは同じレベルにズームインされ、マップ ビューポートがマップを同期しているため、一方のマップ ビューポート パラメーターを使用すると、もう一方もズームインとズームアウトを行います。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/Map_Viewport_Parameter_sync_maps.png)

## 動的なマップ ビューポート パラメーターの作成方法

1. \[データ\] ペインで、右上隅のドロップダウン矢印を選択し、\[パラメーターの作成\] を選択します。
2. \[パラメーターの作成\] ダイアログ ボックスで、パラメーターに名前を付けます。
3. \[データ型\] を \[空間\] に設定します。
4. \[許容値\] を \[すべて\] に設定します。
    
    注: \[リスト\] は動的なマップ ビューポート パラメーターと互換性がありません
5. \[動的な値\] で \[マップ ビューポート\] メニューを展開し、ビューポートとして使用するマップを選択します。  
      
    ![データ型のオプションを \[空間\] に設定し、許容値を \[すべて\] に設定したパラメーター ダイアログを作成します。\[動的な値\] メニューが展開され、マップ ビューポートが表示されます。](Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> ヒント: 使用したいマップが表示されない場合は、ワークシートに移動してビューポートを初期化します。次に、パラメーター ダイアログをもう一度開くと、マップ ビューポートが一覧表示されます。

コントロールやアクションを使用してパラメーター値を設定しないでください。パラメーター値は、マップをズームインおよびズームアウトするたびに変化します。コントロールやアクションによって設定された値は、マップ ビューポートの値で上書きされます。

パラメーターの作成と Viz でのパラメーター コントロールの表示の詳細については、「[パラメーターの作成](https://help.tableau.com/current/pro/desktop/ja-jp/parameters_create.htm)」を参照してください。

空間パラメーターと演算子の詳細については、「[空間パラメーターと演算子](https://help.tableau.com/current/pro/desktop/ja-jp/spatial_parameters.htm)」を参照してください。