---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6beb9984e096e5a704e8c8bb3a06cd30e78145d1f2a73043275f36a67ffadd42
title: Tableau で計算フィールドを使って作業するためのヒント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e10cc1ba9f9b61515fd5e7ea7333bbe41162273bafe69db88474ad0a5572333
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau で計算フィールドを使って作業するためのヒント

Tableau でより効率的に計算フィールドを作成および編集するために、この記事では計算エディターで作業するためのくつかのヒントを記載しています。

**注**: このトピックの gif は、古いバージョンの UI を示しています。**データ**ペインではディメンションとメジャーが呼び出されなくなりました。

## 計算エディターにフィールドをドラッグ アンド ドロップする

計算エディターでフィールドを作成する時、いつでも \[データ\] ペインからエディターに既存のフィールドをドラッグすることができます。

![Tableau で計算フィールドを作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_tips1.gif)

## 計算エディターから \[データ\] ペインに式をドラッグ アンド ドロップする

計算エディターで計算を入力するときに、式のすべてまたは一部をハイライトし、\[データ\] ペインにドラッグして、新しい計算フィールドを作成することができます。次に、名前を入力してフィールド名を変更します。詳細については、[アドホック計算](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_adhoc.htm)を参照してください。

![Tableau で計算フィールドを作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_tips2.gif)

## 計算エディターで関数参照を使用する

計算エディターで計算を入力するときに、関数参照を使って Tableau で使用できる全ての関数を参照することができます。

**関数参照を開くには**

計算エディターで、エディターの右側の三角形のアイコンをクリックします。

![Tableau で演算子を使用して計算フィールドを作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_tips7.gif)

参照から式に関数を追加するには

関数参照で、関数をダブルクリックします。

![Tableau で演算子を使用して計算フィールドを作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_tips3.gif)

## 式の自動補完機能のメリットを活用する

計算エディターで式を入力すると、Tableau は式の項目を完成するためのオプションを提案します。Tableau は、入力した文字列で始まる、あるいはそれを含む、関数、データ ソースのフィールド、パラメーター、セット、およびビンを提案します。提案のリストは入力するに従い更新されます。

自動補完から式に項目を追加するには

キーボードで Enter を押して、ハイライトされた提案を選択します。キーボードの上下矢印を使って自動補完リストの項目内を移動することができます。

![Tableau で演算子を使用して計算フィールドを作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_tips4.gif)

## 表計算を編集するために計算エディターにドラッグする

表計算を作成するときに、計算エディターにドラッグして式を確認したり変更したりすることができます。

**計算エディターで表計算を編集するには**

1. **\[分析\]** メニューで **\[計算フィールドの作成\]** を選択します。
2. ワークシートから、表計算を計算エディターにドラッグします。
3. 終了したら、\[OK\] をクリックします。

![Tableau で計算フィールドを作成します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_tips5.gif)

## 計算エディターでテキストをサイズ変更する

計算を作成または編集するときに、計算エディターでテキストのサイズを調整することができます。

**計算エディターでテキストのサイズを拡大するには**

キーボードで、`CTRL` と `+` キー (Mac では `Command +` キー) を押します。

**計算エディターでテキストのサイズを縮小するには**

キーボードで、`CTRL` および `-` キー (Mac では `Command -` キー) を押します。

**注**: テキストサイズは、エディターを閉じるまで保持されます。次にエディターを開くときには、テキストは既定サイズになっています。

## どのシートが計算フィールドを使用しているかを確認する

計算フィールドを編集するときに、\[**Sheets Affected** (影響を受けるシート)\] をクリックして、他にどのシートがそのフィールドを使用しているかを確認することができます。変更をコミットすると、これらのシートも更新されます。

![計算を変更するとシート 2 とシート 4 が変更される可能性があることを示す警告とともに表示される利益計算の記号。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calcs_tips6.png)

## 数字と日付の書式設定

> [!TIP]
> 
> **ヒント**: 計算が必要なく、書式設定だけが必要な場合もあります。

数字や日付の値が正しくても、期待通りに表示されないことがあります。たとえば、日付が 2027 年 2 月 2 日ではなく 2027/02/02 と表示される場合があります。これを修正するのに日付計算は必要ありません。代わりに、目的の視覚的なプレゼンテーションになるように[日付を書式設定](https://help.tableau.com/current/pro/desktop/ja-jp/dates_custom_date_formats.htm)します。  

同様に、`ROUND()`  関数の結果も、データ ソースの詳細が原因で適切に表示されないことがあります。結果の表示方法を制御するには、[数値形式を設定](https://help.tableau.com/current/pro/desktop/ja-jp/formatting_specific_numbers.htm)して、小数点以下の桁数を指定します。