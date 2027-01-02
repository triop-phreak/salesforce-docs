---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b0cc182bb97dd6ad8729fc8b5a385b58457519c1b3868237c3815dd7d6d031c
title: 日付レベルの変更
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aa64143191d9ac6493a7eb644cc7273851091aa733ce33469311b9815e77a07
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 日付レベルの変更

フィールドの日付レベルを変更するには、それを \[行\] または \[列\] (または別のシェルフ) にドラッグし、コンテキスト メニューをクリックしてレベルを選択します。

各レベルでは、設定の効果を示すプレビューが表示されます。

![データ レベルを選択します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/date_level_selection.gif)

**詳細**: 日付についての関連する概念については、Tableau ビジョナリである Josh Milligan の [VizPainter](https://vizpainter.com/) ブログで[「Dates in Tableau make me want to tear my hair out!」](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) (Tableau の日付は髪をかきむしりたくなる!) を参照してください。日付部分と日付値の仕組みに関する詳細なデモを見るには、無料のビデオ プレゼンテーション[「Greatest of All Time Analytics: Conquering Date Calculations」](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations)(58 分間) をご覧ください。

Tableau Desktop では、Windows でのみキューブ (多次元) データ ソースをサポートしています。キューブ (多次元) の日付の場合、コンテキスト メニューで使用できるレベルは、日付階層で定義されたレベルによって決まります。

## 日付レベルの設定

日付レベルの設定は日付部分と日付値のセクションごとに整理されています。

日付部分は、日付の特定の部分のレベルに集計されたデータを提供します。たとえば、任意の年の 5 月や、任意の月の 8 日などです。

![年、四半期、月、日などの日付オプションが強調表示されたドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/date_level_date_part.png)

_日付部分_

日付値では、2015 年 5 月や 2015 年 5 月 8 日など、特定のレベルに切り詰められた実際の日付が示されます。

![年、四半期、月、週番号、日などの日付値が強調表示されたドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/date_level_date_value.png)

日付値 (切り詰められた日付としても知られる)

最も細かい詳細レベル (行レベルまたはレコードレベルのデータとしても知られる) を取得するには、\[正確な日付\] を選択します。

![正確な日付オプションが強調表示されたドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/date_level_exact.png)

正確な日付

特定のレベルを選択すると、その日付フィールドに対する計算が行われます。データ ソースの特定の行の日付が 01/23/16 だとします。年は 2016、1 月は第一四半期となるため四半期は 1、1 月 23 日は第四週のため、週番号は 4 になります。

日付レベルの計算方法は、データ ソースの \[日付のプロパティ\] の設定によって異なります。詳細については、[データ ソースの日付のプロパティ](https://help.tableau.com/current/public/desktop/ja-jp/date_properties.htm)を参照してください。

**注:** すべての日付レベルが常に関連しているわけではありません。たとえば、日付形式に時間、分、秒などの時間情報が含まれていない場合、これらのオプションはビューにデータを追加しません。

## 同じ Viz で複数の日付レベルを使用する

さまざまな詳細レベルの日付を同時に使用することができます。これを行うには、ビューの日付フィールドで ![プラス記号。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/symbol_plusminus.png) コントロールをクリックします。これを日付のドリルダウンと言います。たとえば、不連続日付 \[年(オーダー日)\] にドリルダウンすると、Tableau は初めの日付の右に 2 番目のフィールド \[四半期(オーダー日)\] を追加します。日付フィールドで利用可能で最も詳細なレベルに到達するまでドリルダウンし続けることができます。

また、日付フィールドを \[行\] シェルフまたは \[列\] シェルフに複数回ドラッグしてネストし、さまざまな詳細レベルにドリルダウンすることもできます。

たとえば、このビューでは、年レベルからドリルダウンして、四半期レベルも表示します。

![2012 年から 2015 年までの四半期ごとの利益と売上を示す折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dates_3.png)

日付フィールドのいずれかを削除し、残っている日付フィールドのコンテキスト メニューから \[月\] を選択すると、すべての年にまたがって各月を表示できます。

![月ごとの利益と売上を表示する折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dates_4.png)

さらに細かいレベルまで表示するには、下にある、フィールドのコンテキスト メニューの連続セクションから \[月\] を選択します。

![月、四半期、年などでデータをフィルタリングするオプションを備えたフィールド コンテキスト メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dates_4point5.png)

利用可能な年の範囲で、日付が月別の細かさのレベルで表示されます。

![利益と売上の傾向を表示する折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/dates_5.png)