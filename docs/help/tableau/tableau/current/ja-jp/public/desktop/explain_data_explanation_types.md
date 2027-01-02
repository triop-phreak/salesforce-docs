---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b630743ed87c981d5b60649cb096ec7d3e88b4ad0462279c1baec18872e6db32
title: 「データの説明を見る」の説明タイプ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/explain_data_explanation_types.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/explain_data_explanation_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 299d31227e2e676e49ea2ce03c9ce1cf1ff2241ee29d670db0c4d4a5800a9cc8
description: Understand the explanation types Explain Data generates for analyzed marks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 「データの説明を見る」の説明タイプ

Tableau は、viz やダッシュボードで新しいマークを選択して「データの説明を見る」を実行するたびに、そのマークとワークブックの参照元データを使用して新たな統計分析を行います。考えられる説明は、\[データ ガイド\] ペインの展開可能なセクションに表示されます。「データの説明を見る」が説明を分析して評価するしくみについては、「[「データの説明を見る」のしくみ](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_explained.htm)」を参照してください。

## 基になる値を探索する

このセクションには、説明可能な各メジャー (_ターゲット メジャー_と呼ばれます) の説明が一覧表示されます。一覧表示される各説明は、分析されたマーク上で調べたターゲットメジャーの値との関係を説明しています。実世界でそのデータが実用的にどのような意味を持つかに基づいて、「データの説明を見る」で検出された関係に意味があり、確認する価値があるかどうかを判断します。

![分析されたマークに関する「データの説明を見る」の詳細説明。予想よりも大きい走行距離の合計値 8,800 を説明するテキストが強調表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/explaindata_targetmeasure.png)

この例では、走行距離がターゲット メジャーです

### 基になる特性

この説明では、ビュー内のマークの参照元レコードが、説明されているメジャーの集計値にどのように影響している可能性があるかを解説しています。マークの属性には、そのマークの[極値](#MA-Extreme)、[Null 値](#MA-Null)、[レコード数](#MA-NR)、[平均値](#MA-AVG)などがあります。

**注**: 説明で使用する一般的な用語の定義については、「[説明での用語と概念](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_basics.htm#TermsToKnow "説明で使用する Tableau の用語と概念の定義へのリンク。")」を参照してください。

#### 極値

この説明タイプでは、1 つまたは複数のレコードの値が、ほとんどのレコードと比べて大幅に高いか低いかを説明します。説明しているモデルがある場合は、分析されたマークのターゲットメジャーに極値が影響を与えていることを示します。

マークに極値が含まれていても、ただちに、それらの値は外れ値である、または、ビューからそれらのレコードを除外する必要がある、という意味ではありません。選択すべき内容は分析に応じて異なります。説明は、単にマークの極値について指摘しているだけです。たとえば、バナナの価格が 10 セントではなく 10 ドルであるレコードであれば、誤って入力された値だとわかるかもしれません。または、特定の営業担当者がある四半期に優れた成績を収めていたことが明らかになるかもしれません。

**注**: パブリッシュされたワークブックの表示モードで説明を表示するには、作成者がその説明の表示を有効にする必要があります。詳細については、[「データの説明を見る」へのアクセスの制御](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_control_access.htm)を参照してください。

<table style="border-left-style: none;border-left-width: 6px;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>この説明では以下を示します。</b>
                                </p>
                                <ul>
                                    <li>分析されたマークの参照元レコードの数。</li>
                                    <li>ターゲット メジャーの値に影響する 1 つまたは複数の極値。</li>
                                    <li>マーク内の値の分布。</li>
                                    <li>各値の分布に対応するレコードの詳細。</li>
                                </ul>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li>グラフの円にカーソルを合わせると、対応する値を表示できます。</li>
                                    <li>詳細リストの下にある左矢印または右矢印を選択すると、レコードの詳細をスクロールできます。</li>
                                    <li>利用可能な場合は、<b>[フル データを表示]</b> を選択してから、<b>[フル データ]</b> タブを選択すると、テーブル内にあるすべてのレコードを表示できます。</li>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                </ul>
                                <p style="font-weight: bold;">さらなる分析のための手順を以下に示します。</p>
                                <ul>
                                    <li style="font-weight: normal;">レコード数が少ない場合は、それらの値を極値と比較して調べてください。</li>
                                    <li style="font-weight: normal;">極値が他のレコード値よりも大幅に高いまたは低い場合は、極値を除外すると、分析されたマークの値がどのように変化するか確認してください。</li>
                                    <li style="font-weight: normal;">極値がある場合とない場合のデータを検討するときは、そのデータについての実用面での知識を活用する必要があります。<br><br></li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <p style="text-align: left;">
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_ev_dist.gif" alt="この例では、463 時間というレンタル時間の 1 つの極値が、予測よりも大きい 613 時間という総レンタル時間に影響しています。">
                                </p>
                                <p>この例では、463 時間というレンタル時間の 1 つの極値が、予測よりも高い 613 時間という総レンタル時間に影響しています。</p>
                                <p>この高い値の理由としては、誰かが自転車を返却したときにドッキングするのを忘れた可能性が考えられます。このような場合は、作成者は将来の分析のためにこの値を除外することをお勧めします。</p>
                                <p>&nbsp;</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h5>違いを視覚化する</h5>
                                <p><b>このセクションでは次のことを示しています。</b>
                                </p>
                                <ul>
                                    <li>極値を除いた場合の分析されたマーク値の変化。</li>
                                </ul>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                    <li>極値がある場合とない場合の違いを調べます。</li>
                                    <li>作成者は、ビューを新しいシートとして開き、フィルターを適用して極値を除外できます。</li>
                                </ul>
                                <p style="font-weight: bold;">さらなる分析のための手順を以下に示します。</p>
                                <ul>
                                    <li>極値が他のレコード値よりも大幅に高いまたは低い場合は、極値を除外すると、分析されたマークの値がどのように変化するか確認してください。</li>
                                    <li>極値がある場合とない場合のデータを検討するときは、そのデータについての実用面での知識を活用する必要があります。</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td style="text-align: left;">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_ev_vizthediff.png" alt="マップのスナップショットと、極端な値を除外すると値が 619.3 から 155.5 に変わることを示す説明テキストを表示している [差異の視覚化] ヘッダー。">
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_ev_vizthediff.gif" alt="この例では、483 という極値を除外すると、分析されたマークは、ビュー内の他のマークと比較してとくに高くないことがわかります。">
                                </p>
                                <p>この例では、483 という極値を除外すると、分析されたマークは、ビュー内の他のマークと比較してとくに高くないことがわかります。他のマークが目立つようになりました。自転車のレンタル時間が他のいくつかの場所で長く、作成者はその理由を確認しようとして、他のマークを調べたいと考えるでしょう。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### Null 値

Null 値の説明タイプは、想定よりも多くの欠落データがマーク内にあることを示しています。これは、Null であるターゲットのメジャー バリューの割合と、Null 値がそのメジャーの集計値にどのように寄与しているかを示しすものです。

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>この説明では以下を示します。</b>
                                </p>
                                <ul>
                                    <li>分析されたマーク (青色の円) のターゲット メジャーの Null 値の割合</li>
                                </ul>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li>散布図の各円にカーソルを合わせると、詳細を表示できます。</li>
                                    <li>スクロールすると、グラフをさらに表示できます。</li>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                </ul>
                                <p style="font-weight: bold;">さらなる分析のための手順を以下に示します。</p>
                                <ul>
                                    <li>必要に応じて、マークの Null 値を除外し、分析を進めます。</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explain_data_nullvalues.png" alt="平均値に Null 値の割合が影響している可能性があることを説明する「データの説明を見る」テキストを含む散布図。">
                                </p>
                                <p>この例では、ターゲット メジャーの Null 値の割合が青色の円で示されています。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### レコード数

この説明タイプでは、参照元レコードの数が合計に影響を与えている場合を説明します。この分析では、マークに集計されているレコードの数と、マークの実際の値との関係を確認します。

当たり前に思えるかもしれませんが、この説明タイプを利用すると、分析されたマークの値が、レコードの値に影響を受けているのか、レコードの数に影響を受けているのかを確認できます。

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>この説明では以下を示します。</b>
                                </p>
                                <ul>
                                    <li>分析されたマーク (濃い青色のバー) のターゲット メジャーのレコード数。</li>
                                    <li>ソースのビジュアライゼーションの他のマーク (薄い水色のバー) のターゲットメジャーのレコード数。</li>
                                </ul>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li>各バーにカーソルを合わせると、詳細を表示できます。</li>
                                    <li>スクロールすると、グラフをさらに表示できます。</li>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                </ul>
                                <p style="font-weight: bold;">さらなる分析のための手順を以下に示します。</p>
                                <ul>
                                    <li>個々のレコードの値が低いか高いか、または分析されたマークのレコード数が少ないか多いかを比較します。</li>
                                    <li>レコードの数が多すぎるとわかった場合は、作成者はデータを正規化する必要があるかもしれません。</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_nr.png" alt="カウントと走行距離の合計の関係を示す散布図。8 月のレコード数が多いため、走行距離の合計が大きくなる可能性があることを説明する「データの説明を見る」」テキストが付いています。">
                                </p>
                                <p>この例では、元のビジュアライゼーションのディメンションである乗車月ごとに、走行距離のレコード数が一覧表示されています。8 月は総走行距離の値が最も高くなっています。</p>
                                <p>8 月に走行距離の値が最も高くなっているのは、8 月には多くの人が乗車したからか、それとも一部の人が長く走行したからかを確認することができます。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### マークの平均値

この説明タイプでは、メジャーの平均が合計に影響を与えている場合を説明します。平均値が低いか高いか、またはレコード数が少ないか多いかを比較できます。

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>この説明では以下を示します。</b>
                                </p>
                                <ul>
                                    <li>ソースのビジュアライゼーションで使用しているディメンションの各値のターゲットメジャーの平均。</li>
                                </ul>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li>各バーにカーソルを合わせると、詳細を表示できます。</li>
                                    <li>スクロールすると、グラフをさらに表示できます。</li>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                </ul>
                                <p><b>さらなる分析のための手順を以下に示します。</b>
                                </p>
                                <ul>
                                    <li>平均値が低いか高いか、またはレコード数が少ないか多いかを比較できます。たとえば、利益が大きかったのは、たくさんの商品を販売したからか、または高価な商品を販売したからか。</li>
                                    <li>分析されたマークの平均値が大幅に高いまたは低い理由を確認します。</li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_ar_ctr.png" alt="選択された平均走行距離ディメンションには、説明されたマークの予想される走行距離の合計は、平均走行距離によって増加するという説明が表示されています。">
                                <p>この例では、8 月の平均走行距離は、ほかの月と比べて大幅に高くも低くもありません。これは、8 月は乗車時間が長い人がいたからではなく、乗車回数が多かったため、8 月の総走行距離が長かったことを示しています。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 関連する単一の値

この説明を使用すると、分析されたマークを構成するレコード値の構成を確認できます。

この説明タイプでは、視覚化されていないディメンションの単一の値が、分析されたマークの集計値に影響している可能性がある場合を説明します。視覚化されていないディメンションとは、データ ソース内に存在するが、現在ビューでは使用されていないディメンションを指します。

この説明では、ディメンションの参照元レコードがすべて同じ値である場合や、分析されたマークに対して多くのレコードまたは少数のレコードが同じ値であるためにディメンション値が目立つ場合について示しています。

**注**: 説明で使用する一般的な用語の定義については、「[説明での用語と概念](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_basics.htm#TermsToKnow "説明で使用する Tableau の用語と概念の定義へのリンク。")」を参照してください。

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    <col style="width: 10px;">
                    <col style="width: 100px;">
                    </colgroup><tbody>
                        <tr>
                            <td><b>この説明では以下を示します。</b>
                                <ul>
                                    <li>ソースのビジュアライゼーションのすべてのマーク (灰色のバー) に対する分析されたマーク (青いバー) について、ディメンションの単一値のレコード数のパーセント。</li>
                                    <li>ソースのビジュアライゼーションのすべてのマーク (灰色のバー) に対する分析されたマーク (青いバー) について、ディメンションの他のすべての値のレコード数のパーセント。</li>
                                    <li>分析されたマーク (青いバー) とすべてのマーク (灰色のバー) について、ディメンションの単一値のターゲット メジャーの平均。</li>
                                    <li>ソースのビジュアライゼーションのすべてのマーク (灰色のバー) に対する分析されたマーク (青いバー) について、ディメンションの他のすべての値のターゲット メジャーの平均。</li>
                                </ul>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li>各バーにカーソルを合わせると、詳細を表示できます。</li>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                </ul>
                                <p><b>さらなる分析のための手順を以下に示します。</b>
                                </p>
                                <ul>
                                    <li>この説明を使用すると、分析されたマークを構成するレコード値の構成を確認できます。</li>
                                    <li>この説明で明らかになった視覚化されていないディメンションを分析するために、作成者は新しいビジュアライゼーションを作成したいと思うかもしれません。</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_rsv_ctr.png" alt="「データの説明を見る」では、選択したマークの詳細を、値に影響を与えるレコードを示す棒グラフで説明しています。">
                                <p>この例では、統計分析により、多くの乗車がバック湾の駅周辺から行われていることが明らかになりました。「駅周辺」は視覚化されていないディメンションであり、ビジュアライゼーションの参照元データの走行距離と何らかの関係があることがわかります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 上位の要因

この説明を使って、分析されたマークの中で最も大きな割合を占める値を確認してください。

COUNT 集計の場合、上位の要因には最も多くのレコードを持つディメンジョン値が表示されます。SUM の場合、この説明には、部分和が最も大きいディメンションの値が表示されます。

### 関連するディメンション

この説明を使用すると、分析されたマークを構成するレコード値の構成を確認できます。

この説明タイプでは、視覚化されていないディメンションの分布が、分析されたマークの集計値に影響している可能性があることを説明します。この説明タイプは、ターゲットメジャーの合計、カウント、平均に使用します。視覚化されていないディメンションとは、データ ソース内に存在するが、現在ビューでは使用されていないディメンションを指します。

**注**: 説明で使用する一般的な用語の定義については、「[説明での用語と概念](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_basics.htm#TermsToKnow "説明で使用する Tableau の用語と概念の定義へのリンク。")」を参照してください。

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    
                    <col style="width: 10px;">
                    
                    <col style="width: 100px;">
                    
                    </colgroup><tbody>
                        <tr>
                            <td><b>この説明では以下を示します。</b>
                                <ul>
                                    <li>ソースのビジュアライゼーションのすべてのマーク (灰色のバー) のディメンションのすべての値に対する、分析されたマーク (青いバー) のディメンションのすべての値のレコード数のパーセント。</li>
                                    <li>すべてのマーク (灰色のバー) のディメンションのすべての値に対する、分析されたマーク (青いバー) のディメンションのすべての値のターゲット メジャーの平均。</li>
                                </ul>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li>各バーにカーソルを合わせると、詳細を表示できます。</li>
                                    <li>スクロールすると、グラフをさらに表示できます。</li>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                </ul>
                                <p><b>さらなる分析のための手順を以下に示します。</b>
                                </p>
                                <ul>
                                    <li>この説明を使用すると、分析されたマークを構成するレコード値の構成を確認できます。</li>
                                    <li>この説明で明らかになった視覚化されていないディメンションを分析するために、作成者は新しいビジュアライゼーションを作成したいと思うかもしれません。</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_rd_ctr.png" alt="「データの説明を見る」では、選択したマークとその分布の詳細を説明しています。">
                                <p>この例では、統計分析により、全体的な乗車のマークと比較して、サウス駅と MIT からの乗車が多く、チャールズ サークル駅とケンダル駅からの乗車が少ないことが明らかになりました。</p>
                                <p>「駅名」は視覚化されていないディメンションであり、ビジュアライゼーションの参照元データの走行距離と何らかの関係があることがわかります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 関連するメジャー

この説明タイプでは、視覚化されていないメジャーの平均が、分析されたマークの集計値に影響している可能性があることを説明します。視覚化されていないディメンションとは、データ ソース内に存在するが、ビューでは現在使用していないディメンションを指します。

この説明により、視覚化されていないメジャーとターゲット メジャーの間の線形関係または二次関係が明らかになります。

**注**: 説明で使用する一般的な用語の定義については、「[説明での用語と概念](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_basics.htm#TermsToKnow "説明で使用する Tableau の用語と概念の定義へのリンク。")」を参照してください。

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    
                    <col style="width: 10px;">
                    
                    <col style="width: 100px;">
                    
                    </colgroup><tbody>
                        <tr>
                            <td><b>この説明では以下を示します。</b>
                                <ul>
                                    <li>ビュー内の分析されたマーク (青い円) とすべてのマーク (灰色の円) について、ターゲット メジャーの合計と視覚化されていないメジャーの平均との関係。</li>
                                    <li>視覚化されていないメジャーの平均値が高いまたは低いために、ターゲットメジャーの合計が高いまたは低い場合。</li>
                                </ul>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li>各円にカーソルを合わせると、詳細を表示できます。</li>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                </ul>
                                <p><b>さらなる分析のための手順を以下に示します。</b>
                                </p>
                                <ul>
                                    <li>この説明で明らかになった視覚化されていないメジャーを分析するために、作成者は新しいビジュアライゼーションを作成したいと思うかもしれません。</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_rm_ctr.png" alt="「データの説明を見る」では、選択したメジャーの詳細を説明しています。">
                                <p>この例では、走行距離が長い理由の 1 つとして、平均合計レンタル時間が長いことが考えられます。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## その他の探索項目

このセクションには、分析されたマークが一意的または異常であると考えられる理由が示されています。これらの説明については、以下の点に注意してください。

- このマークがなぜその値であるかは説明していません。
- ソースの視覚化におけるメジャーの値とは関係がありません。
- ターゲット メジャーを考慮していません。

### その他の興味深いディメンション

この説明を使用すると、分析されたマークを構成するレコード値の構成を確認できます。

分析されたマーク内の視覚化されていないディメンションの分布は、ビュー内の他のすべてのマークの値の分布と比較して異常です。視覚化されていないディメンションとは、データ ソース内に存在するが、現在ビューでは使用されていないディメンションを指します。

**注**: 説明で使用する一般的な用語の定義については、「[説明での用語と概念](https://help.tableau.com/current/public/desktop/ja-jp/explain_data_basics.htm#TermsToKnow "説明で使用する Tableau の用語と概念の定義へのリンク。")」を参照してください。

<table style="margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 100px;">
                    
                    <col style="width: 10px;">
                    
                    <col style="width: 100px;">
                    
                    </colgroup><tbody>
                        <tr>
                            <td><b>この説明では以下を示します。</b>
                                <ul>
                                    <li>ソースのビジュアライゼーションのすべてのマーク (灰色のバー) のディメンションのすべての値に対する、分析されたマーク (青いバー) のディメンションのすべての値のレコード数のパーセント。</li>
                                </ul>
                                <p><b>探索オプションを以下に示します。</b>
                                </p>
                                <ul>
                                    <li>各バーにカーソルを合わせると、詳細を表示できます。</li>
                                    <li>スクロールすると、グラフをさらに表示できます。</li>
                                    <li><span class="uicontrol">[開く]</span> <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_openviewicon.png" alt="[ビューを開く] アイコン。"> アイコンを選択すると、Viz の拡大版を表示できます。</li>
                                </ul>
                                <p><b>さらなる分析のための手順を以下に示します。</b>
                                </p>
                                <ul>
                                    <li>この説明を使用すると、分析されたマークを構成するレコード値の構成を確認できます。</li>
                                    <li>この説明で明らかになった視覚化されていないディメンションを分析するために、作成者は新しいビジュアライゼーションを作成したいと思うかもしれません。</li>
                                </ul>
                            </td>
                            <td>&nbsp;</td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/explaindata_exp_rd_tvd.png" alt="「データの説明を見る」では、関心のある他のディメンションの詳細を説明しています。">
                                <p>この例では、高い割合のレコードが曇りの天気に関連付けられています。データはボストンでのレンタサイクルに関するものであり、分析されたマークは 8 月の走行距離であるため、通常、天気は暖かくて湿度が高いと推測できます。暑さを避けるために、曇りの日には自転車がより頻繁に借りられたかもしれません。8 月は曇りの日が多かった可能性もあります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>