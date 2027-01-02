---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c9afa286bfac5299038568e354cee890782ffae6350d1311f51076c530a858c
title: 予測エラーの解決
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/forecast_resolve_errors.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/forecast_resolve_errors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 845d9f5174e73fc68945f0f24eef73c9fd759ab599c097bfa73145d60bc4d8fd
description: Resolve forecasting errors caused by too much or too little data.
products:
  - Tableau Desktop
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# 予測エラーの解決

Tableau がビューの予測を提供できない場合は、通常、ビューで日付値を変更することによって問題を解決できます ([日付レベルの変更](https://help.tableau.com/current/public/desktop/ja-jp/dates_levels.htm)を参照してください)。

予測エラーは、時系列の集計レベル (月、週など) が予測対象データにとって細かすぎるか、粗すぎる場合に発生します。これにより、次で説明している "過剰データ" または「または "データ不足" エラーの原因となります。日付の集計を行うと、予測機能が過剰な量のデータをメジャーから抽出しようとする、"過剰 NULL" 状況が生じる可能性があります。たとえば、売上データの参照元の詳細レベルが月単位である場合に、週ごとの集計を行うと、大量の NULL 値が生じる可能性があります。

また、ビューの集計と (\[予測オプション\] ダイアログ ボックスの \[集計基準\] フィールドを使用して) 予測に指定した集計の間に互換性がない場合にも問題が発生します。Tableau は、予測集計の詳細レベルがビューの集計のそれより低い場合に予測を作成できますが、高い場合には予測を作成できません。予測集計の詳細レベルの方が高い場合でも、Tableau が使用することのできる厳格な階層がなければ、2 つの値の間に互換性があることにはなりません (たとえば、四半期は 3 か月に均等に分割できますが、月を週に均等に分割することはできません)。このような状況を回避するには、\[集計基準\] を \[自動\] に設定します。

次のリストは、Tableau で無効な予測から発生する可能性のあるエラーと、その解決方法に関するアドバイスを示しています。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>エラー メッセージ</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>解決のヒント</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">連続日付をビュー内の日付フィールドから生成することはできません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>予測機能には、連続して解釈できる日付フィールドが必要です。日付フィールドが明示的に連続していない場合は、そこに含まれている日付レベルのいずれかが "年" でなければなりません。</p>
                                <p>このエラーが返されるのは、ビュー内に日付がない場合、ビュー内の日付が階層全体を形成していない場合 (たとえば、日付に年と日が含まれているが、月は含まれていない場合)、または、ビュー内の日付がサポートされていない階層 (たとえば、年、週、日) を形成している場合です。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">予測するには、時系列が短すぎます。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>ビュー内の時系列を展開して、含める日付値の数を増やします。</p>
                                <p>このエラーが返されるのは、予測を誤った方向に導く可能性のある信頼できない期間や末尾の一部分を切り捨てた後で、データ ポイントの数が 3 個以下になった場合です。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">NULL 日付値を含む時系列の予測は計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">日付フィールドをフィルターするか、詳細レベルの低い日付を使用する (たとえば、月から四半期に切り替える) ことによって、ビュー内の日付フィールドから NULL 値を排除します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">複数の異なる日付フィールドがビューに含まれている場合は、予測を計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは、ビューに複数のデータ フィールドがある場合に返されます。たとえば、注文日と出荷日の両方が同じビューにある場合、予測することはできません。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[予測オプション] で選択されている [集計基準] の値は視覚化に対応していません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>ビュー内の日付は、[予測オプション] ダイアログ ボックスの <span class="uicontrol">[集計基準]</span> の値と互換性がなければなりません。たとえば、<span class="uicontrol">[集計基準]</span> が "週" に設定され、ビュー内の日付が "月" に設定されている場合は、このエラーが発生します。</p>
                                <p>2 つの日付の互換性が保たれるように一方の日付を変更するか、<span class="uicontrol">[集計基準]</span> を "自動" に設定します。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">欠落値が多すぎるため、予測を計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>このエラーは、ペインのデータ全体の 40% 以上が欠落している場合に返されます。</p>
                                <p>[予測オプション] ダイアログ ボックスの <span class="uicontrol">[欠落値をゼロで埋める]</span> を選択しても、このエラーは解決されません。ディメンションを削除するか、「週」から「月」など日付レベルを変更することで、高い詳細レベルにデータを集計します。</p>
                                <p>そうしない場合は、ソース データを変更するか、別のソースからのデータを使用する必要があります。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">予測するメジャーがありません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このエラーは、予測できるメジャーがビュー内に存在しない場合に返されます。予測メジャーは、[行] シェルフと [列] シェルフのいずれか、またはマーク カードに配置されていなければなりません。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">予測するメジャーは数値でなければなりません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">メジャーの中には、数値として解釈できないために予測できないものがあります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ディメンションの予測は計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">予測する値は、ディメンションではなくメジャーでなければなりません。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">予測を計算するデータが多すぎます。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">予測は、クエリからの結果セットが長過ぎる場合は実行できません。制限は、約 10,000 行です。予測を修正するには、より高いレベル (たとえば、週の代わりに月) で時系列の値を集計するか、データをフィルターします。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">過剰な数の行、列、または色にデータが分かれているため、予測を計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">一部のディメンションをフィルターまたは削除することによって、ビューを簡素化してエラーを解決します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューに表計算が含まれているため、予測を計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">表計算が含まれていないバージョンのビューを作成します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[フィルター] シェルフにメジャーがあるため、予測を計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">[フィルター] シェルフからメジャーを削除します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">[メジャーの集計]</span> が選択されていないため、予測を計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">[メジャーの集計]</span> は [分析] メニューのオプションです。<a href="https://help.tableau.com/current/public/desktop/ja-jp/calculations_aggregation.htm" class="xref">Tableau でのデータ集計</a>および<a href="https://help.tableau.com/current/public/desktop/ja-jp/calculations_aggregation.htm#DisAggData" class="xref">データの非集計方法</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューに割合計算が含まれているため、予測を計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">[パーセンテージ]</span> は [分析] メニューのオプションです。<a href="https://help.tableau.com/current/public/desktop/ja-jp/calculations_percentages_options.htm" class="xref">Tableau での割合の計算</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[総計] または [小計] が有効になっていないため、予測を計算できません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">これらのオプションは、[分析] メニューの <span class="uicontrol">[合計]</span> コマンドを使用して制御します。<a href="https://help.tableau.com/current/public/desktop/ja-jp/calculations_totals_grandtotal_turnon.htm" class="xref">ビジュアライゼーションでの合計の表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">予測するメジャーに 0 以下の値が 1 つ以上あるため、乗算モデルで計算することはできません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">傾向セットおよび季節性セットを使用したカスタム モデルを<span class="uicontrol">乗算</span>に作成しました。この値を変更するか、予測モデルを <span class="uicontrol">[自動]</span> に設定してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">数値が不安定であるため、乗算した傾向および加算した季節を使用したモデルを使用することはできません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">構成したカスタム モデルには、メッセージが説明しているエラーが含まれています。カスタム モデルの設定を変更するか、予測モデルを <span class="uicontrol">[自動]</span> に設定してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">時系列が短すぎるため、季節性モデルを計算することはできません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>ビュー内の時系列を展開して、含める日付値の数を増やします。</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">一部のデータが残りのデータと比較して極めてゼロに近いため、選択した乗算モデルを計算することはできません。</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">構成したカスタム モデルには、メッセージが説明しているエラーが含まれています。カスタム モデルの設定を変更するか、予測モデルを <span class="uicontrol">[自動]</span> に設定してください。</td>
                        </tr>
                    </tbody>
                </table>