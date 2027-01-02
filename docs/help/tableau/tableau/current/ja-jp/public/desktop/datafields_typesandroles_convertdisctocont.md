---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68f39c0718ce068ebcd9446c903c94cd7e01aef836c5203195faa5c80b0181fe
title: 不連続フィールドと連続フィールドの変換
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9341278cd41f17cb7f5f0be48131548774081843b6210ab303a360309b6f04ee
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 不連続フィールドと連続フィールドの変換

メジャーは不連続から連続、連続から不連続に変換できます。さらに、日付ディメンションやその他の数値ディメンションを不連続または連続のいずれかに変換できます。連続および不連続フィールドについての詳細は、[ディメンションとメジャー、青と緑](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles.htm)を参照してください。

また、[メジャーのディメンションへの変換](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_convertdimtomeas.htm)することもできます。

## メジャーの変換

メジャーは不連続から連続、連続から不連続に変換できます。フィールドをクリックし、\[不連続\] または \[連続\] を選択します。連続フィールドは緑、不連続フィールドは青になります。

\[データ\] ペインのメジャーからフィールドを右クリックし、\[不連続に変換\] または \[連続に変換\] を選択します。それに応じてフィールドの色が変わります。

## 日付フィールドの変換

日付フィールドは不連続と連続を切り替えることができます。不連続な日付はラベルとして機能し、連続日付にはメジャーと同様の軸があります。

不連続から連続、または連続から不連続に変更するには、ビューでいずれかの日付フィールドをクリックし、コンテキスト メニューでオプションを 1 つ選択します。

\[データ\] ペインの日付フィールドを変換するには (およびそれによってビューにドラッグしたときの既定の結果を決定するには)、フィールドを右クリックし、\[不連続に変換\] または \[連続に変換\] を選択します。

## フィールドのドロップ ダイアログを使用する

一部のユースケースでは、ショートカットとして、データ ペインからビューにフィールドを右クリックしてドラッグ (Mac では Option キーを押しながらドラッグ) できます。これにより、さまざまな形式のフィールドを含む \[フィールドのドロップ\] ダイアログが開きます。使用できるオプションは、ドラッグするフィールドのデータ型によって異なります。このダイアログの主な目的は集計を選択することですが、ディメンションからメジャーに変更したり、連続と不連続を選択したりするためのオプションが提供される場合もあります。

![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dropfield_string.png "文字列ディメンションの [フィールドをドロップ] ダイアログ")

使用するオプションを選択し、\[OK\] をクリックしてドラッグ操作を完了します。