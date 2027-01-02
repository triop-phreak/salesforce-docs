---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a59c9cbb9d521bfbe67ae0b39eae54606d49ad3dda131c3fea62710892044c1b
title: 表示形式を使用したビューの開始
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 708128f73c382a5a2df272da3d960291d656dd92ce01ace33d89d7022eca8395
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 表示形式を使用したビューの開始

表示形式は、ビューで既に使用されているフィールドと、\[データ\] ペインで選択されているフィールドに基づいてビューを作成します。表示形式を開くには、ツールバー ![ツールバーの \[表示形式\] ボタン。](Img/environ_showmebutton.png) の \[表示形式\] をクリックします。

## 選択したフィールドに基づくビューの開始

表示形式を使用するには、\[データ\] ペインで分析するフィールドを選択し、\[表示形式\] ペインで、作成するビューのタイプを選択します。Tableau は選択されたフィールドを自動的に評価し、これらのフィールドに適切ないくつかの種類のビューのオプションを示します。

1. \[データ\] ペインで、分析したいフィールドを選択します。複数選択を行うには、Ctrl キー (Mac では Command キー) を押しながら選択します。
    
    ![ディメンションとメジャーのリストを含むデータ ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/showme1_10.0.png)
2. ツールバーの \[表示形式\] をクリックして、作成するビューの種類を選択します。
    
    ![さまざまな種類のチャートがある表示形式のプレビュー メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/showme3.png)
    
    各 Viz のタイプにカーソルを合わせると、各 Viz のタイプの最小要件を示す説明が表示されます。この例では、積み重ね棒グラフが選択されています。
3. Tableau は自動的にデータのビューを作成します。
    
    ![2011 年から 2014 年までの地域別の売上と利益を示す積み重ね棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/showme2.png)

## データ ソースのフィールドに基づくビューの開始

バージョン 25.2 以降の Tableau では、ワークシートにデータがほとんどない、またはまったくない場合でも、データ ソースのフィールドを使用して Viz を構築できます。データ ソースが \[データ\] ペインで選択されていることを確認してください。

作成する Viz のタイプを選択し、\[Choose for me (自動作成)\] を選択します。  
  
![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/showme_chooseforme.png)

Tableau は、データ ソースのフィールドを使用して自動的に Viz を作成します。Viz にフィールドをドラッグして、ビューをさらに調整できます。

## 表示形式を使用した折れ線グラフの作成

この例では、表示形式を使って、収益を時間の関数として表示する折れ線グラフを作成します。

1. \[データ\] ペインで、**\[Order Date (オーダー日)\]** と **\[Profit (収益)\]** を選択します。フィールドを選択する際、Ctrl キー (また Mac では Command キー) を押したままにします。
2. \[表示形式\] カードが表示されていない場合、ツール バーの \[表示形式\] をクリックすると表示されます。
3. \[表示形式\] ペインで、Tableau が推奨するビューのタイプをオレンジ色の枠線を使用して表示します。
    
    ![折れ線グラフの種類が選択された表示形式ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/example6c.png)
    
    日付ディメンションとメジャーが選択されているため、Tableau は折れ線グラフ ビューを構築することをお勧めします。たいていの場合、一定の期間にわたってメジャー バリューの変化を観察するには、折れ線グラフが最適な方法です。

以下のビューは結果のグラフを示しています。線上の各点は、対応する年の収益の合計を表しています。

![時間の経過に伴う利益の増加を示す折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/example6d_10.0.png)

ツール バーの \[マーク ラベルを表示\] ボタンをクリックすると、ポイントがもっと見やすくなります。

![時間の経過に伴う利益の増加を示す折れ線グラフ。データ ポイントには利益がドル単位でラベル付けされています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/example6e_10.0.png)

## 表示形式を使用した散布図の作成

この例では、表示形式を使用して、製品および顧客ごとの売上高と利益の比較を示す散布図を構築します。

1. \[データ\] ペインで、**\[Customer Name (顧客名)\]** と **\[Product Name (製品名)\]** ディメンション フィールド、**\[Profit (収益)\]** と **\[Sales (売上)\]** メジャー フィールドを選択します。複数のフィールドを選択する際、Ctrl キー (また Mac では Command キー) を押したままにしてフィールドをクリックします。
2. ツールバーの \[表示形式\] をクリックします。
3. \[表示形式\] から散布図のグラフ タイプを選択します。
    
    ![散布図のチャートの種類が選択された表示形式ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/example7c.png)

Tableau は選択したフィールドを使用して散布図を作成します。Viz にフィールドをドラッグして、ビューをさらに調整できます。

![利益と売上の相関関係を示す散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/example7d_10.0.png)