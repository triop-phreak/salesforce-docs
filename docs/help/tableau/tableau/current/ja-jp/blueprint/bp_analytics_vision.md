---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58e677f786f99dff08da3dfd817cb2af63a2dfd7657448391db7e1a8da0f7437
title: 分析に対するビジョン
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_analytics_vision.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_analytics_vision.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39e1636ee191d7cbc6c140420614547a35d55426442f01cf32cd8e41b6c5bbc3
description: Blueprint guidance on defining an analytics vision that ties Tableau investment to business results.
---
[メイン コンテンツに進む](#main-content)

# 分析に対するビジョン

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

ダッシュボードや Viz (ビジュアライゼーション) はとても楽しいものです。しかし、大半のお客様が Tableau プラットフォームに投資しているのはビジネス成果を挙げるためであり、インタラクティブな美しいチャートの作成だけが目的ではありません。しかも、分析環境への投資からビジネス成果を引き出すことは、言葉にするのは簡単でも、実現には困難が伴います。この課題に対処するために**お勧めするのは、分析に対するビジョンの設定です**。[Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner_ja-JP.xlsx) の「Analytics Vision」タブに、分析に対するビジョンを立案する際に考慮すべき質問が記載されています。

分析に対するビジョンを明確にすることこそが、分析環境への投資を成功させるための鍵であると同時に、確固とした分析戦略の基盤になります。分析に対するビジョンを定めるレベルが組織全体、チーム、その両方のいずれであっても、重要なエグゼクティブに早期の関与を求め、分析に対するビジョンの中心には組織の全体的な目的を確実に据えることが大切です。このビジョンで重要なのはテクノロジーに留まりません。ビジョンの策定プロセスでは、組織がビジネス上の目的をうまく達成するための方法も明示した後、業務に適した分析能力に合わせてビジョンを調整していくことも重要です。

分析に対するビジョンの立案では、組織の**ビジネス上の目的**、**重要業績評価指標 (KPI)**、**戦略的な取り組み**を考慮に入れてください。エグゼクティブの関与以外にも、一般的に分析戦略の実行では、ビジネスユーザーとデータプロフェッショナルという 2 種類のペルソナが役立ちます。ビジネスユーザーとは**業務を行うため**にデータを利用する人であり、依存関係を把握して、データを扱うこと**そのものが業務**であるデータプロフェッショナルと連携する必要があります。同様にデータプロフェッショナルも、エグゼクティブやビジネスユーザーは**何を**知る必要があるか、データに基づいたインサイトをワークフローで**どのように**利用したいかということに関して、そのニーズを把握しなければなりません。分析戦略における役割や責任は異なるものの、この 3 者は連携して、組織全体でデータに基づいた意思決定を実現するための最善策を見極めることが必要です。

分析に対するビジョンの策定に役立つ問いを次に挙げます。詳細については以降のステップで扱うため、この時点では大まかな回答や案でも十分です。

**分析に対するビジョンの立案に当たり、次の問いについて検討してください。**

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 302px;"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">質問</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">回答</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネス上の主な戦略目的は何か?</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">その取り組みでどのようなビジネス成果を達成しようとしているか?</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネス成果の進捗状況を追跡するのに、どのような指標や KPI が役立つか?</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">誰がその指標や KPI を利用して、ビジネス成果に影響を及ぼす意思決定を行う必要があるか?</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">その意思決定者が適切なタイミングで意思決定を行うためには、いつデータを見る必要があるか?</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">&nbsp;</td></tr></tbody></table>

**次に、現状と希望する将来像について検討してください。**

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 284px;"> <col class="TableStyle-Basic-Border-Column-Column1" style="width: 193px;"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">質問</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">現状</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">将来像</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネス成果は、データと分析から影響を受けるか? 受ける場合、どのような影響か?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネスユーザーと意思決定者はデータにどうアクセスしているか?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネスユーザーと意思決定者はどのような情報を利用できるか?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">その情報をいつ入手しているか?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">その情報を基にしてどのように行動しているか?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">&nbsp;</td></tr></tbody></table>

以上の回答を使って、分析に対するビジョンを明確に立案しましょう。このビジョンでは少なくとも、データと分析の利用によりどのようなインパクトがもたらされるか、誰にとってどう役立つかについて概要を述べてください。

それと同時に、データカルチャーの構築、分析能力の優先順位付け、分析に対するビジョンの実現で組織を支援するために、期待される行動と意思決定の枠組みを規定する指針を明確にすることをお勧めします。たとえば、指針のひとつとして「反復性を重視する」をお勧めします。すでに述べたように、データと分析の利用をビジネス上の目的と結びつけるには、時間と労力が必要です。明記しておくといいのは、このプロセスはその後も常に改善が必要という点、そして 1 度の実施で組織全体の変革に影響を及ぼすことはできない可能性があるという点です。そのように明示しておくことにより妥当な期待が設定され、ステークホルダーは最後までうまく取り組むことができ、初心を忘れずにいられるようになります。

> [!TIP]
> 
> **分析に対するビジョンの例**: 人事部門は、業務部門の利用者が自分たちのワークフロー上や好みのツールで正確なデータを利用でき、タイムリーで情報に基づいた意思決定を行えるように従業員をサポートします。

#### ケース スタディ: スーパーストアの人事データ分析チームのビジョンの設定

このセクションと次のセクション (ビジネス価値) では分かりやすい例として、ある会社の人事 (HR) 部門を取り上げます。この会社名を仮に Superstore としておきます。

Superstore 社の HR は、データと分析をより戦略的に使用することを目指しており、その取り組みを支援するために Tableau Blueprint を活用することを決定しました。HR のデータおよび分析チームの責任者は、分析に対するビジョンのセクションを読んだ後、そのビジョンの宣言のドラフト作成に向けたブレインストーミングセッションを行うために、責任者自身と何人かの職務リーダーおよび DEI リーダーで構成される専門家チームを招集します。他の多くの企業と同様に、最近は従業員の離職が増加しており、チームにとってもそれが最重要事項となっています。この作業において、グループは 1 つの戦略的ビジネス目標に注力することを決定します。それは従業員の維持率を改善することです。共同でサンプルの質問を検討し、次のような回答を導き出しました。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 302px;">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">質問</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">回答</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネス上の主な戦略目的は何か?</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">従業員の維持率の改善</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">その取り組みでどのようなビジネス成果を達成しようとしているか?</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">• 従業員の離職を 25% 削減<br>• 部門リーダーの全員が行動を起こせるようにするために、理解可能で関連性のあるインサイトを提供</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネス成果の進捗状況を追跡するのに、どのような指標や KPI が役立つか?</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">• 従業員の維持率<br>• 従業員の満足度調査の結果 <br>• 個人の能力開発計画 (IDP) の達成状況<br>• マネージャーと一般社員 (IC) で行う進捗確認</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">誰がその指標や KPI を利用して、ビジネス成果に影響を及ぼす意思決定を行う必要があるか?</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">エグゼクティブ、オペレーション、マネージャー、一般社員</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">その意思決定者が適切なタイミングで意思決定を行うためには、いつデータを見る必要があるか?</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>• マネージャーと IC 間のチェックイン: 毎四半期</p>
                                <p>• 従業員の維持率: 毎月</p>
                                <p>• 従業員の満足度調査の結果: 毎四半期</p>
                                <p>• IDP の完了 :</p>
                                <p>- エグゼクティブは、各期日から 1 週間後に完了率を確認する必要がある</p>
                                <p>- オペレーション スタッフは、IDP 開設から毎週完了率を確認する必要がある</p>
                                <p>- マネージャーは、毎日完了率を確認する必要がある</p>
                                <p>
                                    <br>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 284px;"> <col class="TableStyle-Basic-Border-Column-Column1" style="width: 252px;"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">質問</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">現状</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">将来像</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネス成果は、データと分析から影響を受けるか? 受ける場合、どのような影響か?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">受けると考えているが、データ、アクション、結果が直線的につながっているわけではない。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">はい。どのビジネス成果を達成したか、どのアクションを実行したか、そのアクションを誰が実行したか、どのデータポイントを使用したかというストーリーを伝えることができる。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネスユーザーと意思決定者はデータにどうアクセスしているか?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">HR のデータおよび分析チームはメールでレポートを提供している。ビジネスユーザーと意思決定者は、Tableau Server にパブリッシュされているさまざまなダッシュボードにアクセスできる。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ビジネスユーザーと意思決定者が必要とするデータを、彼らが日々使用しているツール内で提供する。Slack と Tableau Server を通じてオンデマンドでデータにアクセスできる。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジネスユーザーと意思決定者はどのような情報を利用できるか?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">HR がレポートに含め、Tableau Server にパブリッシュする情報。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ビジネス目標に向けた進捗状況の分析と具体的な意思決定のために必要な情報を提供する予定。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">その情報をいつ入手しているか?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">HR のデータおよび分析チームが決定した頻度、または彼らが Tableau Server にログインしてダッシュボードを見るたび。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">彼らのワークフローに直接、その情報を埋め込む予定。また、アドホックデータを要求して即座に見ることや、個人の好みに合わせてサブスクリプションを設定することも可能。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">その情報を基にしてどのように行動しているか?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">把握できていない。各役割に関して定義されたワークフローはない。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">彼らが日々使用するツールにデータを埋め込んでおり、実施すべき項目が明確になっている。ボタンまたはリンクをクリックして適切な次の手順を完了できる。</td></tr></tbody></table>

自分たちの回答を考えた後、グループはデータと分析を「アナリストの領域」として捉えていること、および意思決定者によるデータへのアクセスとアクションの選択肢が限られていることに気づきます。ビジネスユーザーに対してどのデータを提供するか、またデータを提供する方法、タイミング、場所について、HR のデータおよび分析チームがもっとよく認識していれば、意思決定者はさらに簡単にデータとインサイトに基づいて行動できるのではないかという考えに至ります。そこで、分析に対するビジョンのドラフトを次のようにしました。

![分析に対するビジョンの例: 「人事部門は、業務部門の利用者が自分たちのワークフロー上や好みのツールで正確なデータを利用でき、タイムリーで情報に基づいた意思決定を行えるよう、従業員をサポートします。」](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_example_analytics_vision.png "分析に対するビジョンの例")