---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd41e4d1ae85ec597f5e2cfd2dd367b9ba52eb6abd32a1d20053f9c64055590c
title: 簡易表計算
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ecca8066a22b330d917c6965dac795e4cbd2dad5ef344cbccb6996c79f22b85
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 簡易表計算

簡易表計算では、実行する計算のタイプに対し最も一般的な設定を使用して、ビジュアライゼーションに共通の表計算をすばやく適用できます。この記事では、例を使用してビジュアライゼーションに簡易表計算を適用する方法について説明します。

Tableau では、次の簡易表計算を使用することができます。

- 累計
- 差
- 差の割合
- 合計に対する割合
- ランク
- 百分位
- 移動平均
- 現時点年間累計の合計
- 複合成長率
- 前年比成長率
- 現時点年間累計の成長

このうちいくつかの詳細については、[表計算のタイプ](https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations_definebasic_runningtotal.htm)を参照してください。

## 簡易表計算と表計算の相違点

簡易表計算とは、Tableau のビジュアライゼーションに簡単に適用できる表計算です。選択した計算タイプで最も一般的な設定でビジュアライゼーションに適用されるため、分析を続行することができます。従来の表計算でも同じ設定を適用できますが、手動で適用する必要があります。

## ビジュアライゼーションへの簡易表計算の適用

以下の手順に従って、ビジュアライゼーションへの簡易表計算の適用方法を学習してください。

### ビジュアライゼーションの設定

1. Tableau Desktop を開きTableau に付属の **"Sample - Superstore (サンプル - スーパーストア)"** データ ソースに接続し、新しいワークシートに移動します。
2. **\[データ\]** ペインから、\[オーダー日\] を \[列\] シェルフにドラッグします。
3. \[州(都道府県)\] を \[行\] シェルフにドラッグします。
4. \[売上\] を \[マーク\] カードの \[テキスト\] にドラッグします。
5. \[利益\] を \[マーク\] カードの \[色\] にドラッグします。
6. \[マーク\] カードで、\[マーク タイプ\] ドロップダウンをクリックし、\[四角\] を選択します。
    
    ![マーク カードのドロップダウン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/quicktablecalc1.png)

ビジュアライゼーションが更新されて次のような表示になります。

![州別および年別の売上データを示すヒートマップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/quicktablecalc2.png)

### 簡易表計算の適用

1. \[マーク\] カードの \[SUM (収益)\] を右クリックし、\[簡易表計算\] > \[移動平均\] を選択します。
    
    **注**: 簡易表計算は、ビューのメジャーでのみ実行できます。
    
    デルタ記号がフィールドに表示され、簡易表計算がフィールドに適用されたことを示します。ビジュアライゼーションの色が更新され、年間収益の移動平均が表示されます。

![簡易表計算。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/quicktablecalc3.gif)

### (オプション) 簡易表計算のカスタマイズ

1. \[マーク\] カードの \[SUM (収益)\] を右クリックし、\[表計算の編集\] を選択します。
2. ダイアログ ボックスが開き、次のオプションを構成できます。

- 表計算のタイプ
- 値の集計方法
- 計算の実行方法 (計算の場所と区分の指定方法)

これらのオプションの詳細については、[表計算のタイプ](https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations_definebasic_runningtotal.htm)および[基本: 方向の指定と区分の指定](https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations.htm#Basics)を参照してください。

ビジュアライゼーションは、計算に加えた変更に応じて更新されます。ハイライトと番号を使用して、計算の実行方法について説明します。たとえば、次の画像では、表の各州に対して計算を実行しています。

![表計算ダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/quicktablecalc4.png)

この設定を変更すると、ビジュアライゼーションとハイライトが更新されて変更が示されます。

![表計算ダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/quicktablecalc5.png)

## 関連項目

[計算を理解する: 表計算](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_understand_types.htm#Table)

[表計算での値の変換](https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations.htm)

[表計算のカスタマイズ](https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations_custom.htm)