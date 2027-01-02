---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5307b4758f5ed0f55682e6f8733a1c010affb174514c912d66b1efcece9c05ca
title: 地理的データのブレンド
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_customgeocode_ex_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_customgeocode_ex_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c2146dbf687d25318f13aa079172a37aaef4eed65c04683b47246de27ef6245
description: Example of blending geographic data to plot custom locations on a map.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 地理的データのブレンド

この例では、2 つの小さなサンプル データ ソースを使用して、Tableau で地理データをブレンドする方法について示します。地理データを定義するファイルの作成方法、2 つのデータ ソースのブレンド方法、2 つのデータ ソースを使用して下のマップ ビューを構築する方法については、このトピックの手順に従います。

以下の埋め込みビューは、世界各地の有名な劇場を示しており、別のデータ ソースとの地理的データをブレンドすることによって作成されました。各劇場の情報を表示するには、ビュー内のマークの上にマウスを移動します。このトピックの手順に従って進むには、以下のビューの \[ダウンロード\] をクリックし、\[Tableau ワークブック\] を選択します。これにより、Tableau Desktop でビューが開きます。

## ステップ 1: 地理データを定義するファイルを作成します

Tableau で自動的にジオコードが作成され地理情報を含むデータ ソースがある場合、最初の手順としては、その情報の緯度と経度の値を定義する 2 番目のデータ ソースを作成します。後で Tableau Desktop 内のこのファイルに接続し、元のデータ ソースとブレンドします。

次の情報を持つ 2 番目のデータ ソースを作成します。

- **\[地名\] 列**: この列は、マップ ビューにプロットするあらゆる地理情報を含み、通常は元のデータ内の地理に関する列名と一致します。たとえば、元のデータ ソースに \[番地\] という列がある場合、2 つ目のデータ ソースにも \[番地\] 列が必要です。この列のデータは、マップ ビューにプロットする番地をすべて含みます。
    
    列が元のデータ ソース内の地理に関する列名と一致しない場合、Tableau Desktop 内の 2 つのデータ ソース間の関係を編集する必要があります。詳細については、[ステップ 3](#Step3) を参照してください。
    
    最後に、この列はすでに Tableau 内にある **\[郡\]**、**\[市外局番\]**、または **\[CBSA/MSA\]** などの地理的役割の名前のいずれとも異なる必要があります。
    
    **注:** これらの列のデータは、文字列または数値にすることができます。ただし、場所が番号、特に先行ゼロを持つ番号の場合 (例、00501)、Tableau 内でフィールドのデータ型が \[文字列\] に設定されていることを確認してください。詳細については、[データ型](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_datatypes.htm)を参照してください。
- **\[緯度および経度\] 列**: これらの列の値は 10 進角にする必要があります (例: 47.651808、-122.356881)。

以下は、地理的な場所が含まれる元のデータ ソースと、それらの地理的な場所を定義する 2 番目のデータ ソースの例です。

<table>
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>元のデータ ソース</b>
                            </td>
                            <td><b>2 番目のデータ ソース</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/blend_geodata2.png" alt="劇場に関する表の一部。列見出しには、名前、推定座席数、所在地が含まれています。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/blend_geodata1.png" alt="所在地、緯度、経度の列ヘッダーを含む表の一部。">
                            </td>
                        </tr>
                    </tbody>
                </table>

## ステップ 2: データ ソースに接続する

1. 元のデータ ソースに接続します。
2. 地理的データを定義するデータ ソースへ接続します。
    
    ![名前、所在地、メジャー名のディメンションを表示するデータ ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blend_geodata3.png)

## ステップ 3: リレーションシップの編集

(オプション) 2 つのデータ ソースに同じ列名を共有している場合、フィールドをビューに追加するとデータは自動的にブレンドされます。ただし、地理データを定義するために作成したファイルの列名が、元のデータ ソースの地理データと異なる場合、\[リレーションシップの編集\] オプションを使用してこれらの 2 つのフィールドのリレーションシップを作成する必要があります。リレーションシップの編集方法の詳細については、[データのブレンド](https://help.tableau.com/current/public/desktop/ja-jp/multiple_connections.htm#step4relationships)を参照してください。

### ステップ 4: データをマップ ビュー上にプロットする

1. \[データ\] ペインで、地理的データを定義する 2 番目のデータ ソースを選択します。\[メジャー\] で、\[緯度\] フィールドに \[緯度\] の地理的役割を、\[経度\] フィールドに \[経度\] の地理的役割を割り当てます。詳細については、「[地理的役割の割り当て](https://help.tableau.com/current/public/desktop/ja-jp/maps_geographicroles.htm)」を参照してください。
    
    ![地理的役割をフィールドに割り当てます。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blend_geodata4.gif)
2. \[データ\] ペインで元のデータ ソースを選択し、地図上にプロットするフィールドを **\[マーク\]** カードの **\[詳細\]** にドラッグします。
    
    ![ディメンション フィールドを詳細にドラッグします。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blend_geodata5.gif)
    
    **注:** このフィールドは、データ型が文字列でディメンションのデータが入ります。フィールドのデータ型の変更方法の詳細については、[データ型](https://help.tableau.com/current/public/desktop/ja-jp/datafields_typesandroles_datatypes.htm)を参照してください。
3. \[データ\] ペインで 2 番目のデータ ソースを選択し、\[緯度\] と \[経度\] をダブルクリックしてからそれらを \[列\] および \[行\] シェルフに追加します。
    
    リンク アイコン ![赤みがかったオレンジ色のチェーン リンク アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blend_geodata8.png) は、\[番地\] フィールドが、元のデータ ソースの \[番地\] フィールドとブレンドされたことを示します。壊れたリンクのアイコン ![壊れた青いチェーン リンク アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blend_geodata9.png) は、\[番地\] フィールドが、元のデータ ソースの \[番地\] フィールドとブレンドされていないことを示します。
    
    ![データ ペインには、2 つのデータセット、ディメンション、およびフィルタリングと並べ替えのオプションが表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blend_geodata6.png)

ビューが完全になりました。各マークは、元のデータ ソースからの住所を表します。

![平均緯度と経度を示す青いマーカーが付いた世界地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/blend_geodata7.png)

## 関連項目

[データ ブレンドとカスタム ジオコーディング](https://help.tableau.com/current/public/desktop/ja-jp/maps_customgeocode_datablend.htm)