---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2561d75c33ddcf428b6e687ecb8d7e0543dabb8d38093b49cb7d62ae1da0037
title: FIXED 詳細レベル表現
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9b4b65033e54520b556f086f50ead121cc54adb0cb119bc62dd509240b50800
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# FIXED 詳細レベル表現

FIXED 詳細レベル表現は、ビュー内のディメンションに関係なく、指定されたディメンションを使用して値を計算します。

次の例は、サンプル - スーパーストア データ ソースを使用して再作成できます。

## 例 1

以下のビューは、顧客の初回購入日とその後の購入日との間の間隔を示しています。

![時間の経過とともに平均売上を表示する折れ線グラフ。折れ線グラフ内の特定のポイントを指すテキスト ボックスには、「最初の顧客は最初に多額の購入を行い、その後もさらに購入する傾向があります。」と書かれています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calculations_lod_fixed_ex1_758x524.png)

### 手順

ここでは、Tableau Desktop が提供するサンプル - スーパーストアデータ ソースを使用して上のビューを作成する方法について説明します。

1. FIXED 詳細レベル表現と日付の減算の 2 つの計算フィールドを作成します。
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>名前</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>式</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">初回購入日</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [Customer Name] : MIN([Order Date])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">初回の購入以来の日数</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('day', [Order Date])-DATETRUNC('day', [First Purchase Date])</td></tr></tbody></table>
2. \[データ\] ペインの \[メジャー\] エリアから、\[初回購入依頼の日数\] を \[ディメンション\] エリアまでドラッグします。
    
    この計算フィールドには減算操作が含まれているため、結果が数値になります。そのため、Tableau はこのフィールドをメジャー カテゴリーに割り当てます。ただし、ディメンションとして使用することもできます。
3. \[初回の購入以来の日数\] を \[列\] までドラッグします。
4. \[列\] の \[初回の購入以来の日数\] をクリックし、\[連続\] を選択します。
5. \[行\] に \[売上\] をドラッグします。
6. \[行\] の \[売上\] の集計方法を \[SUM\] から \[AVG\] に変更します。
7. \[行\] の \[売上\] に累計の簡易表計算を追加します。
8. \[初回購入日\] を \[色\] までドラッグします。
9. \[色\] の YEAR(First Purchase Date) フィールドの \[+\] ボタンをクリックして、日付階層の次の下位レベルを追加します:QUARTER(First Purchase Date)。
    
    ![マーク カードのピルにカーソルが合わされ、「最初の購入日の年」というツールヒントが表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calculations_lod_fixed_ex1b.png)
10. Tableau では、2 つのフィールドが \[色\] に自動的に配置されませんが、QUARTER(First Purchase Date) フィールドの左のアイコンをクリックして \[色\] を選択することにより、そうすることができます。
    
    ![マーク カードのピルの横にあるドロップダウン メニューが展開され、いくつかのオプションが表示され、その中から色が選択されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calculations_lod_fixed_ex1c.png)
11. \[色の凡例\] をビューの左側にある \[マーク\] カードの下までドラッグします。
    
    この時点で、ビューは次のように見えます。
    
    ![2013 年から 2016 年までの四半期ごとの累積平均売上を表示する折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calculations_lod_fixed_ex1d.png)

視覚化により、ビューを操作する際の洞察性が高まります。左側の色の凡例で個別の四半期を選択すると、特定の四半期に購入した顧客が、その後の各四半期にどのように消費を継続しているかが分かります。初期 (2013 年) に購入した顧客は、お金を使う期間が他よりも長いことを考慮に入れたとしても、他よりも高い比率でお金を使う傾向があります。したがって、青い線 (2013 年) は、x 軸上で他の線よりも高い位置まで上昇しています。標準の日付値を y 軸で使用した場合、ビューの作成はより簡単でしたが、線がすべて同じ座標からスタートしないため、取得率が比較しづらくなります。

YEAR(First Purchase Date) または QUARTER(First Purchase Date) を \[色\] からドラッグして外して、季節または年間の傾向をよりはっきりとさせることもできます。

## 例 2

次の FIXED 詳細レベル表現は、地域ごとの売上合計を計算します。

`{FIXED [Region] : SUM([Sales])}`

この、\[地域ごとの売上高\] という名前の詳細レベルは、その後、\[テキスト\] に配置され、地域ごとの売上高合計を表します。

![米国の地域別、州別の売上合計を示す表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calculations_lod_fixed_states.png)

ビューの詳細レベルは \[**地域**\] プラス \[**州**\] ですが、FIXED 詳細レベル表現がビューの詳細レベルを考慮しないので、計算では \[**地域**\] ディメンションのみが使用されるので、各地域の個々の州の値は同じになります。その理由については、[詳細レベルの式と集計](https://help.tableau.com/current/public/desktop/ja-jp/calculations_calculatedfields_lod_replication.htm)を参照してください。

FIXED の代わりに INCLUDE キーワードが詳細レベル表現で使用されている場合、式の値を決めるにあたって Tableau がビュー (\[州\]) 内の追加のディメンションを使用して式 (\[州\]) にディメンションを追加するので、州ごとに値が異なります。結果は次のようになります。

![地域別の州の人口を示す表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/calculations_fixed_states_include.png)