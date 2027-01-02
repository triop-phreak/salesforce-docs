---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d0bb051a70e8df5ff6130a9e010abb5c22a10e6dd41920807368f9707d4c4c9
title: マップの認識されない場所
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/custom_geocoding.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/custom_geocoding.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92f2d8462a2eb6f9efffd4fe05e9ad0f9729146b0b416e348f42018373fb73d3
description: Geocode locations Tableau doesn't recognize by importing custom latitude and longitude data.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau が認識しない場所をジオコーディングし、マップ上にプロットする

番地など Tableau がマッピングできない場所がある場合は、それらの場所をカスタム ジオコーディングすることができます。カスタム ジオコーディングとは、Tableau が正確にそれらをプロットできるように緯度と経度の座標を場所に割り当てることです。また、それを使用することで、Tableau でマップ ビューを作成する際に使用できる地理的役割を作成できます。

たとえば、データに国、都道府県/州、地名番地のデータが含まれている場合、Tableau Desktop はデータを国と都道府県/州レベルでジオコーディングしますが、地名番地のデータまでは認識しません。この場合、地名番地のデータに対してカスタムの地理的役割を作成することで、Tableau のマップ ビューにそのデータをプロットすることができます。

以下の手順では、データをカスタム ジオコーディングする方法について説明します。

**はじめる前に**:データのカスタム ジオコードには注意が必要です。開始する前に、[地理的役割の割り当て](https://help.tableau.com/current/public/desktop/ja-jp/maps_geographicroles.htm)トピックを読み、Tableau が認識する地理的役割とデータ型を学習することをお勧めします。

## ステップ 1: 位置データが入った CSV ファイルを作成する

データのカスタム ジオコーディングの最初の手順は、CSV ファイルを作成して Tableau にインポートすることです。このファイルの内容は、Tableau に[既存の地理的階層を拡張する](#AddHierarchy)か、[新しい地理的役割を追加する](#ExtendRole)か、または[新しい階層を追加する](#AddRole)かによって異なります。

ただし、以下はすべてのカスタム ジオコーディング ファイルに適用されます。

- .csv ファイルには \[緯度\] および \[経度\] 列を含める必要があります。
- 追加する緯度と経度の値は実数でなければなりません。これらの値を指定する場合、少なくとも小数点以下 1 桁を含める必要があります。

#### 既存の役割の拡張

Tableau のビルトインの地理的役割には階層があり、データに関連する場所を含むように拡張できます。たとえば、既存の階層である "国" > "都道府県/州" には、データのすべての州は含まれない場合があります。このレベルは、他の州を含むように拡張できます。

このタイプのジオコーディング用のインポート ファイルには、拡張するレベルより上の各階層レベルが含まれている必要があります。たとえば、都道府県/州の地理的役割を拡張 (データを追加) する場合、既存の都道府県/州の階層には、国と都道府県/州の列とともに緯度と経度の列があります。

![イングランド、スコットランド、ウェールズ、北アイルランドの緯度と経度の座標を示す表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/extending_1.0.png)

インポート ファイルでは、列の名前が地理的役割を定義します。既存の役割を拡張するときは、列名が、拡張する階層内の既存の地理的役割に一致する必要があります。これにより新しい場所が適切な役割および階層に追加されます。

インポート ファイルでの階層の整理方法の詳細については、以下の表を参照してください。

<table style="margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビルトイン階層</th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1">.csv ファイルに含める列 (左から右の順)</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name)</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)</p>
                                <p>緯度</p>
                                <p>経度</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">国 (名前)、都道府県/州</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)</p>
                                <p>都道府県/州</p>
                                <p>緯度</p>
                                <p>経度</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">国 (名前)、都道府県/州、市区町村</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)</p>
                                <p>都道府県/州</p>
                                <p>市区町村</p>
                                <p>緯度</p>
                                <p>経度</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">国 (名前)、都道府県/州、郡</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)</p>
                                <p>都道府県/州</p>
                                <p>郡</p>
                                <p>緯度</p>
                                <p>経度</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">国 (名前)、郵便番号</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)</p>
                                <p>郵便番号</p>
                                <p>緯度</p>
                                <p>経度</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), Area Code</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)</p>
                                <p>市外局番</p>
                                <p>緯度</p>
                                <p>経度</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Country (Name), CBSA</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>Country (Name)</p>
                                <p>CBSA</p>
                                <p>緯度</p>
                                <p>経度</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

Country (Name) の列だけでなく、オプションで次の列を含めることもできます:2 文字の国コード (ISO 3166-1)、3 文字の国コード (ISO 3166-1)、および国 (FIPS 10)。これらの列を含める場合は、この列を順不同で Country (Name) 列の右側にする必要があります。

**注:** 階層内の最上位レベルは国であり、大陸など、より上のレベルを含めるように拡張することはできません。

#### 新しい役割の追加

Tableau の既存の地理的階層に新しい地理的役割を追加するには、親役割と共に新しい役割が含まれるようにインポート ファイルを書式設定します。

既存の階層に新しい役割を追加する場合、それらの役割のインポート ファイルには、既存階層の各レベルの列が含まれる必要があります。各地理的階層に含める列の詳細については、「既存の役割の拡張」セクションの[「ビルトイン階層テーブル」](#BuiltIn)を参照してください。

以下のテーブルは、北米のクレーター衝突の場所を含んだインポート ファイルの例です。以下のファイルをインポートすると、地理的役割であるクレーター名が既存の国 (名前)、都道府県/州の階層に追加されます。国の列名が既存の "国 (名前)" の地理的役割に一致していることに注意してください。

![10 個のクレーターの名前、それらが位置する米国の州またはカナダの州、緯度と経度の座標、および国をリストアップした表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/add_new_roles.png)

インポート ファイルを作成したら、コンピューターのフォルダーにコンマ区切り (.csv) ファイル (Mac の場合は、Windows コンマ区切り) として保存します。

## ステップ 2: カスタム ジオコーディング ファイルを Tableau Desktop にインポートする

カスタム ジオコーディングを使用して .csv ファイルを作成したら、そのファイルを Tableau にインポートできます。

1. Tableau Desktop を開き、新しいワークシートまたは既存のワークシートへ移動します。
2. \[マップ\] > \[ジオコーディング\] > \[カスタム ジオコーディングのインポート\] の順に選択します。
3. \[カスタム ジオコーディングのインポート\] ダイアログ ボックスで、テキスト フィールドの右にあるボタンをクリックし、インポート ファイルを保存するフォルダーを参照します。フォルダー内のすべてのファイルが Tableau にインポートされます。

![コンピューターからファイルをインポートするオプションを備えたカスタム ジオコーディングのインポート ダイアログ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_geocoding6.png)

5. \[インポート\] をクリックします。

カスタム ジオコーディング データがワークブックにインポートされ、新しい地理的役割が使用できるようになります。

#### Tableau ではカスタム ジオコーディング データはどこに保存されますか。

カスタム ジオコーディングをインポートすると、データは Tableau リポジトリ内のローカル データ フォルダーに保存されます。カスタム ジオコーディングをインポートするには、Tableau リポジトリがローカル ハード ドライブ上にある必要があります。その後、カスタム ジオコーディングはすべてのワークブックで使用できるようになります。

カスタム ジオコーディング ファイルをローカル コンピュータの別々のフォルダーに保存します。異なる一連のカスタム ジオコーディング ファイルがある場合は、各ファイルをそのフォルダー名で保存します。

Tableau リポジトリに保存されているカスタム ジオコーディングを削除するには、\[マップ\] > \[ジオコーディング\] > \[カスタム ジオコーディングの削除\] の順にクリックします。この操作を行ってもジオコーディングはパッケージド ワークブックから削除されませんが、マイ Tableau リポジトリのローカル データ フォルダーにあるカスタム ジオコーディングが削除されます。

#### ワークブックを保存すると、カスタム ジオコーディング データはどうなりますか。

ワークブックをパッケージドワークブックとして保存する場合、カスタム ジオコーディング データがワークブックと共にパッケージ化されます。パッケージドワークブックを開く場合、そのワークブックのカスタム ジオコーディングをその Tableau リポジトリにインポートできます。

注:新しいカスタム ジオコーディング ファイルをインポートすると、以前 Tableau にインポートしたカスタムの地理的役割がすべて置き換わります。

## ステップ 3: フィールドに地理的役割を割り当てる

カスタム ジオコーディングをワークブックにインポートすると、カスタムの地理的役割が使用できるようになります。次の手順では、データ ソース内のフィールドにこれらの地理的役割を割り当てます。

たとえば、北米のクレーター衝突の緯度と経度の座標を表示する新しい地理的役割を追加する場合、クレーターの名前を示すデータ ソース内のフィールドに地理的役割を割り当てることで、そのビューを使用してマップ ビューを作成します。クレーター衝突はマップ ビューの正しい場所に配置されます。

フィールドにカスタムの地理的役割を割り当てるには、\[データ\] ペインでフィールドの横にあるデータ型アイコンをクリックし、**\[地理的役割\]** を選択します。次に、リストからカスタムの地理的役割を選択します。

![2 つのコンテキスト メニューがある表。最初のメニューは「地理的役割」というラベルが付いていて、「なし」のオプションが選択されています。2 番目のメニューは「クレーター名」というラベルが付いていて、「なし」、「空港」、「市外局番 (米国)」などのオプションがあります。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/add_new_roles2.png)

これで、カスタムの地理的役割を使用してマップ ビューの構築を開始できます。マップ ビューの構築方法の詳細については、[Tableau でのマッピングの概念](https://help.tableau.com/current/public/desktop/ja-jp/maps_build.htm)を参照してください。

## 関連項目

[データ ブレンドとカスタム ジオコーディング](https://help.tableau.com/current/public/desktop/ja-jp/maps_customgeocode_datablend.htm)

[地理的データのブレンド](https://help.tableau.com/current/public/desktop/ja-jp/maps_customgeocode_ex_datablend.htm)