---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7aada425c29219e4d7d2f803ef02f76bc759a2f37f3632d260e4f172fe4d0b36
title: 支援技術を使用した Viz の作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/ja-jp/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7758d70d421e594372cbb16e5dca910160374f3d06e2840388f615f3a8d11429
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[メイン コンテンツに進む](#main-content)

# 支援技術を使用した Viz の作成

Tableau 2026.1 以降、Tableau Cloud および Tableau Public でキーボードのみを使用してビジュアライゼーションを作成および編集できます。このキーボードのみの機能により、ユーザーはマウスなしでコンテンツを作成でき、スクリーン リーダーのユーザーやキーボード ナビゲーションを好むユーザーに一貫したエクスペリエンスを提供します。Tableau では、操作中にアナウンスが表示され、インターフェイスのどの部分にフォーカスがあるかを把握できます。

## キーボードを使用してビューを構築する

標準的なキーボード ストロークを使用して、\[データ\] ペイン内を移動したり、ビジュアライゼーションにフィールドを追加したり、シェルフ上のアイテムを再配置したりできます。

### \[データ\] ペインからワークシートにフィールドを追加します。

1. Tab キーを使用して、フォーカスを \[データ\] ペインに移動します。
2. \[↑\] キーと \[↓\] キーを使用して、フィールドのリストを移動します。
3. フィールドを選択または選択解除するには、スペースバーを押します。フィールドを選択してコンテキスト メニューを開くには、Enter キーを押します。

コンテキスト メニューを使用すると、ビジュアライゼーション上の意図した場所にフィールドを正確に配置できます。

1. コンテキスト メニューから \[追加先\] を選択します。
2. 矢印キーを使用して、 フィールド を配置する場所を選択します。各場所を矢印キーで移動すると、\[列\] シェルフや \[ページ\] カードなどのターゲット エリアにオレンジ色のフォーカス インジケーターが表示されます。
3. Spacebar を押して、指定した場所にアイテムをドロップします。Tableau によってフィールドがビューに追加され、ビジュアライゼーションがただちに更新されます。

フィールドを指定した場所にドロップすると、フォーカスは \[データ\] ペインに戻ります。

アクションをキャンセルする場合や、何も選択せずにコンテキスト メニューを閉じる場合は、Esc キーを押します。これにより、フォーカスが \[データ\] ペインのフィールドに戻ります。

キーボードを使用して \[表示形式\] パネルを操作し、ビジュアライゼーションを作成することもできます。表示形式を使用してビューを構築する方法の詳細については、「[表示形式を使用してビューを開始する](https://help.tableau.com/current/pro/desktop/ja-jp/buildauto_showme.htm)」を参照してください。

### フィルターとマーク カードのオプションを設定する

フィールドを \[フィルター\] カードまたは \[マーク\] カードにドロップする場合、さらにいくつかのステップを完了する必要があります。

#### フィルター:

1. フィールドを \[フィルター\] カードにドラッグ アンド ドロップします。\[フィルター構成\] ダイアログが開きます。
2. Tab キーを使用して、\[フィルター\] ダイアログのセクション (\[全般\] や \[条件\] など) 間を移動します。
3. Enter キーを押して、セクションまたはオプションのリストを開きます。
4. 矢印 キーを使用して、使用可能なオプションを移動します。
5. Enter キーをもう一度押して、フィルターする項目を選択します。
6. フィルターを構成したら、目的のアクション ボタン (\[リセット\]、\[適用\]、\[キャンセル\]、\[OK\] など) に到達するまで Tab キーを押します。
7. Enter キーを押して選択を確定します。フィルターが保存され、ダイアログは自動的に閉じます。

#### マーク カードについて:

1. 目的のフィールドを \[マーク\] カードにドロップします。
2. 矢印キーを使用して、エンコードする特定のビジュアル プロパティ (色、サイズ、ラベルなど) を選択します。
3. スペースバー を押して、そのエンコード ボックスにフィールドを配置します。

##### \[マーク\] カード上の既存のフィールドの設定を行うには:

1. 関連するカードまたはフィールドにフォーカスがあることを確認してから Enter キーを押し、コンテキスト メニューを開いてその他の視覚化オプションを表示します。
2. Tab キーを使用して メニュー内のさまざまな設定を移動します (たとえば、\[色\] カードで \[色の編集\]、\[不透明度\]、\[枠線\]、\[ハロー\] 間を移動します)。
3. 設定がフォーカスされている状態で、矢印キーを使用して値を調整します。たとえば、\[不透明度\] にフォーカスがある状態で、左矢印キーまたは下矢印キーを使用して不透明度を下げ、右矢印キーまたは上矢印キーを使用して上げます。

### キーボードを使用して、ビジュアライゼーションのフィールドを操作します。

ビジュアライゼーションに配置されたフィールドは、多くの場合「ピル」と呼ばれます。それらを別の場所に移動したり、別の場所にコピーしたり、ビジュアライゼーションから削除したりできますが、キーボード操作は若干異なります。

1. Tab キーを使用してワークシート内を移動し、操作するピルにフォーカスします。
2. Enter キーを押して、ピルのコンテキスト メニューを開きます。
3. 矢印キーを使用して次のアクション (\[移動先\]や\[コピー先\]など) に移動し、Enter キーをもう一度押します。
4. ピルを移動またはコピーする場合は、矢印キーを使用して、ピルを配置する場所を選択します。矢印キーで位置を移動すると、ターゲット領域にオレンジ色のフォーカス インジケーターが表示されます。
5. スペースバーを押して、アイテムを新しい場所に移動またはコピーします。
6. ビジュアライゼーションからピルを削除する場合は、 矢印 キーを使用して 削除に移動し、 Enter キーを押します。

焦点は変わりません。たとえば、ピルを \[行\] シェルフにコピーした場合でも、フォーカスは \[行\] シェルフに残ります。

## オーサリングのキーボード コントロール

### ビジュアライゼーション作成のキーストローク

これらのキーボード コントロールを使用すると、マウスなしでビジュアライゼーションを構築できます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">アクション</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">キーストローク</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジュアライゼーション要素内を前方にフォーカス移動します</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">タブ</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジュアライゼーション要素間でフォーカスを後ろに移動します</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Shift + Tab</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <p>コンテキスト メニューを選択して開きます。</p>
                                <p>カードの展開または折りたたみ</p>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter </span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">コンテキスト メニューを開く</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">[Enter] </span>または <span class="uicontrol">[Shift] + [F10]</span></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">スキーマ内の項目を選択または選択解除します。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">スペースバー</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ピルを左に移動</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+左矢印キー</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ピルを右へ移動</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + 右矢印キー</span>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">アクションをキャンセルして、最後の場所に戻る。</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span>
                            </td>
                        </tr>
                    </tbody>
                </table>

### ドラッグ アンド ドロップのキーストローク

これらのキーボード コントロールを使用すると、マウスを使わずにアイテムをドラッグ アンド ドロップできます。

 
| アクション | キーストローク |
| --- | --- |
| ドラッグ アンド ドロップ モードに切り替える | コンテキスト メニューから宛先 (例: \[列\]) で Enter キーを押します |
| 進む | 右矢印 または 下矢印 |
| 後方へ移動 | 左矢印 または 上矢印 |
| アイテムをドロップ | スペースバー |
| キャンセル | Esc |

### チュートリアル: 3 つのステップでキーボードを使用してワークシートにフィールドを追加する

**ステップ 1:** \[データ\] ペインで 矢印 キーを使用してフィールドに移動し、Enter キーを押してフィールドを選択し、コンテキスト メニューを開きます。  
![\[ジャンル\] というディメンションが選択されている Tableau の \[データ\] ペイン。](Img/accessible_authoring_step1.png)  

**ステップ 2:**矢印キーを使用してオプションを移動し、Enter キーを押します。たとえば、選択項目を \[追加先\] に移動して Enter キーを押します。  
  
![\[ジャンル\] が選択された Tableau の \[データ\] ペイン。ジャンルのコンテキスト メニューが開かれ、\[シート (自動)\] にフォーカスがあります。](Img/accessible_authoring_step2.png)

**ステップ 3**: 矢印キーを使用して、フィールドの目的の場所 (シート (自動)など) に移動し、Enter キーを押します。  
  
![Tableau ワークスペースでは、手順に従って Viz を作成した後、テーブルが作成されるようになりました。](/tableau/current/ja-jp/online/ja-jp/Img/accessible_authoring_step3.png)

Tableau は、データ型と現在のビューに基づいて、フィールドを最も論理的な場所にドロップし、Viz を自動的に作成します。

## キーボードを使用してダッシュボードを構築する

ダッシュボードでワークシートを追加および削除したり、ダッシュボード内を移動したり、ダッシュボードのコンテキスト メニューにアクセスしたりできます。すべて一般的なキーボード操作で実行できます。

### ダッシュボードでキーボード フォーカスが機能するしくみ

Tab と Shift+Tab でダッシュボードのメイン領域間を読み取り順に移動します。

1. ツールバー
2. 左側のペイン (データ ペイン、アナリティクス ペイン、またはダッシュボード ペイン)
3. ダッシュボード キャンバス、またはワークシート上のシェルフとマーク カード
4. シート タブ

各メイン領域は、Tab キーを 1 回押したときの移動先となります。領域内にフォーカスが移動したら、矢印キーを使用して、ツールバー ボタンなどのオプション間を移動できます。Enter キーまたはスペース バーを押すと、ハイライトされたオプションが有効化または選択され、Esc キーを押すと前のナビゲーション レベルに戻ります。

### ダッシュボードでゾーンを選択および探索する

ダッシュボード内のシート、フィルター、凡例、コンテナーなどの各アイテムはゾーンです。ゾーン コントロールは、ゾーンを選択した後にのみ表示されます。

1. Tab キーを押して、フォーカスをゾーンに移動します。ゾーンにはレイアウト順に移動し、コンテナーにはその内部のアイテムより先に移動します。
2. ゾーンを選択するには、スペースバーを押します。ゾーン メニュー ボタンとドラッグ ハンドルが表示されます。
3. Tab キーを押して、ゾーンからそのドラッグ ハンドルに移動し、その後ゾーン メニュー ボタンに移動します。ゾーン メニュー ボタン間を移動するには、矢印キーを使用します。
4. Enter キーを押してゾーンに移動し、フィルター コントロールなどのコンテンツを操作します。コンテンツ内を移動するには、矢印キーを使用します。
5. ゾーンのコンテンツから移動するには、Esc を押します。もう一度 Esc キーを押すと、ゾーンの選択が解除されます。
6. ゾーンからゾーンのコンテキスト メニューを開くには、Ctrl+Enter キーを押します。

### ダッシュボードにシートまたはオブジェクトを追加する

1. 左側のペインで、矢印キーを使用してシートまたはダッシュボード オブジェクトに移動し、Enter キーを押してメニューを開きます。
2. 上矢印キーと下矢印キーを使用して \[追加先\] に移動して選択し、Enter キーを押します。
3. 配置先を選択します。
    
    \[ダッシュボード (自動)\] では、Tableau の自動配置によってアイテムが配置されます。
    
    \[ダッシュボードのタイル ゾーン\] では、選択した特定の配置先にワークシートが配置されます。
4. 特定の配置先を選択した場合は、矢印キーを使って、ドロップ可能な位置間を移動します。左または上の矢印キーで後方に移動し、右または下の矢印キーで前方に移動します。移動はループせず、開始位置または終了位置に到達すると Tableau でアラートが表示されます。
5. スペースバーまたは Enter を押してドロップするか、Esc を押してキャンセルします。

移動すると、Tableau が各位置を読み上げます (例: 「B3 から C5」)。垂直コンテナー内。売上チャートの左側。利益テーブルの上」。位置は、ダッシュボード上に配置された 26 × 26 のグリッドのセルです。ドロップ後、Tableau は、「二重軸用の出荷モード フィルター コントロールが追加されました」など、追加された関連する凡例やコントロールを読み上げます。

ドロップまたはキャンセルすると、フォーカスはドラッグ元のアイテムまたは移動したアイテムに戻ります。

### ダッシュボード作成のキーストローク

 
| アクション | キーストローク |
| --- | --- |
| 地域、ゾーン、ドラッグ ハンドル、ゾーン メニュー間の移動 | タブまたは Shift+Tab |
| ゾーンを選択または選択解除し、フォーカスされているボタンを有効にする | スペースバー |
| ゾーン コンテンツに移動し、フォーカスされているボタンを有効にする | Enter |
| ゾーン コンテンツを終了し、ゾーンを選択解除する | Esc |
| ゾーン コンテンツ内またはゾーン メニュー ボタン間を移動する | 矢印キー |
| ゾーンのコンテキスト メニューを開く | Ctrl + Enter |

### チュートリアル: 3 つのステップでキーボードを使用してダッシュボードにワークシートを追加する

**ステップ 1:** \[データ\] ペインで矢印キーを使用してワークシートに移動し、Enter キーを押してワークシートを選択し、コンテキスト メニューを開きます。  
  
![シートのコンテキスト メニューが表示されているダッシュボード インターフェイス。](/tableau/current/ja-jp/online/ja-jp/Img/dashboard_auth_step1_489x314.png)

**ステップ 2**: 矢印キーを使用して \[追加先\] に移動し、Enter キーを押します。  
  
![展開された自動およびタイル ゾーンの配置オプションを表示するダッシュボード インターフェイス。](/tableau/current/ja-jp/online/ja-jp/Img/dashboard_auth_step2_489x288.png)

**ステップ 3**: 矢印キーを使用して、配置先 (ダッシュボード (自動)など) を選択し、Enter キーを押します。  
  
![ワークシートが表示されたダッシュボード。](/tableau/current/ja-jp/online/ja-jp/Img/dashboard_auth_step3_494x339.png)

Tableau は、ワークシートをダッシュボードに自動的に追加し、最も論理的な場所にドロップします。