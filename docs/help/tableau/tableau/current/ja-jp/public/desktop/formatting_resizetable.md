---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a907abf4b364b84e98aa7201b3ea390940b5c439e4a4c63390dfd08072b4073
title: 表とセルのサイズ変更
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 988a4d772105af25590af3d856ef739405c9c1809aaac16286e30e697dc3349d
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 表とセルのサイズ変更

表を構成する行、列、およびセルのサイズを変更できます。表のサイズを変更する方法は、ビューのタイプや、サイズを変更する表要素によって適切な方法が異なります。

## コマンドを使用して行と列をサイズ変更する

1. Tableau Desktop のワークシートから、\[書式設定\] > \[セルのサイズ\] の順に選択します。  
    Tableau Cloud または Tableau Server のワークシートから、\[Fit (自動調整)\] メニューを展開し、\[セルのサイズ\] を選択します。  
    ![Web フィット オプションのメニュー。](https://help.tableau.com/current/public/desktop/ja-jp/Resources/Images/Formatting_web_fit_menu.png "展開した [Fit (自動調整)] メニューにセルのサイズのオプションが表示されます。")
2. \[より高い\]、\[より短い\]、\[より広い\]、または \[より狭い\] コマンドを選択します。これらのコマンドをすぐに適用するには、[行や列のサイズを変更するためのショートカット (Tableau Desktop)](https://help.tableau.com/current/public/desktop/ja-jp/shortcut.htm#Shortcuts_rows_columns)を参照してください。

たとえば下のビューでは、\[より広い\] と \[より高い\] のコマンドを使用してビューをより見やすくしています。

![地域と四半期ごとにセグメント化された売上データを表示する表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/cellsize1.png)

**注:**指定されたフィールドのすべてのメンバーが同じ幅と高さになっています。個々のフィールド メンバーのサイズを変更することはできません。

## 行と列の手動のサイズ変更

行ヘッダー、列ヘッダーまたは軸について幅と高さを手動でサイズ変更するには

1. ヘッダーまたは軸の縦または横の枠線の上にカーソルを置きます。
2. サイズ変更カーソル ![水平ドラッグ アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/symbol_horizdrag.png) が表示されたら、枠線をクリックして上下左右にドラッグします。

![境界線を右または左にドラッグして列のサイズを手動で変更する方法を示す図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/format_manual1.png)

**注**: Web 編集では、データが多すぎるテーブルにはサイズ変更カーソルが表示されません。これを回避して列のサイズを調整するには、データをフィルターし (右クリックして 1 つの値のみを保持するなど)、必要に応じて列のサイズを変更してから、フィルターを削除します。

## 表全体のサイズ変更

\[セルのサイズ\] メニューで \[Bigger (大きく)\] または \[Smaller (小さく)\] を選択することで、テーブル全体のサイズを拡大または縮小することができます。たとえば、下の図のような表示で列の幅と行の高さを大きくするには、\[セルのサイズ\] > \[Bigger (大きく)\] の順に選択します。このオプションにより、ペインの幅と高さの両方が視覚的に適切な方法で大きくなります。表のサイズを変更すると、行ヘッダーのサイズは横方向に増加します。

## セルのサイズ変更

Tableau で作成できる表には、その基本要素としてセルがあります。テキスト テーブルのセルは一般的なものです。セルは行と列の交点であり、テキストが表示されます。

ただし、作成するビューによっては、セルを指定できない場合や、散布図のように有用ではない場合があります。

ディメンションが \[行\] および \[列\] シェルフの内部フィールドである場合、セルを操作してデータ ビューを拡張すると便利です。この場合、\[書式設定\] > \[セルのサイズ\] メニューで次の 2 つのショートカットを選択できます。

- 四角形セル – セルのアスペクト比が 1:1 になるようにビューを調整します。これにより、ヒートマップに役立つ四角形のセルになります。
- テキスト セル – セルのアスペクト比が 3:1 になるようにビューを調整します。これはテキスト テーブルに役立ちます。

たとえば、次のテキスト テーブルには、四角形セルとテキスト セルが適用されてるのがわかります。テキスト セルにより、セルのアスペクト比が強制的に 3:1 になり、読みやすいコンパクトな表になります。

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>四角形セル</b>
                            </td>
                            <td><b>テキスト セル</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/cellsize4.png" alt="セグメント別およびオーダー年別の売上を表示する表。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/cellsize6.png" alt="さまざまなセグメントと年にわたる売上データを表示する表。">
                            </td>
                        </tr>
                    </tbody>
                </table>

以下のヒート マップは、\[書式設定\] > \[セルのサイズ\] メニューの \[四角形セル\] を選択して変更しています。これにより、セルのアスペクト比が 1:1 になり、分析しやすいコンパクトな表になります。また、\[マーク\] カード上の \[サイズ\] スライダーを使用して、各マークのサイズを調整することもできます。

![2012 年から 2015 年までのセグメントと四半期にわたる売上を表示するヒートマップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/cellsize5.png)

セルのサイズを変更したら、Ctrl+B と Ctrl+Shift+B を使用して表のサイズを増減できますが、セルのアスペクト比は維持されます。Mac では、Command-B と Shift-Command-B を使用します。