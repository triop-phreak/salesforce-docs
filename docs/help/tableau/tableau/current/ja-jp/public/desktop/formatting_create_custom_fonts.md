---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc6a98567b57acd82ee1b93894f412187eb045fcdd65a0134a5b69e1604a0714
title: カスタム フォントの使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8013795cb51a92b8618ec8afe6a2eda42c6d0ad1fa792d30b44ab46d949324b3
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# カスタム フォントの使用

Tableau では、視覚化で使用できるさまざまなフォントを提供しています。これには、既定の書体であるTableau も含まれます。ただし、提供されているもの以外のフォントを使用する場合もあります。たとえば、企業のブランドに固有のフォントを使用する場合もあります。

Tableau でカスタム フォントを使用するには、最初に Tableau を実行中のコンピューターにそのフォントをインストールする必要があります。これには Tableau Desktop や、Tableau Server にパブリッシュする場合は、Tableau Server を実行中のすべてのコンピューターが含まれます。

> [!IMPORTANT]
> 
> **重要**: Tableau Desktop で指定したフォントが Tableau Server のすべてのノードにインストールされていない場合、Tableau Server は代わりに既定のフォントを使用します。

Tableau Server がフォントを正しくレンダリングできるよう、フォントがほとんどのブラウザーにインストールされているフォントのリストに含まれていることを確認します。共通でインストールされているこれらのフォントは、"Web 対応" フォントと呼ばれます。詳細については、[ここ](https://www.cssfontstack.com/)で確認してください。

**注:** Tableau Server からワークブックをダウンロードする場合、カスタム フォントはワークブックとともにダウンロードされません。

フォントのインストールの詳細については、以下のリンクを参照してください。

- [Windows でフォントをインストールまたは削除するには](https://support.microsoft.com/ja-jp/kb/314960) (Microsoft ナレッジ ベース)
- [Mac の基本: フォント ブック](https://support.apple.com/ja-jp/HT201749) (Apple サポート)

フォントをインストールすると、Tableau Desktop の \[書式設定\] ペインに表示され、そこからワークブック、またはワークシート レベルでフォントを変更できます。詳細については、[ワークブック レベルで書式設定](https://help.tableau.com/current/public/desktop/ja-jp/formatting_workbook.htm)、[ワークシート レベルで書式設定](https://help.tableau.com/current/public/desktop/ja-jp/formatting_worksheet.htm)、および「[テキストと数値の書式設定](https://help.tableau.com/current/public/desktop/ja-jp/formatting_specific.htm)を参照してください。

## カスタム フォントのパブリッシュ

カスタム フォントを使用してワークブックを適切にパブリッシュする方法は、パブリッシュされたワークブックの作成者が操作方法を把握しているかどうかによって異なります。

<table style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/Font_Flow_2.png" alt="サーバー、デスクトップ、コネクタ、Tableau 間の接続を示す図。">
                                </p>
                            </td>
                            <td>
                                <h4>カスタム フォントの作業フローのパブリッシュ</h4>
                                <ol style="list-style-type: upper-alpha;">
                                    <li value="1">
                                        <p>ワークブックは <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> で作成されます。</p>
                                        <p><span class="uicontrol">または</span>
                                        </p>
                                    </li>
                                    <li value="2">
                                        <p>ワークブックは Web 作成を使用して作成されます。</p>
                                    </li>
                                </ol>
                                <p><span class="uicontrol">次に</span>
                                </p>
                                <ol style="list-style-type: upper-alpha;" start="3">
                                    <li value="3">
                                        <p>ワークブックは Tableau Server にパブリッシュされます。</p>
                                        <p><span class="uicontrol">または</span>
                                        </p>
                                    </li>
                                    <li value="4">
                                        <p>ワークブックは Tableau Cloud にパブリッシュされます。</p>
                                    </li>
                                </ol>
                            </td>
                        </tr>
                    </tbody>
                </table>

<table class="table--plain">
                    <tbody>
                        <tr>
                            <td>
                                <h4>IF</h4>
                            </td>
                            <td>
                                <h4>THEN</h4>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><span class="uicontrol">A</span>: ワークブックは <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> で作成されます。</p>
                            </td>
                            <td>
                                <p>PC にインストールされているフォントはすべてワークブックで使用できます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><span class="uicontrol">B</span>: ワークブックは Web 作成を使用して作成されます。</p>
                            </td>
                            <td>
                                <p>テキストの書式設定を行うときは、Tableau Server または Tableau Cloud にインストールされているフォントのみが機能します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><span class="uicontrol">C</span>: ワークブックは Tableau Server にパブリッシュされます。</p>
                            </td>
                            <td>
                                <p>任意のカスタム フォントをすべてのサーバー ノードにインストールする必要があります。</p>
                                <p>Tableau Server にフォントがインストールされていない場合は、パブリッシュ時にアンインストールするフォントが代わりのフォントに置き換えられます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><span class="uicontrol">D</span>: ワークブックは Tableau Cloud にパブリッシュされます。</p>
                            </td>
                            <td>
                                <p>Tableau Cloud でサポートされているフォントのみが表示されます。</p>
                                <p>ワークブック内でサポートされていないフォントは、パブリッシュ時に代わりのフォントに置き換えられます。サポートされるフォントのリストについては、<a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">ナレッジベース:「予想どおりのフォント表示がされない」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### パブリッシュされたワークブックのカスタム フォントに関するトラブルシューティング

ワークブックがパブリッシュされると、ビューアーに、PC にインストールされているカスタム フォントが必要となります。これが、フォントを Tableau フォントまたは Web 対応フォントに制限することがベスト プラクティスである理由です。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0">
                    <colgroup><col class="Column-Column1">
                    <col class="Column-Column1">
                    </colgroup><thead>
                        <tr class="Head-Header1">
                            <th class="HeadE-Column1-Header1">
                                <h3 is="heading-item" :level="3" id="問題">問題</h3>
                            </th>
                            <th class="HeadD-Column1-Header1">
                                <h3 is="heading-item" :level="3" id="実行可能なソリューション">実行可能なソリューション</h3>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">
                                <p>ビュー内には正確なフォントもあれば、そうでないフォントもあります。</p>
                            </td>
                            <td class="BodyD-Column1-Body1">ビューに多数のマークがある場合、サーバーではサーバー側でマークをレンダリングし、マークを静的イメージとして表示します。これにより、ビュー内で一部のフォントが他の部分と矛盾してしまう可能性があります。この問題を解決するには、ビューごとのマークの数を減らします。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">
                                <p>フォントの間隔は、ビューアーごとに異なって表示されます。</p>
                            </td>
                            <td class="BodyD-Column1-Body2">ビューアーの PC にカスタム フォントがインストールされていれば、そのフォントが正しく表示されます。ただし、レンダリングするフォントについては各ブラウザーで少しずつ異なる方法を使用しているため、ブラウザー間でフォントがわずかに異なって表示されることが予想されます。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyB-Column1-Body1">
                                <p>異なるフォントがビューアーに表示されます。</p>
                            </td>
                            <td class="BodyA-Column1-Body1">ビューアーの PC にカスタム フォントがインストールされていない場合、ワークブックでアンインストールされたフォントがブラウザーで選択した代わりのフォントに置き換えられます。</td>
                        </tr>
                    </tbody>
                </table>