---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e491516eeb6aa38e467f03b36e5f1ffe15113326c596c04832c0ab333b4ab120
title: ワークスペースの再編成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/environ_workspace_reorganize.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/environ_workspace_reorganize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 383f4deb1736cbbd7cf4621185dcc21e8a4d515790b8d46d99daff575f341056
description: Reorganize the Tableau workspace by rearranging cards and using Presentation Mode and Canvas Mode.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ワークスペースの再編成

各ワークシートには、さまざまなカード、シェルフ、凡例などが含まれています。ワークシートの配置を変更するには、カードを並べ替えるか、ワークスペースの特定の部分を非表示および表示にするか、あるいはプレゼンテーション モードまたはキャンバス モードを使用してビュー以外のすべてを非表示にします。

## カードの再配置

ワークシートには、シェルフ、凡例、その他のコントロールを含むいくつかのカードがあります。各カードは、カスタム ワークスペースを作成するために、再配置できます。カードを移動するには、カードの移動先のタイトル エリアにカーソルを合わせます。カーソルが移動記号 ![カーソル アイコンを移動します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/move_cursor.png) に変わったら、カードをクリックして新しい位置にドラッグします。ワークシート内でカードをドラッグすると、カードを配置できる位置が黒いバーでハイライトされます。

![セグメントに色が適用された積み重ね棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/rearrange3.png)

\[カードの表示/非表示\] ツールバー コントロールの \[カードのリセット\] を選択すると、ワークシート ウィンドウを既定の設定に戻すことができます。

## ワークスペースの構成要素の表示と非表示

ワークスペースでは、ほとんどすべての構成要素を表示または非表示にして、不要なカード、シェルフなどでワークシートが煩雑になるのを防ぐことができます。

- ツールバーまたはステータス バーを表示または非表示にするには、\[ウィンドウ\] を選択して、表示または非表示にする要素を選択します。
- 左側で、\[データ\] ペイン (ワークシート用)、\[ダッシュボード\] ペイン (ダッシュボード用)、または \[ダッシュボード\] ペインおよび \[シート\] ペイン (ストーリー用) のいずれかであるウィンドウを表示および非表示するには、ペインの右上隅にある\[最小化\] ボタン ![最小化ボタン](/tableau/current/ja-jp/public/desktop/ja-jp/Img/environ_workspace_reorganize_dwminimize.png) をクリックします。ペインが、ワークブックの左下隅に最小化されます。ペインを元に戻すには、同じボタンをもう一度クリックします。
- カードを表示または非表示にするには、ツールバーの \[カードの表示/非表示\] ![カードの表示/非表示アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/worksheet_windows.png) をクリックし、表示または非表示にするカードを選択します。

\[カードの表示/非表示\] ツールバー コントロールの \[カードのリセット\] を選択すると、ワークシート ウィンドウを既定の設定に戻すことができます。

## プレゼンテーション モード

Tableau を使用して結果を表示することもできます。各カードやシェルフを 1 つずつ非表示にする代わりに、プレゼンテーション モードに切り替えることができます。プレゼンテーション モードは、ビューおよび関連する凡例、フィルター カード、パラメーター コントロール、ワークシート タブを除くシート上のすべてを非表示にします。

- プレゼンテーション モードのオンとオフを切り替えるには、ツール バーのプレゼンテーション モード ![プレゼンテーションの表示アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pres_mode.png) ボタンをクリックするか、\[ウィンドウ\]、\[プレゼンテーション モード\] の順に選択します。

右下の角にあるプレゼンテーション モード コントロールを使用して、シートを移動することができます。各プレゼンテーション モード コントロールの説明は次のとおりです。

<table>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/filmstripicon_reader.png" alt="フィルムストリップのアイコン。">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フィルムストリップの表示 - シートをワークスペースの下部にサムネイルで表示します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/sheettab_reader.png" alt="タブの表示アイコン。">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">タブの表示 - シート タブをワークスペースの下部に表示します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/presentation_mode2.png" alt="左矢印と右矢印の三角形。 ">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">前/次のシート - ワークブック内の1シート前と次のシートを表示します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/presentation_mode3.png" alt="キャプチャ アイコン。">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">全画面の表示/終了 - ワークブックを画面全体に表示するかまたはウィンドウ内に表示するかを切り替えます。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/pres_mode.png" alt="プレゼンテーションの表示アイコン。">
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">プレゼンテーション モードの終了 - メニュー、ツールバー、[データ] ペインなどを含むワークスペース全体を表示するワークブックに戻ります。</td>
                        </tr>
                    </tbody>
                </table>

## キャンバス モード

Tableau Desktop バージョン 2026.3.1 以降、キャンバス モードでは、主要な作成コントロールを引き続き利用できる状態で、ビジュアル ワークスペースが拡張されます。キャンバス モードでは、メイン ツールバー (\[元に戻す\]、\[やり直し\]、\[プレゼンテーション モード\]、\[フォーカス\]、\[表示形式\]、\[Tableau Agent\] など)、\[データ ソース\] タブ、およびステータス バーが表示されたままになります。\[データ\] ペイン、\[行\] シェルフと \[列\] シェルフ、および \[マーク\]、\[フィルター\]、\[ページ\] の各カードは非表示になります。

キャンバス モードのオンとオフを切り替えるには、ツール バーのキャンバス モード アイコン ![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/canvas_mode_icon_24x24.png) をクリックするか、\[ウィンドウ\]、\[キャンバス モード\] の順に選択します。

キャンバス モードとプレゼンテーション モードの違い

  
|   | キャンバス モード | プレゼンテーション モード |
| --- | --- | --- |
| 保存済みの状態 | 保存されていません。ワークブックをもう一度開くとリセットされます。 | .twb ファイルに保存され、ワークブックを再度開くと復元されます。 |
| メイン ツール バー | 表示されたままにする | 非表示 |
| \[データ ソース\] タブとステータス バー | アクセス可能な状態を維持する | 非表示 |