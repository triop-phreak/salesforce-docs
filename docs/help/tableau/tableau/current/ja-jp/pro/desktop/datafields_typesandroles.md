---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a30f2b66f98466ece0f962a8d93ed2ddbf63cc02c18f573e3e61c54bb54e90c
title: ディメンションとメジャー、青と緑
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c39df382c70d01003a109aab16cf39e3881f852adfb3c43eda3188510e112e9
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[メイン コンテンツに進む](#main-content)

# ディメンションとメジャー、青と緑

Tableau は、フィールドに含まれるデータの種類に応じて、\[データ\] ペインで各フィールドをディメンションまたはメジャーとして識別します。これらのフィールドを使用して分析を行います。

関連リソースとビデオについては、「[ディメンションとメジャー対連続変数と不連続変数](https://www.tableau.com/ja-jp/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089)」を参照してください。

## データ フィールドの役割とタイプについて

データ フィールドはデータ ソースの列で構成されます。各フィールドには、整数、文字列、または日付などのデータ型と、離散ディメンジョンまたは連続メジャー (またはあまり一般的ではありませんが、連続ディメンジョンまたは離散メジャー) という役割が自動的に割り当てられます。

- _ディメンション_は、データをグループ化またはセグメント化します。ディメンションには通常、定性的な値 (名前、日付、地理的データなど) が含まれます。ディメンションを使用して、データを分類できます。ディメンションはビューの詳細レベルに影響します。
- _メジャー_は集計されます。メジャーには通常、測定可能な数値で定量的な値が含まれます。メジャーをビューにドラッグしたとき、Tableau はそのフィールドに集計を適用します。
    - 集計の詳細については、[Tableau の事前定義済み集計のリスト](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_aggregation.htm#AggFuncs)および[Tableau 内の集計関数](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_aggregate_create.htm)を参照してください。

### 青と緑のフィールド

Tableau は、フィールドが離散的か連続的かによって、ビューでデータを異なる方法で表現します。_連続_と_不連続_は数学用語です。

- _連続的_とは、「途切れるとなく、切れ目のない 1 つのまとまりを作っている」ことを意味します。これらのフィールドは緑色で表示されます。連続フィールドが行シェルフまたは列シェルフに配置されると、ビューに軸が作成されます。
- _離散的_ (不連続) とは、「個別に分離され、区別される」ことを意味します。これらのフィールドは青色で表示されます。離散フィールドが行シェルフまたは列シェルフに配置されると、ビューにヘッダーが作成されます。

### Tableau で利用可能なフィールドのタイプ

この表は、ビュー内の4 つの異なるタイプのフィールドにはどのようなものがあるかを示しています。これらのフィールド タイプの違いの詳細については、トレーニング ビデオ「[ディメンションとメジャー、不連続と連続](https://www.tableau.com/ja-jp/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089)」 (3 分) を参照してください。

<table class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>不連続ディメンション</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/discrete_dim.png" alt="「製品名」というラベルの付いた青いボタン">
                                
                            </td>
                        </tr>
                        <tr>
                            <td>連続ディメンション*</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/continuous_dim.png" alt="緑色の連続ディメンション ピル。">
                                
                            </td>
                        </tr>
                        <tr>
                            <td>不連続メジャー</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/discrete_meas.png" alt="「合計(利益)」というラベルの付いた青いボタン">
                                
                            </td>
                        </tr>
                        <tr>
                            <td>連続メジャー</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/continuous_meas.png" alt="緑色の連続メジャー ピル。">
                                
                            </td>
                        </tr>
                    </tbody>
                </table>

\*データ型が文字列またはブール値であるディメンションは連続にはなりません。日付は最も一般的な連続ディメンションです。

### メジャーの認識

フィールドがメジャーであることを視覚的に認識するには、ビュー内のフィールドのインスタンス ("pill" とも呼ばれます) が関数によって集計されているかどうかを確認します。集約は、フィールド名の前に次のように示されます: `AVG([Age])`)。

ただし、例外もあります。

- 日付には通常、ディメンションであっても、次のような粒度の指標があります: `WEEK([Order Date])`。
- ディメンションは、CNT や ATTR などの特定の集計によって集計されることがあり、これが行われると、ディメンションは実質的にメジャーに変換されます。
- 表計算はメジャーです。デルタ アイコンが表示されますが、集計がある場合とない場合があります。 ![](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/field_tablecalc.png "三角形のアイコンが付いた緑のフィールド指標")
- ビュー全体が細分類されている場合、フィールドは定義上すべてディメンションです。詳細については、[データの非集計方法](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_aggregation.htm#DisAggData)を参照してください。
- 多次元データ ソースを使用している場合、フィールドはデータ ソースで集計され、ピルにはその集計は表示されません。
    - キューブ (多次元) データ ソースでは、データの役割の変更オプションには制限があります。Tableau Desktop では、キューブは Windows でのみサポートされています。一部のメジャーは連続から非連続に変更できますが、一般的に、キューブ データ ソースのフィールドに対するデータの役割を変更することはできません。関連する詳細については、[キューブ データ ソース](https://help.tableau.com/current/pro/desktop/ja-jp/cubes.htm)を参照してください。

> [!TIP]
> 
>  フィールドの既定の集計、およびその他のプロパティや設定を指定できます。\[データ\] ペインでフィールドをカスタマイズする方法の詳細については、[データ ペイン内のフィールドの整理とカスタマイズ](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_dwfeatures.htm)、[フィールドの既定の設定の編集](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_fieldproperties.htm)、[\[データ\] ペイン内のデータ フィールドの操作](datafields_understanddatawindow.htm)を参照してください。

## ビューで使用される連続および不連続フィールドの例

連続と不連続の間のフィールドの変換の詳細については、[不連続フィールドと連続フィールドの変換](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles_convertdisctocont.htm)を参照してください。

左の例では、\[数量\] フィールドが**連続的**であるため、ビューの下部に横軸が作成されます。緑色のフィールドと軸から、連続フィールドであることがわかります。

右の例では、**\[数量\]** フィールドが離散的です。軸ではなく横方向のヘッダーが作成されます。青色のフィールドと横方向のヘッダーから、不連続であることがわかります。

<table class="table--plain">
                    <colgroup><col style="width: 417px;">
                    <col style="width: 12px;">
                    <col style="width: 420px;">
                    </colgroup><tbody>
                        <tr>
                            <td style="text-align: center;"><b>連続</b> 数量フィールド</td>
                            <td style="text-align: center;">&nbsp;</td>
                            <td style="text-align: center;"><b>不連続</b> 数量フィールド</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/cont_disct_1.png" alt="売上と数量の折れ線グラフ。">
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/cont_disct_2.png" alt="販売数量別の棒グラフ。">
                            </td>
                        </tr>
                    </tbody>
                </table>

どちらの例でも、**"Sales (売上高)"** フィールドは **\[連続\]** に設定されています。連続的であり、行シェルフにあるため、縦軸が作成されます。もし、列シェルフにあれば、横軸が作成されます。SUM 集計は、それがメジャーであることを示しています。

**\[数量\]** フィールド名に集計関数がないことは、ディメンションであることを示しています。

## ビューのディメンション フィールド

多くの場合、\[ディメンション\] エリアのフィールドはビューに追加すると離散的になり、背景が青色になります。日付ディメンションと数値ディメンションは不連続または連続のいずれかにでき、すべてのメジャーは不連続または連続にすることができます。

\[不連続\] ディメンション フィールドを \[行\] や \[列\] にドラッグすると、列や行ヘッダーが作成されます。

![家具、事務用品、情報技術の列ヘッダーを含むカテゴリ ディメンション](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/dim_meas1.png)

ディメンションを \[行\] または \[列\] にドラッグしたら、フィールドをメジャーに変更できます。フィールドをクリックして \[メジャー\] を選択し、集計を選択します。これで、ビューには列ヘッダーや行ヘッダーの代わりに連続軸が含まれ、フィールドは緑色になります。

![3 つのカテゴリのカウントを連続軸で表示する横棒グラフ](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/dim_meas2.png)

日付ディメンションは、不連続または連続になる場合があります。文字列またはブール値を含むディメンションは、連続にはなりません。

Tableau はディメンションを集計しません。Tableau が実行できるさまざまな種類の集計の詳細については、[Tableau の事前定義済み集計のリスト](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_aggregation.htm#AggFuncs)を参照してください。

Tableau クエリでは、ビューにあるディメンションは SQL で「グループ化」条件で表されます。

## ディメンションのビューの詳細レベルへの影響

ビューの詳細レベルは、ビューのディメンションとメジャーデータから、データの粒度を参照します。

ディメンションを \[行\] または \[列\] に追加すると、ビュー内のマークの数が増加します。

ディメンションを追加するとビュー内のマークの数が増える理由を理解するには、次の手順を実行します。

1. \[列\] に "Segment (区分)" をドラッグします。
    
    Tableau ウィンドウの一番下にあるステータス バーは、ビュー内に 3 つのマークがあることを表示されるようになりました。
    
    ![3 つのマークと 1 行 3 列の表を表示するデータ ソース タブ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/add_dims1.png)
    
    この時点ではビューの構造を作成しているだけなので、これらのマークにはプレースホルダー テキスト、`Abc` が含まれます。
2. \[列\] に "Region (地域)" をドラッグします。
    
    これで、マークが 12 つになりました。"Segment (区分)" の 3 つの値に、"Region (地域)" の 4 つの値を乗算すると 12 になります。
3. \[行\] に "Ship Date (発送日)" をドラッグします。
    
    合計は 57 マークになります (3 セグメント × 4 地域 × 5 年は 60 ですが、取り得る 3 つの組み合わせにはデータがありません)。
    
    引き続き \[行\] および \[列\] にディメンションを追加し、マークの合計数がさらに増加するのを確認します。マーク カードのプロパティ (色やサイズなど) でディメンションをエンコードすると、ヘッダーが増えることなくマークの数が増えます。このようにディメンションを使用してマークの内訳を決めることは、「_詳細レベル」_の設定と呼ばれます。
    
    Tableau 内の次の場所のいずれかにディメンションを追加すると、詳細レベルに影響を与えます。
    
    ![LOD 式に関連するシェルフと viz セクションを強調表示する空の Tableau ダッシュボード。強調表示されている領域は、ページ、列、行、シート領域、およびマーク カード内の色、サイズ、ラベル、詳細、パスのマークです。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/calculations_lod_shelves.png)
4. これで、ビューに 57 の個別の `Abc` インスタンス (すべてが構造で内容が含まれないビュー) の 57 のインスタンスが含まれるようになりました。売上をテキストにドラッグして値を確認します。これで、ビューが完全になりました。
    
    ![セグメント別および地域別の対前年売上合計を示すテキスト表を含む Tableau ワークシート。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/add_dims2.png)

### 注

- メジャーをビューに追加すると、ビューのマークの数が増える場合があります。たとえば、売上を行に追加した場合、マークの数は 57 です。いっぽう、利益を行に追加した場合、マークの数は 114 に増えます。ただし、これはビューの詳細レベルを変えることとは違います。
- ビュー内のマークの数は、各ディメンションの要素の数を乗算したものと必ずしも同じではありません。マークの数が少なくなる理由は複数あります。取り得るすべての組み合わせに対してマークを強制的に表示するには、\[欠損値を表示\] を使用します。欠落値の表示方法の詳細については、[欠落した値や空の行と列の表示または非表示](https://help.tableau.com/current/pro/desktop/ja-jp/missing_values.htm)を参照してください。
    
    ![軸のコンテキスト メニューには、保持のみ、除外、非表示、ドリルダウン、書式設定、ラベルの回転、ヘッダーの表示、欠損値の表示などのオプションがあります。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/add_dims3.png)

## ビューのメジャー フィールド

メジャーをビューにドラッグすると、既定で集計されます。集計の種類は、ビューの種類によって変わります。集計を必ずチェックして、必要があれば変更してください。詳細は、[フィールドの既定の設定の編集](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_fieldproperties.htm)の「既定の集計の変更」を参照してください。集計の詳細については、[Tableau でのデータ集計](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_aggregation.htm)を参照してください。

\[データ\] ペインから連続フィールドを \[行\] や \[列\] にドラッグすると、そのフィールドの連続軸が作成されます。

![家具、事務用品、情報技術のカテゴリ別に売上を表示する横棒グラフ](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/dim_meas3.png)

フィールドをクリックして不連続に変更すると、値が列のヘッダーになります。

![カテゴリ別の個別販売データ表](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/dim_meas4.png)

Tableau はフィールドの値を集計し続けます。フィールドが不連続であっても、メジャーであることに変わりはないため、メジャーが既定で集計されます。

Tableau がフィールドをディメンションまたはメジャーとして誤って分類した場合は、そのフィールドを変換して役割を変更することができます。メジャーを集計すべきではない場合 (数値の ID など)、そのフィールドをディメンションに変換します。

関連する詳細については、[メジャーのディメンションへの変換](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles_convertdimtomeas.htm)を参照してください。

連続と不連続の間のフィールドの変換の詳細については、[不連続フィールドと連続フィールドの変換](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles_convertdisctocont.htm)を参照してください。

## 連続および不連続フィールドによるビューの変化

_連続_と_不連続_は数学用語です。連続とは「中断されることなく、つながった全体を形成する」、不連続は「それぞれが別々かつ個別であること」を意味します。

フィールドは連続か不連続のいずれかに設定できます。緑色のフィールドを \[列\] または \[行\] にドラッグすると、値が連続したデータになり、軸が作成されます。青色のフィールドを \[列\] または \[行\] にドラッグすると、値が不連続のデータになり、列ヘッダーや行ヘッダーが作成されます。

### 連続フィールドは軸を生成する

フィールドに加算、平均、その他の集計が可能な数値がある場合、ユーザーがデータ ソースに最初に接続したときにそのフィールドが \[データ\] ペインに \[メジャー\] フィールドとして追加されます。Tableau は、値が連続していると推測します。

このため、\[行\] または \[列\] に連続フィールドをドラッグすると、軸が表示されます。軸は、最小と最大の間の値を示す計測線です。ルーラーやアナログ温度計は、この意味での軸を持つ物理的物体の例です。

連続軸には値ラベル (次の画像では 0、0.5 ...3.0) がありますが、データのマークをこれらの目盛りマークと揃える必要はありません。たとえば、次の画像では、青い棒は横軸で 7.0 ちょうどではなく、6.940 の値まで伸びています。

![IMDb の平均評価を示す棒グラフ](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/dim_meas5.png)

連続フィールドの潜在的な値の数を予測することはできません。たとえば、"Ratings (評価)" という名前のフィールドがあり、初期値が 1、3、3.5、3.6 および 4 の場合、それらは 5 つの個別の値です。ただし、\[評価\] を \[行\] に移動すると、集計値は、フィールドをビューに追加するまで存在しなかった 6 番目の値 (3.02) になります。さらに、初期値のうち 2 つを削除するフィルターを適用すると、平均は別の値に変わります。そして集計を変更すると、...お分かりだと思います。潜在的な値の数は、無限ではないにしても膨大です。

フィールドに数値が含まれていても、その値が必ずしも連続的であるとは限りません。よく使われる例として郵便番号があります。郵便番号はすべて数字のみで構成されますが、実際には加算したり、平均したりすることのない文字列の値です。Tableau でこのようなフィールドをメジャーとして \[データ\] ペインに割り当てる場合は、フィールドを \[ディメンション\] エリアにドラッグして \[ディメンション\] に変更します。

### 不連続フィールドはヘッダーを作成する

フィールドに数値以外の値が含まれている場合、そのフィールドは \[データ\] ペインでディメンションとして識別されます。Tableau は、値を不連続として処理します。

\[列\] または \[行\] に不連続フィールドをドラッグすると、ヘッダーが作成されます。不連続フィールドの個別の値は行ヘッダーまたは列ヘッダーになります。

### フィルター上の不連続フィールドと連続フィールド

- 不連続ディメンションのフィールドを \[フィルター\] シェルフにドロップすると、Tableau はビューに含める必要がある不連続フィールドの「要素」を選択するよう求めるプロンプトを表示します。
    
    ![フィルター設定ダイアログの \[全般\] タブ。](Img/cont_disct4.png)
- \[フィルター\] に日付フィールドをドロップすると、結果は不連続フィルターまたは連続フィルターになります。詳細については、[日付のフィルター](https://help.tableau.com/current/pro/desktop/ja-jp/filtering.htm#FilterDates)を参照してください。
- 連続メジャーをフィルターにドロップすると、Tableau は最初にフィルターの集計を選択するように求めます。
- \[フィルター\] に連続ディメンション (日付以外) をドロップすると、値の連続的な範囲のフィルター方法を指定するよう求めるプロンプトが表示されます。

さまざまなタイプのフィールドのフィルターリングの詳細については、[ディメンション、メジャー、および日付フィールドを \[フィルター\] シェルフまでドラッグする](filtering.htm#Drag)を参照してください。

### 色の不連続フィールドと連続フィールド

\[マーク\] カード内の \[色\] に不連続フィールドをドロップすると、そのフィールドの各値に色が割り当てられたカテゴリ―別パレットが使用されます。

\[色\] で連続フィールドをドロップすると、定量的凡例と連続した色の範囲が使用されます。

カラー パレットの詳細については、[カラー パレットと色効果](https://help.tableau.com/current/pro/desktop/ja-jp/viewparts_marks_markproperties_color.htm)を参照してください。