---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96c7a125698decabc5f95ea4756821788d66f85cd36ae19c314c6ffb19d81c99
title: ダッシュボードの再ブランド化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6e81abc13a8875531efb1a95a2d846e3c2022b45e34f17add2cc66c78293e40
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ダッシュボードの再ブランド化

Tableau Desktop では、ビジュアライゼーションが最初から見栄えよく表示されるよう、ビジュアル表現のベストプラクティスが既定の書式設定に組み込まれています。ただし、ダッシュボードの書式設定を変更する場合があります (たとえば、組織のブランドに合わせるなど)。

この記事では、"Citywide Bike Share (市内自転車シェア)" という架空の組織に対すダッシュボードの再ブランド化プロセスを通じて説明します。ブランドの色にはターコイズ、オレンジ、および灰色が、フォントには Century Gothic が含まれます。全体的に軽く、洗練された外観になり、すべてが自転車に関する内容になりました。

<table style="width: 100%;">
                    <tbody>
                        <tr>
                            <th style="text-align: left;">前</th>
                            <th style="text-align: left;">後</th>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/formatting_rebrand_before.png" alt="シカゴの自転車シェアリング利用者の行動を示す地図、棒グラフ、折れ線グラフ。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/formatting_rebrand_after.png" alt="主目盛りと副目盛りを編集するためのダイアログ ボックス。">
                            </td>
                        </tr>
                    </tbody>
                </table>

## タイトルのフォントおよびフォント色を変更する

通常、フォントや色は組織のブランドの重要な部分です。ダッシュボード内のすべてのタイトルを素早く、大規模に変更する最も速い方法は、ワークブック レベルでそれらを変更することです。書式設定に使用できる最大のコンテナーは、ワークブックです。

1. \[書式設定\] > \[ワークブック\] をクリックします。
2. \[ワークブックの書式設定\] ペインの \[フォント\] で変更を加えます。
    
    ここでは、フォントを Century Gothic、フォント色をターコイズに変更しています。ワークブックのすべてのタイトルを変更するよう選択されていますが、個別のタイトルの外観も変更できます。
    
    ![シカゴの自転車シェアリング利用者の行動を示す、書式が再設定された地図、棒グラフ、折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand1.png)
    
    使用するフォントが Tableau 内に既定で存在しない場合は、追加できます。詳細については、「[カスタム フォントの使用](https://help.tableau.com/current/public/desktop/ja-jp/formatting_create_custom_fonts.htm)」を参照してください。

## マークのカラーを変更する

マークはビュー内のデータを表します。この再ブランディング シナリオでは、マークはバイクの共有場所を示します。組織のブランドを対象ユーザーに伝える別の方法として、マークの色の変更があります。特定のタイプのマークでは、ハロー (マーク周辺の色付きリング) を追加および書式設定できます。

1. ダッシュボードのビューに移動し、ビューのショートカット メニューから \[シートに移動\] をクリックします。
2. ビューで、\[マーク\] カードの \[色\] をクリックします。
3. 新しい色を選択します。
    
    ここでは、"Chicago Ride Share (シカゴ ライド シェア)" マップのマークを灰色、ターコイズのハローを使用するように変更しています。
    
    ![シカゴの自転車シェアリング利用者の行動を示す、書式が再設定された地図、棒グラフ、折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand2.png)
4. ダッシュボードの各ビューで上記の手順を繰り返します。

希望する色を使用できない場合、独自のカスタム パレットを作成できます。詳細については、[カスタム カラー パレットの作成](https://help.tableau.com/current/public/desktop/ja-jp/formatting_create_custom_colors.htm)を参照してください。たとえば、カスタム分岐パレットで作成された棒グラフの色を変更しました。

![シカゴの自転車シェアリング利用者の行動を示す、書式が再設定された地図、棒グラフ、折れ線グラフ。分岐色のダイアログ ボックスが表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand3.png)

フォントとマークの色を少し変えただけで、ダッシュボードのブランドはすでに形成されています。

![シカゴの自転車シェアリング利用者の行動を示す、書式が再設定された地図、棒グラフ、折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand4.png)

## ツールヒントのカスタマイズ

ツールヒントは、マウスでマークをポイントすると表示されます。ほとんどのビューでは、既定でツールヒントが表示されます。ブランドを強化し、より優れたストーリーを伝える優れた方法があります。

マップのツールヒントは、既定で次のようになります:

![異なる配色を適用して書式が再設定された地図とツールヒント。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand6.png)

1. ビューのワークシートに移動して、\[ワークシート\] > \[ツールヒント\] をクリックします。
2. ツールヒントに必要な詳細が表示されていることを確認します。フォント、順序、テキスト、配置および色を変更できます。
    
    この再ブランディング シナリオでは、ユーザーが最も関心を持つ内容を素早く見つけることができるよう、ツールヒントに表示されるアイテムの数を減らしています。また、いくつかのアイテムのテキストを変更し、ブランドに適した、コントラストとなる色として、オレンジを追加しました。
    
    ![異なる形式で書式設定された 2 つの \[ツールヒントの編集\] ダイアログ ボックス。](Img/formatting_rebrand5.png)
    
    マップ ツールヒントは、次のように表示されます:
    
    ![異なる配色を適用して書式が再設定された地図とツールヒント。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand7.png)

## イメージまたはロゴの追加

独自のイメージを追加して、組織のブランドをワークブックに加えることもできます。たとえば、既定のダッシュボード タイトルを表示する代わりに、ロゴをインポートしてダッシュボードの上部で使用することができます。

タイトルを削除してイメージを追加するには:

1. \[ダッシュボード\] ペインで、左下隅にある \[ダッシュボードのタイトルを表示\] チェック ボックスをオフにして、ダッシュボードのタイトルの表示を停止します。
    
    ![ダッシュボードのタイトルを表示するオプションがオフになっているオブジェクト ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand10.png)
2. ロゴを表示するエリアまで \[イメージ\] オブジェクトをドラッグします。また、他のダッシュボード オブジェクトを調節したり、削除する必要があります。
    
    ![画像をダッシュボードにドラッグします。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand13.gif)  
    画像をクリックして再生する。
    
    最終的な再ブランディングされたワークブックは、次のようになります。
    
    ![シカゴの自転車シェアリング利用者の行動を示す、書式が再設定された地図、棒グラフ、折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/formatting_rebrand14.png)