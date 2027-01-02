---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8f640da2adf765beaf317c01d18e5a754957032cca1e9d6fe54392b0e777326
title: フィールドおよびフィールド ラベルの書式設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e3296bf0f084b6f83e9e23ebbd04ddb2ccfdcdc2964fccd71311312d01b7f22
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# フィールドおよびフィールド ラベルの書式設定

ビューの特定のフィールドや個々のフィールドのラベルを書式設定できます。このようにして書式設定を変更した場合は、書式設定の変更はビュー内に表示されているフィールド、または個別ラベルにのみ適用されます。

## フィールドの書式設定

以下のビューの "Month(Order Date)" フィールドは、ヘッダーが Tableau Semibold フォント、青色に書式設定されています。"Profit (収益)" 軸のヘッダー値は変更されません。

![フィールドに青色オプションが選択されたカラー ピッカー メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/field1.png)

**特定のフィールドを書式設定するには**

1. フィールドを右クリックし (Mac では Control を押しながらクリック)、\[書式設定\] を選択します。
    
    ![行シェルフのフィールドの書式を設定するためのオプションを含むドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/field2.png)
    
    \[書式設定\] ペインが開き、選択したフィールドの設定が表示されます。
2. \[書式設定\] ペインに変更を加えます。
    
    "Region (地域)" "Customer Name (顧客名)" などの不連続フィールドの場合、ヘッダーとペインの両方のエリアについてフォントおよび配置プロパティを指定できます。"Profit (収益)" や "Sales (売上高)" などの連続フィールドの場合、ペインおよび軸のフォントプロパティと数値、形式や目盛の色を書式設定できます。その他の軸オプションの詳細については、[軸の編集](https://help.tableau.com/current/public/desktop/ja-jp/formatting_editaxes.htm)を参照してください。変更すると同時にビューが更新されるので、ビューに対する色や書式設定の変更をすぐに確認できます。

## フィールド ラベルの書式設定

フィールド ラベルは、ビューの作成に使用されるデータ フィールドを示す行と列の見出しです。既定では、フィールド ラベルが表示されますが、それらを非表示にするよう選択することもできます。フィールド ラベルが表示される場合は、ビューの 3 つの異なる部分 (行、列、コーナー) に表示されます。以下のビューは、このようなタイプの各フィールド ラベルの例です。

![カテゴリと地域/オーダー日フィールドのラベルが Viz で強調表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/field_label1.png)

このようなタイプのフィールド ラベルごとに、フォント、網掛け、配置、および区切り文字を書式設定できます。

**特定のフィールド ラベルを書式設定するには:**

1. ビューのフィールド ラベルを右クリックし (Mac では Control を押しながらクリック)、\[書式設定\] を選択します。
2. \[書式設定\] ペインで、フィールドラベルのフォント、網掛け、および配置の設定を指定できます。

**注:** 行または列のシェルフに複数のディメンションがある場合、フィールド ラベルは表内で互いに並んで表示されます。各フィールド ラベルは、フォワード スラッシュ記号で他のラベルと区切られます。\[書式設定\] ペインで別の区切り文字を指定します。