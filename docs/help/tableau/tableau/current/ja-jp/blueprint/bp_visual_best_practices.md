---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b66c934a805ceca1f4640c1af639545373b2c72d1d5840450f4c6e10b0de5134
title: 視覚的なベスト プラクティス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_visual_best_practices.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3c5482c3df7c3948efc9d6a0fb7b669d53b41f4293d4076c0857a88de4a49ab
description: Blueprint visual best practices for chart choice, layout, color, titles, and tooltips that drive action.
---
[メイン コンテンツに進む](#main-content)

# 視覚的なベスト プラクティス

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

ビジュアルベストプラクティスは、オーディエンスにとって実用的な情報を伝えることができるビジュアライゼーションを作成する上で重要となります。効果的なダッシュボードにするには、ユーザーが簡単にそのダッシュボードを利用して答えを導き出せるようにする必要があります。興味深いデータソースを使った美しいダッシュボードであっても、オーディエンスがそれを使用してインサイトを発見することができなければ無意味なものとなります。

アナリストとしてだけでなく、デザイナーや利用者としての視点でも考える必要があります。ダッシュボードには、見つけやすく予測しやすいインタラクティブな要素が含まれるだけでなく、合理的かつ論理的なレイアウトに従い、シンプルなデザインが使用される必要があります。これによって、複雑な意思決定をより簡単に行えるようになります。重要なのは、データを用いて明確かつ効果的にコミュニケーションをとるためには何が必要かについて、ユーザーが自動的に理解していると決めつけないことです。以下に、イネーブルメントイントラネットで共有すべきホワイトペーパーのリンクをいくつか記載しています。

- [ビジュアル分析ガイドブック](https://www.tableau.com/ja-jp/learn/whitepapers/tableau-visual-guidebook)
- [適切なチャートまたはグラフとは?](https://www.tableau.com/ja-jp/learn/whitepapers/which-chart-or-graph-is-right-for-you)
- [「良い」から「最高」へ](https://www.tableau.com/ja-jp/learn/whitepapers/good-enough-great-quick-guide-better-data-visualizations)
- [効率的なワークブックの設計](https://www.tableau.com/ja-jp/learn/whitepapers/designing-efficient-workbooks)

付録には著名なデータビジュアライゼーションエキスパートによる書籍のリストが記載されています。これらのホワイトペーパーおよび書籍を分析コミュニティのリソースに追加することで、ビジュアルベストプラクティスに対する理解の深まりと習得につながります。

## オーディエンス

優れた視覚化には、明確な目的があり、対象のオーディエンスに働きかけます。それには、誰に何を伝えたいのかを理解することが重要です。オーディエンスはこの主題を非常に熟知していますか、それとも初心者ですか。どのようなキューが必要でしょうか。デザインを開始する前に、このような質問について考えることで、効果的なダッシュボードを作成できるようになります。たとえば、エグゼクティブのオーディエンスに対しては、行レベルのトランザクションではなく、集約されたサマリーレベルのデータや KPI を提示するでしょう。

## コンテキスト

ビューにはコンテキストが含まれている必要があります。タイトル、キャプション、単位、解説などはすべて、オーディエンスがデータビューを理解する上で役に立ちます。常にデータとビジュアルを使ってストーリーを伝えることに取り組む必要があります。データだけでは優れたストーリーにはならないことを理解し、次の点について考慮する必要があります。

- 美的感覚に気を配り、効果的なものは往々にして感情的なものであることを知っておく。言い換えれば、効果的なビューは感情的な反応を生み出し、閲覧者に真のコミュニケーションを生み出すことができます。
- ビューのスタイルに一貫性があり、見栄えするものであることを確認してください。あなたのビューは、あなたがどのような人か、あなたが何を大切にしているかを表しています。
- インタラクティブな要素を使用すると、オーディエンスが自らデータを操作して、質問と回答を経て、結論を導き出すことができるようになります。これによって、データに対する信頼性を築くことができます。
- ビューは鮮明で記憶に残るものにする。構成とコンテキストに注意してください。

## チャートの選択

[チャートの選択](https://www.tableau.com/ja-jp/learn/whitepapers/which-chart-or-graph-is-right-for-you)は、答えを導き出そうとしている質問、または伝えようとしている具体的なインサイトに基づいて行う必要があります。異なるタイプのチャートには、それぞれに独自の利点と欠点があるため、多くの場合、トレードオフが生じます。選択したチャートのタイプが、目的のメッセージを伝える上で最適なものであり、オーディエンスが容易に理解できるものであるかを常に自問する必要があります。以下の表は、Tableau の \[表示形式\] パネル内のチャート タイプと、それぞれのチャートをどのようなときに使用するのかについて説明したものです。新しいユーザーが学ぶことができるように、イネーブルメントイントラネットにこの情報をパブリッシュすることが推奨されます。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>チャート</p>
                            </th>
                            <th>
                                <p>説明</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="3 本の線がある折れ線グラフ。">
                                </p>
                            </td>
                            <td>
                                <p><b>折れ線グラフ</b> — データの経時的な傾向を確認する。</p>
                                <p>例: 5 年間の株価の推移、1 か月間の Web ページ閲覧数、四半期ごとの収益の増加<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_1.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="4 つの棒がある棒グラフ。">
                                </p>
                            </td>
                            <td>
                                <p><b>棒グラフ</b> — カテゴリ間のデータを比較する。</p>
                                <p>例: 各サイズのシャツの数量、発信サイト別の Web トラフィック、部門別の支出の割合<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_2.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="さまざまなサイズの緑とオレンジ色の四角形があるヒートマップ。">
                                </p>
                            </td>
                            <td>
                                <p><b>ヒート マップ</b> — 2 つの要因の関係性を示す。</p>
                                <p>例: ターゲット市場でのセグメンテーション分析、地域をまたがる製品導入、各営業担当者が持つリード数<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_3.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="3 行 2 列のヒートマップ。">
                                </p>
                            </td>
                            <td>
                                <p><b>ハイライト表</b> — ヒートマップに関する詳細な情報を提供する。</p>
                                <p>例: セグメント別の市場占有率、特定の地域における売上、各年の都市の人口<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_4.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="さまざまなサイズの青と赤の長方形があるヒートマップ。">
                                </p>
                            </td>
                            <td>
                                <p><b>ツリーマップ</b> —階層データを全体に占める割合として示す。</p>
                                <p>例: コンピューター機器全体のストレージ使用量、技術サポート ケースの数と優先度の管理、各年度の予算の比較<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_5.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="さまざまなサイズの赤とオレンジ色の長方形があるグリッド。">
                                </p>
                            </td>
                            <td>
                                <p><b>ガント チャート</b> — 経時的な期間を示す。</p>
                                <p>例: プロジェクトのタイムライン、機器の使用期間、チームの選手の稼働率<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_6.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="3 つの棒がある棒グラフ。">
                                </p>
                            </td>
                            <td>
                                <p><b>ブレット グラフ</b> — 目標と照らし合わせた指標のパフォーマンスを評価する。</p>
                                <p>例: 営業ノルマの評価、予算に対する支出実績、業績の分布 (良い/普通/悪い)<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_7.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="十字形と円形のマークがある散布図。">
                                </p>
                            </td>
                            <td>
                                <p><b>散布図</b> — 異なる変数の関係性を調べる。</p>
                                <p>例: 年齢別肺がん罹患率の男女比、技術の早期導入者と後進者のスマートフォン購入パターン、製品カテゴリと地域別の配送費<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_8.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="ベル曲線を表示する棒グラフ。">
                                </p>
                            </td>
                            <td>
                                <p><b>ヒストグラム</b> — データの分布を理解する。</p>
                                <p>例: 企業規模別の顧客数、試験での生徒の成績、製品の不具合発生頻度</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_9.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="赤とピンクのマークがある世界地図。">
                                </p>
                            </td>
                            <td>
                                <p><b>記号マップ</b> — 割合ではなく合計に使用する。わずかな違いを認識することは困難なので注意が必要です。</p>
                                <p>例: 地域による顧客数の違い<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_10.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="赤とピンクの領域があるエリア マップ。">
                                </p>
                            </td>
                            <td>
                                <p><b>エリア マップ</b> — 合計ではなく割合に使用する。適切なベースとなる地域を使用する必要があります。</p>
                                <p>例: 特定の地域でのインターネット普及率、各地区の住宅価格<br></p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/blueprint/ja-jp/Img/bp_visual_best_practices_11.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="箱ヒゲ図。">
                                </p>
                            </td>
                            <td>
                                <p><b>箱ヒゲ図</b> — 一連のデータの分布を示す。</p>
                                <p>例: ひと目でデータを理解する、データがどのように片方に偏っているかを見る、データの外れ値を特定する<br></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## レイアウト

オーディエンスはどのようにダッシュボードを「読み取る」のかについては軽視せずに、考慮するようにしてください。ダッシュボードの目的は、複数の連携したビューを通して読み手の視線を導き、各インサイトのストーリーを伝えることです。ダッシュボードには、適切な「フロー」と、さまざまな情報の断片の論理的なレイアウトが必要です。より良いダッシュボードデザインを活用すれば、それだけ何が起きているのか、その理由、そして何が一番重要なのかが、ユーザーに分かるようになります。ダッシュボード全体で、ユーザーの視線をどのように導いているかを考慮してください。ユーザーが次にどこを見ればいいかが示されていますか?

デザイン理論から、最大の効果を得るためのアドバイスを多数得ることができます。レイアウトは、優れたダッシュボード デザインのための重要な要素です。以下に、ビジュアライゼーションを作成する際に考慮すべき概念をいくつか示します。

- 新聞または Z 型のレイアウト — 最も重要なコンテンツは、ビジュアライゼーションの上部または左側に配置され、ユーザーが右または下へと移動するにつれ、より詳細なコンテンツが得られます。
- 空白 — ネガティブスペース (空白) を使用して、パディングすることで、ビジュアライゼーション内の各セクションを区切ります。表で使われるような太い「グリッド線」は使わないでください。
- サイズ — より重要なコンテンツ (KPI、サマリーのビジュアライゼーションなど) は、他のアイテムよりも大きなサイズにする必要があります。
- デバイスのタイプ — デバイス固有のダッシュボードを使うことで、デスクトップ、ノート PC、タブレット、スマートフォン上で最適化された表示が可能となります。

## 色

色は注目を集めるので、最も強力な美的特徴の 1 つです。色は最初に認識される要素であり、特定のインサイトを瞬時に強調したり、外れ値を特定したりすることができますが、無制限に利用できるデザイン リソースではありません。

色を効果的に使用することは、質の高いデータ ビジュアライゼーションを作成する上で不可欠です。色のタイプ (警告と強調)、カスタム カラー パレットの作成、および一貫性は、標準として組み込まれるべき重要な要素です。

色の適切な使用は、一貫性がありインパクトのあるデータストーリーを生成する上で不可欠です。優れたダッシュボードを作成するために考慮すべき重要な要素として以下が挙げられます。

- 色の選択肢の管理 — デザインの大半に使われる基調色には、中間色を使用する必要があります。グレースケールなどの手法を使うことで、データドリブンなポイントの対比の可能性や視認性を最大限に高めることができます。拡張色 (アクセントカラー、強調色、警告色) には、ブランドが反映される必要があります。拡張色は、データ内の重要なメッセージに注意を引くため、控えめに使用される必要があります。
- 色のタイプ — 連続した色のモチーフ、分岐した色のモチーフ、カテゴリー別の色のモチーフ、強調色または警告色のモチーフをどのような場合に使用すべきかを理解する必要があります。
- [カスタム カラー パレット](https://help.tableau.com/current/pro/desktop/ja-jp/formatting_create_custom_colors.htm) — 独自の企業パレットを作成して、統一感を持たせ、新しいユーザーにガイドラインを提供します。
- 一貫性 — ビジュアライゼーションにおいて 1 つの色 (例: 赤) が複数の異なる意味を示していないかを再確認する必要があります。同系色を繰り返し使用することは、存在しないところで関連性を示唆する可能性があります。
- アクセシビリティ — デザインプロセスでは、色覚障害を考慮する必要があります。

## タイトルとサブタイトル

タイトルは、オーディエンスにとってより理解しやすいダッシュボードにするための簡単な方法です。また、ワークシートやダッシュボードの使い方を説明するサブタイトルを使えば、さらなるコンテキストを追加できます。これは、ダッシュボードを使いやすくするための強力かつシンプルな方法です。以下の例では、質問によってオーディエンスを引き付けた後、ダッシュボードを使ってどのようにその答えを導き出せるのかを説明しています。

![https://cdns.tblsft.com/sites/default/files/blog/4\_51.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_visual_best_practices_12.png)

効果的なタイトルとサブタイトル

同様に、フィルターのタイトルをより直感的なものに変更することで、オーディエンスにダッシュボードの操作方法を示すことができます。

![https://cdnl.tblsft.com/sites/default/files/blog/2\_114.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_changing_your_filter_215x89.png)

フィルターの例

## ツールヒント

ツールヒントで重要な情報を強調することで、オーディエンスを導くことができます。以下の例では、太字効果と色の変更によって群と州が強調されているため、散布図をさらに分割する必要はありません。また、関連する重要なディメンションやメジャーがツールヒントに追加されています。これによって、スペースを節約し、すっきりしたダッシュボードにすることができるため、オーディエンスはビジュアライゼーションを解釈することではなく、インサイトを収集することに集中できるようになります。

![https://cdnl.tblsft.com/sites/default/files/blog/7\_25.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_changing_your_filter_1.png)

効果的なツールヒント

オーディエンスは、ツールヒントで興味深い内容を見つけたら、そのツールヒントを直接操作して、ビジュアライゼーションの残りの部分が連動し、関連したマークや外れ値が強調される様子を見ることができます。

![https://cdnl.tblsft.com/sites/default/files/blog/8\_20.png](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_viewer_notices.png)

## フォント

フォントは重要な要素です。さまざまなフォントのタイプやサイズをダッシュボードに使用したいと思うかもしれませんが、それは避けて、フォントの明確な階層を定義する必要があります。以下の例では、上位、中位、下位レベルのフォントがあります。中位レベルでは、オーディエンスの注意が向くように青が使用されています。色によって、最も重要なレベル (必ずしも上位レベルのフォントとは限らない) に視線を導くことができます。

![上位、中位、下位レベルのフォントの例。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_viewer_notices_1_422x279.png)

上位、中位、下位レベルのフォント (『The Big Book of Dashboards』より提供)

フォントを選択する際は、サイズ、太さ、色、タイプによって、ビジュアライゼーション内のビジュアル階層が強化されるようにする必要があります。

- サイズ — サイズが大きな要素は、目に留まりやすいため、高い重要性を意味します。KPI やタイトルなどには一番大きなフォントを使用するようにしてください。
- 太さ — より太字の要素は、目に留まりやすいため、高い重要性を意味します。サイズと共に、ビジュアライゼーション全体を通して太さを変更することができます。たとえば、タイトルと KPI の両方を 24 ポイント (pt) のフォントに設定したとしても、KPI を太字にしてそれを目立たせることで、オーディエンスの注意がまずそこに向くようにすることができます。
- 色 — 一般的に、タイトル、テキスト、KPI には、常に灰色や黒の色彩を使うことが推奨されます。色を付けることで、KPI を目立たせることができますが、ビジュアライゼーションで使われている他の色とのバランスをとる必要があります。視線は濃い色に向けられるため、タイトルを薄い色にして、オーディエンスの目を引く上で競合しないようにすることが賢明です。

## ダッシュボードのサイズ

既定では、Tableau ダッシュボードは固定サイズが使用されるように設定されています。この設定を保持する場合は、表示されるサイズでビジュアライゼーションを作成するようにしてください。\[サイズ\] を \[自動\] に変更することもできます。これにより、Tableau は画面サイズに合うようにビジュアライゼーションの大きさ全体を自動的に調整します。ダッシュボードを 1300 x 700 ピクセルで設計すると、Tableau は小さいディスプレイ用にサイズを変更します。これにより、ビューの表示が崩れたり、スクロール バーが表示される場合があります。これを防ぐには、\[範囲\] サイズ調整機能が役立ちます。

![最小サイズと最大サイズの設定を表示しているダッシュボード。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_viewer_notices_2_163x265.png)

ダッシュボードサイズの範囲

Tableau Desktop を使用してダッシュボードを作成している場合は、特定のデバイスのレイアウトをデザインすることもできます。たとえば、タブレット上ではダッシュボードに 1 組のビューとオブジェクトを表示し、電話では別の内容を表示するように設定できます。手順については、「[異なるデバイスタイプのダッシュボードレイアウトの作成](https://help.tableau.com/current/pro/desktop/ja-jp/dashboards_dsd_create.htm)」を参照してください。

## ダッシュボードのインタラクティブ性

ダッシュボードをデザインする際には、オーディエンスについて、そしてインタラクティブなダッシュボードであることをオーディエンスに伝える方法について考慮する必要があります。スキルのあるユーザーは、クリックして試すことができますが、新しいユーザーはその知識や自信がない可能性があります。これらのユーザーが偶然ではなく、意図的にこれらの意思決定を行えるようにする必要があります。

すべてのインタラクティブ性がユーザーにとって明確である必要があります。それは、クリックするかカーソルを合わせることで詳細情報を得るようにユーザーに指示するサブタイトルを作成することでもできます。フィルター、ツールヒント、[アクション](https://help.tableau.com/current/pro/desktop/ja-jp/actions.htm)を使って、データにインタラクティブ性を追加してください。フィルターは、ダッシュボードを操作する上で最も分かりやすい方法です。ユーザーは、マークの選択やカーソルを合わせてツールヒントを表示させることでも、ビジュアライゼーションを操作することができます。設定したアクションによって、ナビゲートされたり、ビューの内容が変更されたりする可能性があります。以下の表は、インタラクティブなダッシュボードの作成方法を一覧にまとめたものです。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>
                                <p>タイプ</p>
                            </th>
                            <th>
                                <p>説明</p>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p>ハイライトとハイライトアクション</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">コンテキストから離れずに、関心のあるデータを簡単に探し出す。</li>
                                    <li style="list-style-type: disc;">共通の属性を持つ他のマークを見る。</li>
                                    <li style="list-style-type: disc;">複数シートにわたって関連データを見つける。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>フィルターとフィルターアクション</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">分析したいデータに対象を絞る。</li>
                                    <li style="list-style-type: disc;">データのコンテキストをコントロールする。</li>
                                    <li style="list-style-type: disc;">関連データを表示し、不要なデータを排除する。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>パラメーター</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">What-if シナリオを探索する。</li>
                                    <li style="list-style-type: disc;">ビューをカスタマイズする。</li>
                                    <li style="list-style-type: disc;">ダッシュボードの柔軟性を高める。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>セットとセットアクション</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">セットのメンバーを動的に更新する。</li>
                                    <li style="list-style-type: disc;">全体に対する部分的な比較をする。</li>
                                    <li style="list-style-type: disc;">階層を通してドリルダウンする。</li>
                                    <li style="list-style-type: disc;">データを操作することで計算を更新する。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ツールヒント</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">必要に応じて詳細を提供する。</li>
                                    <li style="list-style-type: disc;">ダッシュボードを常にシンプルな状態にする。</li>
                                    <li style="list-style-type: disc;">ツールヒントに Viz を挿入する。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>URL アクション</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">ダッシュボードに外部コンテンツを組み込む。</li>
                                    <li style="list-style-type: disc;">必要に応じてより詳細な情報を提供する。</li>
                                    <li style="list-style-type: disc;">ユーザーを Web サイトにリンクする。</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>ダッシュボードナビゲーション</p>
                            </td>
                            <td>
                                <ul style="list-style-type: disc;margin-left: 19pt;">
                                    <li style="list-style-type: disc;">ワークブックを通してユーザーを案内する。</li>
                                    <li style="list-style-type: disc;">追加的なコンテンツにユーザーを導く。</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

ダッシュボードをデザインする際には、ダッシュボードにインタラクティブ性を組み込む理由とその方法について考慮する必要があります。以下の質問が役に立ちます。

- オーディエンスがダッシュボードを操作する目的は何か?
- インタラクティブな機能を通じて、どのような追加的なインサイトが得られるのか?

## パフォーマンスを考慮したデザイン

[パフォーマンス](https://help.tableau.com/current/pro/desktop/ja-jp/performance_tips.htm)とは、Tableau で作業を実行する際のスピードのことです。たとえば、大規模な企業データベースにリモートでアクセスして Tableau Desktop で作業する場合に非常に長い時間がかかるなど、データ分析のスピードを意味する場合があります。または単に、Tableau Server や Tableau Cloud、PC からアクセスするビューやダッシュボードの読み込みのスピードを意味することもあります。

パフォーマンスと効率性は、後回しにせず、デザインプロセスの一環として対応される必要があります。応答性は、エンドユーザーがレポートやダッシュボードを表示する際の重要な成功要因です。できる限り速く動作するワークブックを作ることで、ユーザーの満足度が高まります。

「効率的な」ワークブックには、いくつかの要因があります。その要因には技術的なものもあれば、よりユーザーに重点を置いたものもありますが、一般に効率的なワークブックとは次のようなものです。

- シンプルである — 簡単に作成でき、その後も維持しやすいものとなっているか。作成者やデータのメッセージを明確に伝えるために、ビジュアル分析の原則を活用しているか。
- 柔軟性がある — ユーザーが知りたい複数の質問に答えられるか、それとも 1 つの質問にしか答えることができないか。ユーザーによるインタラクティブな操作が可能か、それとも静的なレポートしか提供できないか。
- 速い — ユーザーにとって十分に速いスピードで応答するか。これは、ワークブックを開く時間、更新にかかる時間、操作に対する応答時間を意味する場合があります。これは主観的な評価基準ではあるものの、一般的には、最初に開くときやユーザーが操作したときに数秒以内に情報を表示できるワークブックが理想とされています。

ダッシュボードのパフォーマンスは、次のようなものに影響を受けます。

- ダッシュボードとワークシートの両レベルでのビジュアル デザイン。例: 表示する要素やデータポイントの数、フィルターやアクションの使用など
- 計算。例: 計算の種類、計算を行う場所など
- クエリ。例: 返すデータの量、カスタム SQL による影響など
- データ接続と参照元データソース
- Tableau Desktop と、Tableau Server または Tableau Cloud との違い
- その他、ハードウェア構成や Tableau Server の容量などの環境的要素

詳しくは、「[効率的に作業できるワークブックの設計](https://www.tableau.com/ja-jp/learn/whitepapers/designing-efficient-workbooks)」をご覧ください。

## アクセシビリティ

できるだけ多くの人にとってアクセス可能なビューを作成する必要がある場合、または US Section 508 要件やその他のアクセシビリティ関連の法律や規制を順守する必要がある環境で作業している場合、Tableau を使用することにより、Web コンテンツアクセシビリティガイドライン (WCAG 2.0 AA) に準拠したデータビューを作成することができます。スクリーン リーダー、点字キーボード、キーボードオンリー ナビゲーションなどを使用するユーザーがアクセス可能なビューも作成できます。詳しくは、「[アクセシビリティのためのデータビューの作成](https://help.tableau.com/current/pro/desktop/ja-jp/accessibility_overview.htm)」をご覧ください。追加のリソースについては、Tableau コミュニティ フォーラムの[「よくある質問: アクセシビリティ」](https://community.tableau.com/s/question/0D54T00000C6nsjSAB/faq-accessibility)の投稿を参照してください。