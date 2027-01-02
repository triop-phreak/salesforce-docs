---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c5cb712f9e88b6db07d7cea36a48a33c120b3f7ceb732672c6f649102616966
title: 注釈の追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c895d5bc00d4617fa1c4c4a2e317a60d569c6f7da263a8ad0f6060fee0d59ff
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 注釈の追加

注釈をビジュアライゼーションに追加して、特定のマーク、地図上の場所などの特定のポイント、または散布図マークのクラスタなどのエリアをコールアウトします。

**注**: Web 作成では、(ワークシートまたはダッシュボード内の) ビューを右クリックしてポイントまたはマーク注釈を選択することにより、注釈の作成や削除を実行できます。注釈を再度右クリックすると注釈を編集または削除できます。現時点では、注釈の書式設定や移動は Web ではサポートされていません。

ビジュアライゼーションに他のテキスト エレメントを追加して書式設定するには、[ビューの各部分の書式設定](https://help.tableau.com/current/public/desktop/ja-jp/formatting_specific_titlecaption.htm)を参照してください。

## 注釈の追加

注釈を viz に追加するには

1. ワークシートでデータ ポイントを右クリック (Mac では Control を押しながらクリック) するか、viz で注釈を追加する場所を特定して \[注釈を付ける\] を選択し、追加する注釈のタイプを選択します。
    
    Tableau では、次の 3 つの注釈タイプがあります。
    
    - マーク - 選択したマークに関連付ける注釈を追加するには、このオプションを選択します。このオプションは、データ ポイント (マーク) が選択されている場合にのみ使用できます。
    - ポイント - ビュー内の特定のポイントに注釈を付けるには、このオプションを選択します。
    - エリア - 外れ値のクラスタ、対象範囲など、viz 内のエリアに注釈を付けるには、このオプションを選択します。
2. \[注釈の編集\] ダイアログ ボックスを開いて、注釈に表示するテキストを入力します。  
      
    注釈テキストに動的変数を挿入するには、\[挿入\] メニューを使用します。たとえば、注釈は参照元データが変更されると更新されるデータ値を表示できます。使用できる動的変数は、マーク、ポイント、またはエリアに注釈を付けているかどうかによって決まります。
3. 終了したら、\[OK\] をクリックします。
    
    viz に注釈が付いて更新されます。
    
    ![マークに注釈を付けるプロセス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/annotate1.gif)

## 注釈の編集

注釈を編集するには

1. viz 内の注釈を右クリック (Mac では Control を押しながらクリック) し、\[編集\] を選択します。
2. \[注釈の編集\] ダイアログ ボックスを開いて注釈テキストを編集し、\[**OK**\] をクリックします。
    
    ![マークの注釈を編集するプロセス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/annotate2.gif)

## 注釈の再配置

注釈を追加したら、注釈の移動、サイズの変更、線の調整、およびテキストの移動を行うことができます。注釈の種類によって再配置や変更の方法が異なります。このセクションでは、注釈の種類ごとに再配置、サイズ変更、および変更の方法について説明します。

マーク注釈

マーク注釈を選択すると、本体と線が選択され、複数のサイズ変更ハンドルが表示されます。これらのハンドルを使用して、本体と線のサイズを変更します。

![選択したボックスのサイズ変更マーク。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark1.png)

#### 本体の位置を変更するには

- 選択した注釈の本体をクリックして新しい位置にドラッグします。
    
    ![選択したボックスのサイズ変更マーク。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark2.png)

#### 本体のサイズを変更するには

- 本体のサイズ変更ハンドルをクリックして左右にドラッグします。テキストと高さは、本体の幅に合わせて自動的に調整されます。
    
    ![選択したボックス上のボックスのサイズを変更するハンドル アイコン。ボックスのサイズを左または右に変更するオプションがあります。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark4.png)

#### 線のサイズを変更するには

- 線のサイズ変更ハンドルをクリックしてドラッグします。 ![テキストのハンドル アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark5.png)
    
    ![選択したボックスのサイズが変更されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark6.png)

ポイント注釈

ポイント注釈は、リファレンス ラインや軸上の値など、ビューの特定のポイントにマークを付けます。ポイント注釈は、線とテキストで表示されます。ポイント注釈を選択すると、複数のサイズ変更ハンドルが表示されます。これらのハンドルを使用して、本体と線の位置とサイズを変更します。

![ポイント注釈ボックスが付いた Viz。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_point1.png)

#### 本体の位置を変更するには

- 選択した注釈の本体をクリックして新しい位置にドラッグします。本体を移動すると、選択した特定のポイントを指すように、線のサイズは自動的に変更されます。
    
    ![ボックス本体の位置を変更するアイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_point2.png)

#### 本体のサイズを変更するには

- 両側のサイズを変更するハンドル ![ボックスのサイズを変更するハンドル アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark3.png) をクリックして左右にドラッグします。テキストと高さは、本体の幅に合わせて自動的に調整されます。
    
    ![本体のサイズが変更されたテキスト ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_point3.png)

#### 線の終点を移動するには

- 新しい位置を指すように、線の端 ![ボックスのサイズを変更するハンドル アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark3.png) をクリックしてドラッグします。
    
    ![線の端の点を使用してサイズが変更されたテキスト ボックス。 ](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_point4.png)

エリア注釈

エリア注釈を使用すると、ビューのエリアをハイライトまたはコールアウトすることができます。エリア注釈は特定のマークに関連付けられておらず、一般的には複数のマークのコールアウトに使用されます。エリア注釈を選択すると、複数のサイズ変更ハンドルと 2 つのテキスト ハンドルが表示されます。これらのハンドルを使用して、ボックスとテキストの位置とサイズを変更します。

![データ ポイントのクラスターを強調表示する赤いボックスが付いた散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_area1.png)

#### ボックスの位置を変更するには

- 選択した注釈のボックスをクリックして新しい位置にドラッグします。

![データ ポイントのクラスターを強調表示する領域注釈の図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_area2.png)

#### ボックスのサイズを変更するには

- ボックスのサイズ変更ハンドルのいずれかをクリックしてドラッグします。 ![ボックスのサイズを変更するハンドル アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark3.png)

![データ ポイントのクラスターを強調表示する赤いボックスが付いた散布図。ボックスは右下隅でサイズを変更します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_area3.png)

#### テキストの位置を変更するには

- 中央のテキスト ハンドル ![テキストのハンドル アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark5.png) をクリックして新しい位置にドラッグします。

![データ ポイントのクラスターを強調表示する赤いボックスが付いた散布図。ボックス上のポイントは、サイズを変更するためにドラッグできる場所を示しています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_area4.png)

#### テキストの幅を変更するには

- 右のテキスト ハンドル ![テキストのハンドル アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_mark5.png) をクリックして左から右へドラッグします。テキストの高さは、幅に合わせて自動的に調整されます。

![データ ポイントのクラスターを強調表示する赤いボックスと、サイズを変更するために右にドラッグされているタイトル ボックスを含む散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/resize_area5.png)

## 注釈の書式設定

注釈のテキスト、本文、行を変更できます。たとえば、本体をボックスや単一端にするか、または完全に非表示にするかどうかを指定できます。また、マークやポイント注釈の線の最後に矢印や点を付けるか、線のままにするかなどを指定できます。

**注釈を書式設定するには**

1. 1 つまたは複数の注釈を選択し、選択した注釈の 1 つを右クリック (Mac では Control を押しながらクリック) して、\[書式設定\] を選択します。
    
    \[**データ**\] ペインのワークスペース左側にある \[書式設定\] ペインを開きます。
2. \[書式設定\] ペインでドロップダウンを使用して、フォントのプロパティ、テキストの配置、線のスタイル、および網掛けを指定します。
    
    ![マークの注釈を編集するプロセス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/annotate3.gif)

## 注釈の削除

viz から注釈を削除するには

1. viz で 1 つまたは複数の注釈を選択します。
2. 選択した注釈の 1 つを右クリック (Mac では Control を押しながらクリック) して、\[削除\] を選択します。

## 関連項目

[マーク ラベルの表示、非表示、および書式設定](https://help.tableau.com/current/public/desktop/ja-jp/annotations_marklabels_showhideworksheet.htm)