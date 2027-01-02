---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e0673eadd273ee4e6dc50fc4cee8cce1e7f44fbb1c2b74d65db5d91b738b7a8
title: 優れたストーリーのためのベスト プラクティス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d459483bedc00ffb2c38825d2297121e8b70b17a8855fdf06130fb5527cd8116
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 優れたストーリーのためのベスト プラクティス

優れたデータ ストーリーは、人々の生活にデータだけでなく事実をもたらします。Tableau のストーリー ポイント機能を使用するためのベスト プラクティスのヒントにこの記事を使用してください。

## ストーリーの目的

ストーリーの構築を始める前に、ストーリーの目的と、閲覧者をどのような旅に連れて行きたいのか、少し考えてみましょう。行動喚起、シンプルな物語、それとも事例の提示でしょうか?

事例を提示しようという場合は、結論を導くデータ ポイントを示すのか、あるいは、結論から始め、次に、結論を裏付けるデータ ポイントを示すのかを決定します。後者の手法は多忙な閲覧者に効果があります。

最後に、自分のストーリーを、まずは紙やホワイトボードに書き出します。これはシーケンスの問題をすばやく特定するのに役立ちます。

## データ ストーリーの 7 つのタイプ

ストーリー機能を使用するのは、ポイントのシーケンスを構築するときです。ポイントごとに、ビュー、ダッシュボード、またはテキストだけでも含めることができます。ストーリーによっては、ストーリー全体を示す 1 つのビューに、物語の横糸をサポートするテキストの注釈を入れたり、多様なポイントに適用した多様なフィルターを使用する場合があります。

次の表は、利用可能な 7 種類のデータ ストーリーの手法について、それぞれ例を挙げて説明したものです。各データ ストーリーの種類については、Tableau Public の[「データ ストーリーのサンプル ワークブック」](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes)の説明を参照してください。単一のストーリーで 2 つ以上の手法を使用することもできます。[例 - 傾向を検証するストーリー](https://help.tableau.com/current/pro/desktop/ja-jp/story_example.htm)を参照してください。

<table class="table--plain">
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>データ ストーリーの種類</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>説明</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_changeovertime.png" alt="時間の経過とともに変化するデータ ストーリーの種類。">
                                </p>
                                <p style="text-align: center;">時間と共に変化</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>内容</b>:傾向を解説するために年表を使用する。</p>
                                <p><b>最初のディスカッション:</b> 発生の理由、または発生し続けている理由とは? 発生を防いだり、強制的に発生させることはできるか?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_drilldown.png" alt="ドリルダウン型のデータ ストーリー。">
                                </p>
                                <p style="text-align: center;">ドリル ダウン</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>内容</b>:どのような特定のカテゴリーの事態が起きているかについて、閲覧者の理解を深めるために背景を設定する。</p>
                                <p><b>最初のディスカッション</b>:この人物、場所、ものが他と違うのはなぜか? この人物のパフォーマンス、場所、またはものをどのように比較するか?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_zoomout.png" alt="ズームアウト型のデータ ストーリー。">
                                </p>
                                <p style="text-align: center;">ズーム アウト</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>内容</b>:閲覧者が大局的な見地から物事にどのように関心を持つか説明する。</p>
                                <p><b>最初のディスカッション:</b> 自分の関心をより大局的に捉えるとどのように比較できるか?ある 1 つの領域が全体にどのような影響を及ぼすか?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_contrast.png" alt="2 つの主題間の対比を示すデータ ストーリー。">
                                </p>
                                <p style="text-align: center;">比較</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>内容</b>:2 つ以上のテーマがどう違うかを示す。</p>
                                <p><b>最初のディスカッション</b>: それぞれのアイテムはなぜ異なるのか? A はどうすれば B のパフォーマンスを実現できるか? どの領域に焦点を当てるべきか、成功しているのはどの領域か?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_intersections.png" alt="交差型のデータ ストーリー。">
                                </p>
                                <p style="text-align: center;">交差</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>内容</b>:あるカテゴリーが別のカテゴリーを追い越す時点を重要な転換としてハイライトする。</p>
                                <p><b>最初のディスカッション</b>: 何がこの転換を引き起こすのか? これは良い転換か悪いか? この転換は計画の他の側面にどのように影響するか?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_factors.png" alt="要素型のデータ ストーリー。">
                                </p>
                                <p style="text-align: center;">要素</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>内容</b>:種類やカテゴリーに分類することで主題を説明する。</p>
                                <p><b>最初のディスカッション:</b> さらに着目すべき特定のカテゴリーがあるか? これらのアイテムは関心を持っているメトリクスにどの程度影響しているか?</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <p style="text-align: center;">
                                    <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_outliers.png" alt="外れ値型のデータ ストーリー。">
                                </p>
                                <p style="text-align: center;">外れ値</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p><b>内容</b>:特異性または物事に例外的な相違が生じている地点を示す。</p>
                                <p><b>最初のディスカッション</b>:このアイテムはなぜ異なるのか?</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## シンプルにする

よくある間違いは、1 つのストーリーに入れようとするビューやダッシュボードが多すぎることです。その結果、閲覧者が表示するポイントが多すぎることになります。

それぞれのストーリー ポイントを明確にすることも重要です。ストーリーを見たことのない誰かの視点で、自分のストーリーを一歩離れたところから検討してください。すべての要素が目的を果たす必要があります。必要のないキャプション、タイトル、凡例、グリッド線は、削除しましょう!

<table class="table--plain">
                    <tbody>
                        <tr>
                            <th style="text-align: center;">前</th>
                            <th style="text-align: center;">後</th>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_declutter_before.png" alt="雑然としたデータストーリー。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/story_best_practices_declutter_after.png" alt="整理されたデータストーリー。">
                            </td>
                        </tr>
                    </tbody>
                </table>

## ダッシュボードの "Fit to (調整)" を使用する

ダッシュボードは Tableau ストーリーの代表的な構成要素です。ストーリーに含める予定のダッシュボードには、\[ダッシュボード\] ペインの サイズ で "Fit to (調整)" オプションを使用できます。このオプションは、作成中のストーリーに合うようにダッシュボードのサイズを変更します。

![ダッシュボードを表示するための固定サイズをリストアップするドロップダウン メニュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/story_fit_to_story.png)

## 読み込み時間の短縮を計画する

どれほど優れたストーリーも、パブリッシュ後の読み込みに時間がかかり過ぎると効果が薄れてしまいます。待ち時間が長いとストレスになります。

読み込みが遅くなる主な原因はフィルターです。フィルターは分析するデータ量を制限するのに効果がありますが、クエリのパフォーマンスに影響を及ぼすのも確かです。たとえば、\[除外\] フィルターは \[選択項目のみ保持\] フィルターよりも処理が遅くなる傾向があります。これは、\[除外\] フィルターが、保持するデータだけでなくディメンションのすべてのデータを読み込むためです。[Tableau の操作の順序](https://help.tableau.com/current/pro/desktop/ja-jp/order_of_operations.htm)を把握しておくことも、読み込み時間の短縮に役立ちます。

ユーザーが作者として行う、最も重要なパフォーマンスに関する決定事項の一つは、最初のビューやストーリーすら作成していない、データの準備段階から始まります。作業中のデータをよく理解するための時間を取ってください。探すべき対象とデータの上手な処理方法のヒントについては、Tableau Desktop オンライン ヘルプの[データベース レベルでデータを把握する](https://help.tableau.com/current/pro/desktop/ja-jp/perf_data.htm)と[データのテストと抽出の使用](https://help.tableau.com/current/pro/desktop/ja-jp/perf_extracts.htm)を参照してください。