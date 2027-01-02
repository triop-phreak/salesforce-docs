---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f7031590484c21adf0d03c99264cb67b84ca5c39c95418db0128e6ae81c8b79
title: ハイライト アクション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a144bd116185afbee33576dc8555fd178153158fb53bdbe2c65d355bfe54ea70
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ハイライト アクション

ハイライト アクションにより、特定のマークに色を付け、他のすべてのマークを薄く表示して、興味のあるマークに注意を喚起することができます。さまざまなツールを使用してビュー内のマークをハイライトできます。たとえば、ハイライトするマークを手動で選択、色の凡例を使用して関連するマークを選択、ハイライターを使用してコンテキスト内のマークを検索、または詳細なハイライト アクションを作成することができます。

次の表は、ビュー、ダッシュボード、ストーリーでのマークのハイライトに使用できるさまざまな方法を示しています。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">ハイライト方法</th>
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">利点</th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1">ハイライトを使用する場面</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/ja-jp/inspectdata_pan_zoom.htm#Select" class="xref">マークの選択</a>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>マークのグループを手動で選択してビューでハイライトを行います。</li>
                                    <li>
                                        <p>選択内容はワークブックに保存されます。</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>選択したマークを手動でハイライトし、それ以外を薄く表示する場合。</li>
                                    <li>
                                        <p>小規模のドメインまたは少量のデータのビューに適しています。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">凡例</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>1 方向および双方向ハイライトをサポートします。</li>
                                    <li>
                                        <p>色、サイズ、形状でのハイライト。</p>
                                    </li>
                                    <li>
                                        <p>ワークブックやシートのハイライト アクションは、ツール バーから無効または有効にすることができます。</p>
                                    </li>
                                    <li>
                                        <p>選択項目はワークブックに保存され、パブリッシュ時にダッシュボードやストーリーに含めることができます。</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>ビュー内で選択メンバーに焦点を当て、それ以外のメンバーを暗くする場合。</li>
                                    <li>
                                        <p>凡例のみ、またはビューの凡例を使用してハイライトする場合。</p>
                                    </li>
                                    <li>
                                        <p>小規模のドメインまたは少量のデータのビューに適しています。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ハイライター</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <ul>
                                    <li>キーワードを使用するか、ドロップダウン リストから選択してビューのデータ ポイントを検索します。</li>
                                    <li>
                                        <p>他のデータ ポイントのコンテキストを保持しながらマークをハイライトします。</p>
                                    </li>
                                    <li>
                                        <p>参照元データを更新すると、値は自動的に更新されます。</p>
                                    </li>
                                    <li>
                                        <p>ワークシートに追加されたハイライターは、ダッシュボードやストーリーにも表示されます。</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <ul>
                                    <li>ビューに含まれる不連続フィールドのマーク、またはマークのグループをハイライトする場合。</li>
                                    <li>
                                        <p>瞬時にハイライトして、アドホック比較を実行する場合。</p>
                                    </li>
                                    <li>
                                        <p>大規模なドメインおよび大量のデータに適しています。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">アクション (<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> のみ)</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <ul>
                                    <li>定義する条件に基づいてデータをハイライトします。</li>
                                    <li>
                                        <p>ハイライト操作を適用するソースおよびターゲット シートを指定します。</p>
                                    </li>
                                    <li>
                                        <p>ハイライトに使用するフィールドを指定します。</p>
                                    </li>
                                    <li>
                                        <p>1 回のクリックで実行するさまざまな種類の操作を指定できます (フィルターとハイライトなど)。</p>
                                    </li>
                                </ul>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <ul>
                                    <li>ダッシュボード内でインタラクティブな探索を構築する場合。</li>
                                    <li>
                                        <p>特定のフィールドを使用してダッシュボード内のデータ ポイントをハイライトする場合。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## このセクションの他の記事