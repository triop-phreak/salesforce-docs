---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49f44faac11d68bc992a64d059c8f057437208382947bd9e21b3127bf2e537ef
title: 自分のデータに合った適切なグラフ タイプを選択する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/what_chart_example.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/what_chart_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1bc15093e451cf9d1c06f5b5b0ee42a4ae69613a69245cb9b1bc74cfa3afa58
description: Choose the right chart type for your data and analysis.
---
[メイン コンテンツに進む](#main-content)

# 自分のデータに合った適切なグラフ タイプを選択する

どのようなチャートまたはグラフがお使いのデータに最適ですか。Tableau では、機能に大事なのは見た目です。作成するビジュアライゼーション (または Viz) は以下のものにより左右されます。

- 尋ねようとしている質問
- データのプロパティ
- 他者へのインサイトの提示方法と伝達方法

たとえば、年ごとの売上の増加を表すグラフは、割引したアイテムとそれらの収益性の関連を示すビジュアライゼーションとは異なるものである必要があります。何を示す必要があるかがわかると、それをどのように表示するかを決めるのに役立ちます。

このトピックでは、ビジュアライゼーションを使用して表示できる 9 種類の情報を示しています。これは包括的なリストではなく、これらのカテゴリには例外があるでしょう。経験を積むにつれて、どのグラフ タイプを作成する必要があるか、より迅速に評価することができます。Tableau には柔軟性があるので既成概念にとらわれずに考えることをお勧めします。ただし、既成概念にとらわれずに考える前に、いくつかの一般的なグラフ タイプを使用して始めるのが役立ちます。

<table style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="経時的変化">経時的変化</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/whatchart_change_over_time_header.png" alt="折れ線グラフは、時間の経過に伴う変化を示します。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_line.htm" class="xref">折れ線グラフの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/dates.htm" class="xref">日付と時刻</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/dates_continuous.htm" class="xref">連続日付</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>メジャーの経時的な変化を表示することは、ビジュアライゼーションの重要なカテゴリの 1 つです。折れ線グラフ、スロープ グラフ、ハイライト表など、経時的変化を調べる多くのオプションがあります。</p>
                                <p>経時的な変化を示すため、変化が想定される値、また Tableau の日付フィールドをどのように操作するかを把握しておく必要があります。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>昨年はこのメジャーはどのように変化したか。</li>
                                    <li>このメジャーはいつ変化したか。</li>
                                    <li>このメジャーはどれほど速く変化したか。</li>
                                </ul>
                                <div>
                                    <h4>他のインスピレーション</h4>
                                    <ul>
                                        <li><a href="https://www.tableau.com/ja-jp/solutions/workbook/day-of-week-analysis" target="_blank">時系列分析を使用した経時的変化を理解する</a>
                                        </li>
                                        <li><a href="https://youtu.be/iDll2j1Izts" target="_blank">New Ways to Visualize Time</a>
                                        </li>
                                        <li><a href="https://www.tableau.com/ja-jp/learn/whitepapers/visualizing-time-beyond-line-chart" target="_blank">時間の視覚化: 折れ線グラフの向こう側 (英語)</a>
                                        </li>
                                        <li><a href="https://public.tableau.com/views/VisualVocabulary/ChangeoverTime" target="_blank">経時的変化の例</a>
                                        </li>
                                    </ul>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="相関性">相関性</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/whatchart_correllation_header.png" alt="散布図は、変数がどのように相関しているかを示します。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_scatter.htm" class="xref">散布図の作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_heatmap.htm" target="_blank" class="xref">Tableau での傾向や密度を表示するヒートマップの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/trendlines_add.htm" class="xref">ビジュアライゼーションへの傾向線の追加</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>2 つの変数があり、その関連性を探している場合があります。たとえば、学級あたりの生徒数と学校の卒業率の関連性や、肺の容積と持久力の関連性を見つけようとしているかもしれません。(ただし、相関関係が必ずしも因果関係と等しくなるとは限らないことに留意してください)。</p>
                                <p>相関性は散布図またはハイライト表を使用して示すことができ、Tableau の<a href="https://help.tableau.com/current/public/desktop/ja-jp/environ_workspace_analytics_pane.htm" target="_blank">分析オブジェクト</a>を使用して相関強度を示すことができます。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>これら 2 つのメジャーに関連性はあるか。どれほど強いか。</li>
                                    <li>一部のメジャーでは他のメジャーより関連性が強いか。</li>
                                    <li>これらのメジャーの関連性はどれほど強いか。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="規模">規模</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/whatchart_magnitude_header.png" style="width: auto;height: auto;" alt="棒グラフは、個別の項目の相対的な値を示します。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_bar.htm" class="xref">棒グラフの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_bubbles.htm" class="xref">パック バブル チャートの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_line.htm" class="xref">折れ線グラフの作成</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>規模は 2 つ以上の不連続アイテムの相対的なサイズや値を示します。異なる地域の売上を比較している場合、規模を見ていることになります。</p>
                                <p>規模グラフには棒グラフ、パック バブル チャート、折れ線グラフが含まれます。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>これらのディメンション メンバーのうちどのメジャーの値が最も高いか。</li>
                                    <li>例外のディメンションはあるか。</li>
                                    <li>これらのディメンションで、最低と最高のメジャーとでどれほど大きな差があるか。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="偏差">偏差</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/whatchart_divergence_header.png" alt="棒グラフは、値がベースラインからどの程度離れているかを示します。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_bar.htm" class="xref">棒グラフの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/qs_bullet_graphs.htm" class="xref">ブレット グラフの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/calculating_z_scores.htm" class="xref">Z スコアの計算</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>偏差グラフは値が、平均値や中央値などの基線からどれほど変化したかを示します。普段よりも収益のマージンが高いまたは低いアイテムを把握したい場合、偏差グラフを使用します。</p>
                                <p>ブレット グラフ、棒グラフ、複合グラフを使用して偏差を表示します。Z スコアを使用して偏差の統計的有意差を確認することもできます。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>このメジャーは標準からどれほど離れているか。</li>
                                    <li>このメジャーの偏差はどれほど重要か。</li>
                                    <li>偏差にパターンはあるか。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="分布">分布</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/whatchart_distribution_header.png" alt="棒グラフは、データ ポイントの分布を示します。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_histogram.htm" class="xref">ヒストグラムの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_boxplot.htm" class="xref">ボックス プロットの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/pareto.htm" class="xref">パレート図の作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/population_pyramid.htm" class="xref">人口ピラミッドの作成</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>集団に含まれるイベントの頻度を見つけようとしているとき、分布を見ていることになります。調査への回答者数を年齢別に、または着信頻度を日別に示そうとしている場合、分布グラフが最適な場合があります。</p>
                                <p>分布グラフにはヒストグラム、人口ピラミッド、パレート図、ボックス プロットが含まれます。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>イベントは特定の確率で集中しているか。</li>
                                    <li>どの集団のグループが最も多くのアイテムを購入するか。</li>
                                    <li>営業日のうち最も忙しい時間はいつか。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="ランキング">ランキング</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/whatchart_ranking_header.png" alt="棒グラフは、ディメンションのすべてのメンバーの相対的な順位を示します。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_bar.htm" class="xref">棒グラフの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations_definebasic_runningtotal.htm" class="xref">表計算のタイプ</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/sortgroup_sets_topn.htm" class="xref">上位 N とそれ以外のセット</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/kpi.htm" class="xref">キー プログレス インジケーターの視覚化</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>一部の値の規模だけでなく、ディメンションのすべてのメンバーの相対的なランキングを描画する必要がある場合があります。上位 10 位の営業担当者を示す、またはパフォーマンスが下回っている州を示すのにはランキング グラフを使用します。</p>
                                <p>ランキング グラフは通常、ランク計算、上位 n セット、またはキー プログレス インジケーターを統合する棒グラフです。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>社内で何名のパフォーマンスが下回っているか。</li>
                                    <li>上位 10 の顧客よりどれほどの収益を得たか。</li>
                                    <li>収益性が最も低い物件 10 件の値はどれほどか。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="部分対全体">部分対全体</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/whatchart_parttowhole_header.png" alt="ツリーマップは、全体のうちどれほどを個々の部分が占めるかを示します。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_pie.htm" class="xref">円グラフの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_treemap.htm" class="xref">ツリーマップの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/qs_area_charts.htm" class="xref">面グラフの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_stacking.htm" class="xref">スタック マーク</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>部分対全体グラフは、全体のうちどれほどを個々の部分が占めるかを示します。たとえば、各地域が全体の売上にどれほど貢献しているかを示す場合、または個々の製品に対するさまざまな出荷方法がどれだけのコストなのかを示す場合、部分対全体グラフを使用します。</p>
                                <p>部分対全体グラフには円グラフ、面グラフ、積み上げ棒グラフ、ツリーマップがあります。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>この値は合計に対してどれほど貢献しているか。</li>
                                    <li>コストの分布は年ごとにどれほど変化しているか。</li>
                                    <li>アイテムによって、地域ごとに貢献する売上が異なるか。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="空間">空間</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/whatchart_spatial_header.png" alt="地図チャートは、地理的なパターンを示します。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_simple.htm" class="xref">シンプルなマップの作成</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_symbol.htm" class="xref">Tableau で定量的な値を示すマップを作成する</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_pointdistribution.htm" class="xref">データの視覚的クラスターをハイライトするマップを Tableau で作成する</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>空間グラフを使用すると、データにおける正確な場所と地理的パターンを示すことができます。空間マップの表示の例としては、往来人数が最も多い空港ターミナルや、国全体の全売上のマップがあります。</p>
                                <p>空間マップには、色塗りマップ、ポイント分布マップ、記号マップ、密度マップが含まれます。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>どの都市で売上が最も多いか。</li>
                                    <li>流通センターから顧客までどれほどの距離があるか。</li>
                                    <li>どれほどの人数がどのゲートに到着するか。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <h2 is="heading-item" :level="2" id="フロー">フロー</h2>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/maps_build9.png" alt="スパイダー マップ内の線グループ。">
                                </p>
                                <h4>関連トピック</h4>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_origin_destination.htm" class="xref">Tableau で起点と終点の間のパスを示すマップを作成する</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_flow.htm" class="xref">時間の推移を示すマップを Tableau で作成する</a>
                                    </li>
                                </ul>
                                <p>&nbsp;</p>
                            </td>
                            <td>
                                <p>&nbsp;</p>
                                <p>&nbsp;</p>
                                <p>フロー チャートは、サンキー図のように経時的な動きを示すマップにすることができます。フロー マップには、時間を追った経路や出発地から目的地までの経路のグラフが含まれます。</p>
                                <h4>このグラフから得られる質問の答え</h4>
                                <ul>
                                    <li>最も長い出荷経路はどれか。</li>
                                    <li>どれほどの人がゲート周辺に残っているか。</li>
                                    <li>都市への交通の妨げとなっているのはどこか。</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## 関連リソース

関連コンテンツと Tableau で作成可能なさまざまなタイプのビジュアライゼーションの例については、以下を参照してください。

- Tableau ヘルプの[データ ビューで一般的なグラフ タイプを構築する](https://help.tableau.com/current/public/desktop/ja-jp/dataview_examples.htm)および[高度なグラフ タイプを構築する](https://help.tableau.com/current/public/desktop/ja-jp/analytics_howtos.htm)。
- Tableau Web サイトのホワイトペーパー[「効果的なチャートまたはグラフの使い分けとは」](https://www.tableau.com/ja-jp/learn/whitepapers/which-chart-or-graph-is-right-for-you)。お使いの tableau.com アカウントを使用してサインインします。
- Tableau ビジョナリである [Andy Kriebel](https://www.theinformationlab.co.uk/2018/08/31/visual-vocabulary/) の Tableau Public に関する[「Visual Vocabulary (視覚的な表現形式)」](https://public.tableau.com/views/VisualVocabulary/VisualVocabulary)([Andy のブログ](http://www.vizwiz.com/2018/07/visual-vocabulary.html)も参照してください)。

また、以下の無料ビデオとプレゼンテーションもご覧ください。

- アンディ・コトグリーブの [Best of the Tableau Web](Https://www.tableau.com/ja-jp/about/blog/contributors/andy-cotgreave-2)や tableau.com に関するその他のブログ記事。
- [ビジュアル分析の秘密 (英語)](https://www.tableau.com/ja-jp/learn/series/secrets-of-visual-analytics) この 4 部構成の、オンデマンド セミナー シリーズでは、Tableau をビジュアル分析に使用する方法について紹介しています。お使いの tableau.com アカウントを使用してサインインします。
- Tableau Conference のビデオ プレゼンテーション[「Travel Tips for Your Visual Analysis Journey」](https://youtu.be/qF5_OKiXplc)(50 分間)。