---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98b60422c6ad2152b33c13bf87e8dfb878dbe80f47a91970f9816e409e16cfce
title: スタック マーク
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1c93fa4bcaa0f6dd569148166670ffd0c53594d43bd6e4d9b54f7490472f76e
description: Understand how marks are stacked along a numeric axis.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# スタック マーク

スタック マークは、データ ビューに数値軸が含まれる場合に関係します。つまり、1 つ以上のメジャーが \[行\] シェルフまたは \[列\] シェルフに配置されている場合です。マークを積み上げると、マークは軸に対して累積的に描画されます。マークを積み上げない場合、マークは軸に対して個別に描画されます。つまり、オーバーラップします。

スタック マークは、棒グラフで特に便利なので、Tableauでは自動的に棒が積み上げられます。また、線など他のマークでもスタック マークが便利な場合があります。

特定のビューでマークを積み上げるかオーバーラップさせるかを制御するには、\[分析\] \> \[スタック マーク\] メニュー項目を選択します。

マークを積み上げるかどうかを Tableau が自動的に選択することを許可するか、\[オン\] または \[オフ\] を指定することができます。既定のモードは、自動です。自動モードの場合、\[スタック マーク\] メニューにスタック マークがオンかオフかが示されます。

\[スタック マーク\] メニューで \[オン\] または \[オフ\] を選択すると、手動モードに切り替わります。この選択は、ビューに加えるすべての変更に適用されます。

次の例は、スタック マークを示します。

## 例 – 積み上げ棒グラフ

次の積み上げ棒グラフのビューを見てみましょう。これは、\[列\] シェルフにディメンションを、\[行\] シェルフにメジャーを配置し、データをディメンションに基づいて色でエンコードして作成されました (つまり、\[マーク\] カードの \[色\] のディメンションをドロップすることです)。

![顧客セグメントと出荷モード別の利益の積み重ね棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/stackmarks_4.png)

## 例 – 線の積み上げ

次のデータ ビューを考えてみましょう。これは、\[列\] シェルフにディメンションを、\[行\] シェルフにメジャーを配置し、データをディメンションに基づいて色でエンコードして作成されました (つまり、\[マーク\] カードの \[色\] のディメンションをドロップすることです)。マーク タイプは線であるため、マークは自動的に積み上げられません。代わりに、線は横軸から個別に描画されます。

![顧客セグメント別の利益の折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/stackmarks_2.png)