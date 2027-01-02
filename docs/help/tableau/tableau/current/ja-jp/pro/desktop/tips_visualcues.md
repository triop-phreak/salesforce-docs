---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c2af03dbd342d30f8212626fe364069a896db23ab80d46cd8011843254935b6
title: Tableau Desktop の視覚キューとアイコン
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/tips_visualcues.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/tips_visualcues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b998aea9afa15a8bb0c88c575e99da7b45338e9b750d21ee5d4806a4f01d32b
description: Understand the visual cues and icons used in Tableau Desktop.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau Desktop の視覚キューとアイコン

Tableau には、\[データ\] ペインに表示されるデータのタイプとデータ ビューの状態を評価するのに役立つ多数の視覚キューがあります。

## \[データ\] ペインのデータ ソース

次の表は、\[データ\] ペインにあるデータ ソースの種類の説明に使用される各アイコンについて説明しています。表の各アイコンは 2 つのインジケーターのいずれかで修飾できます。

- 青色のチェック マークは、データ ソースがワークブック内のプライマリ データ ソースであることを示します。![使用中のアイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/symbol_datasource_inuse.png)
- オレンジ色のチェック マークは、データ ソースがワークブック内のセカンダリ データ ソースであることを示します。![使用中のアイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/symbol_datasource_secondary.png)

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>視覚キュー</td>
                            <td>説明</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_relational1.png" alt="ワークブックが、元のデータを参照している抽出に接続されます。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_relational2.png" alt="ワークブックが、元のデータを参照している抽出に接続されます。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_relational3.png" alt="ワークブックが、元のデータを参照している抽出に接続されます。">
                            </td>
                            <td>ワークブックがリレーショナル データ ソースまたはファイルに直接接続されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_2.png" alt="ワークブックが、元のデータを参照している抽出に接続されます。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_1.png" alt="ワークブックが、元のデータを参照している抽出に接続されます。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_3.png" alt="ワークブックが、元のデータを参照している抽出に接続されます。">
                            </td>
                            <td>ワークブックが、元のデータを参照している抽出に接続されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_cube2.png" alt="ワークブックがキューブ (多次元) データ ソースに接続されます">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_cube1.png" alt="ワークブックがキューブ (多次元) データ ソースに接続されます">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_cube3.png" alt="ワークブックがキューブ (多次元) データ ソースに接続されます">
                            </td>
                            <td>ワークブックがキューブ (多次元) データ ソースに接続されます。Tableau では、Windows のみでキューブ データ ソースをサポートしています。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/datasource-excel-namedrange_25x25.png" style="width: 25;height: 25;" alt="ワークブックが Excel テーブル、サブテーブル、または名前付き範囲に接続されていることを示すアイコン。">
                            </td>
                            <td>ブックは Excel テーブル、サブテーブル、または名前付き範囲に接続されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datasource_4.png" alt="ワークブックが Tableau Server にパブリッシュされたデータ ソースに接続されます。">
                            </td>
                            <td>ワークブックが Tableau Server にパブリッシュされたデータ ソースに接続されます。</td>
                        </tr>
                    </tbody>
                </table>

## \[データ\] ペインのフィールド

次の表は、\[データ\] ペインに表示される各アイコンについて説明しています。

- 青色のアイコンは、フィールドが不連続であることを示します。![テキスト値または文字列値。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/symbol_text_row.png)
- 緑色のアイコンは、フィールドが連続していることを示します。![数値。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/symbol_number.png)
- 等号 (=) が前に付いているアイコンは、フィールドがユーザー定義の計算であるか、別のフィールドのコピーであることを示します。![テキスト値または文字列値。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/symbol_text_copy.png)

フィールド タイプの詳細については、[ディメンションとメジャー、青と緑](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles.htm)を参照してください。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>視覚キュー</td>
                            <td>フィールドの説明</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_text_row.png" style="text-align: center;" alt="テキスト値または文字列値。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_text_copy.png" style="text-align: center;" alt="テキスト値または文字列値。">
                            </td>
                            <td>テキスト値または文字列値。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_number.png" style="text-align: center;" alt="数値。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_number_copy.png" style="text-align: center;" alt="数値。">
                            </td>
                            <td>数値。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_date.png" alt="日付値アイコン。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_date_copy.png" alt="日付値アイコン。">
                            </td>
                            <td>日付値。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_datetime.png" alt="日付値と時刻値。">
                            </td>
                            <td>日付値と時刻値。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_bool.png" style="text-align: center;" alt="True のブール値アイコン。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_boolean_copy.png" alt="False のブール値アイコン。">
                            </td>
                            <td>ブール値 (true または false)。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/geoicon.png" style="text-align: center;" alt="フィールドに地理的役割が適用されていることを示す地球儀アイコン。">
                            </td>
                            <td>地理的データ。このアイコンは、フィールドに地理的な役割が割り当てられていることも示します。これらのフィールドは、マップ ビューを作成する際に使用します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/maps.htm" class="xref">Tableau のマップおよび地理的データの分析</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/geoicon3.png" alt="地理計算を示す紙のアイコンが付いた地球儀アイコン。">
                            </td>
                            <td>カスタム ジオコーディング ファイルからの地理的データ。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/custom_geocoding.htm" class="xref">Tableau が認識しない場所をジオコーディングし、マップ上にプロットする</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/icon_imagerole.png" title="イメージの役割" alt="">
                            </td>
                            <td>イメーの役割に設定された URL。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/image_role.htm" class="xref">Web 画像をワークシートに動的に追加する</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_calculatedmember_cube.png" alt="サーバーで定義されている計算。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_servercalc.png" style="text-align: center;" alt="データベースで定義されている計算。">
                            </td>
                            <td>データ ソースによって定義された計算。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_group_schema.png" style="text-align: center;" alt="ユーザー定義セット">
                            </td>
                            <td>ユーザー定義セット。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/sortgroup_sets_create.htm" target="_blank" class="xref">セットの作成</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/server_groups.png" style="text-align: center;" alt="データ ソース グループ アイコン。">
                            </td>
                            <td>サーバーの名前付きセット。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_set_action.png" alt="アクションの結果として自動的に作成されたセット。">
                            </td>
                            <td>アクションの結果として自動的に作成されたセット。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/actions.htm" class="xref">アクション</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/user_filter.png" style="text-align: center;" alt="ユーザー フィルター アイコン。">
                            </td>
                            <td>パブリッシュされたコンテンツ向けのユーザー フィルター。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/publish_userfilters.htm" class="xref">データ行レベルでのアクセスの制限</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_numeric_bin.png" style="text-align: center;" alt="数値ビン。">
                            </td>
                            <td>数値ビン。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/calculations_bins.htm" class="xref">連続メジャーから連続の bin を作成する</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_adhoc_group.png" style="text-align: center;" alt="添付ファイル アイコン。">
                            </td>
                            <td>グループ。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/sortgroup_groups.htm" class="xref">データのグループ化によりデータエラーの修正またはディメンション メンバーを組み合わせる</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/icon_cluster_group.png" style="text-align: center;" alt="スキーマ クラスター グループ アイコン。">
                            </td>
                            <td>クラスター グループ。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/clustering.htm" class="xref">データ内のクラスターを見つける</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_relational_hierarchy.png" alt="リレーショナル階層。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_relational_hierarchy_copy.png" alt="リレーショナル階層。">
                            </td>
                            <td>リレーショナル階層。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/qs_hierarchies.htm" target="_blank" class="xref">階層の作成</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_levels_hierarchy.png" style="text-align: center;" alt="多次元階層内のレベル。">
                            </td>
                            <td>多次元階層内のレベル。5 を超えるレベルは、数値なしで表示されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_folder.png" alt="1 つ以上のフィールドが含まれるフォルダーです。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_folder_copy.png" alt="フォルダー アイコン。">
                            </td>
                            <td>1 つ以上のフィールドが含まれるフォルダーです。フォルダーは、[データ] ペインのフィールドを整理するのに使用されます。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/datafields_dwfeatures.htm#Organize" class="xref">データ ペインの整理</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_cube_attribute.png" style="text-align: center;" alt="キューブ (多次元) データ ソースの属性。">
                            </td>
                            <td>キューブ (多次元) データ ソースの属性。Tableau では、Windows のみでキューブ データ ソースをサポートしています。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_sca.png" style="text-align: center;" alt="キューブ (多次元) データ ソースの変動属性。">
                            </td>
                            <td>キューブ (多次元) データ ソースの変動属性。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/icon_blendinglink.png" alt="ブレンド リンク アイコン。">
                            </td>
                            <td>このフィールドは、データ ブレンド用のアクティブ リンクです。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/multiple_connections.htm#primarysecondary" class="xref">データのブレンド</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/icon_blendinglinkbroken.png" alt="ブレンド リンクの壊れたアイコン。">
                            </td>
                            <td>このフィールドは、データ ブレンドに使用される可能性のあるリンクです。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/multiple_connections.htm#primarysecondary" class="xref">データのブレンド</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/mfr_icon_unrelated.png" title="関連なし" alt="">
                            </td>
                            <td>このフィールドは関連なしです。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_multiple_base_tables.htm" class="xref">マルチファクト関係データ モデルについて</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/MFR_icon_related.png" title="関連のあるアイコン" alt="">
                            </td>
                            <td>フィールドはつなぎ合わせフィールドです。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_multiple_base_tables.htm" class="xref">マルチファクト関係データ モデルについて</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/mfr_icon_hidden.png" title="非表示フィールドのアイコン" alt="">
                            </td>
                            <td>フィールドは非表示です。クリックするとフィールドが再表示されます。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/datafields_dwfeatures.htm#HideUnhide" class="xref">フィールドの表示または非表示</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

## シェルフのフィールド

シェルフに配置されたフィールドでは、アイコン、色、テキスト スタイルの組み合わせが視覚キューとして使用されます。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>視覚キュー</td>
                            <td>説明</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_dimension.png" style="text-align: center;" alt="ディメンション フィールド。">
                            </td>
                            <td>シェルフの青色のフィールドは不連続フィールドを示します。ほとんどの場合、シェルフにディメンションを追加すると青色のフィールドで表示されます。青色のフィールドは不連続フィールドで、有限数の値を含みます。青色のフィールドをシェルフに追加すると、ヘッダーが作成されます。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/view_parts.htm#Headers" class="xref">ヘッダー</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_measure.png" style="text-align: center;" alt="「売上合計」というラベルの付いたメジャーの例。">
                            </td>
                            <td>シェルフの緑色のフィールドは連続フィールドを示します。ほとんどの場合、シェルフにメジャーを追加すると緑色のフィールドで表示さえれます。緑色のフィールドは連続フィールドで、有限数の値を含みます。緑色のフィールドをシェルフに追加すると、軸が作成されます。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/view_parts.htm#Axes" class="xref">軸</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/sort_icon.png" style="text-align: center;" alt="ピル上の並べ替えアイコン。">
                            </td>
                            <td>並べ替えアイコンは、計算による並べ替え順序または手動の並べ替え順序が適用されるフィールドであることを示します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/sortgroup_sorting_computed_howto.htm" target="_blank" class="xref">視覚化内でのデータの並べ替え</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_calc.png" style="text-align: center;" alt="計算フィールド">
                            </td>
                            <td>シグマ アイコンは、スライス フィルターが多次元 (キューブ) データ ソースにあることを示します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/filtering_calculation.htm" class="xref">スライス フィルターの作成</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_group.png" style="text-align: center;" alt="フィールド グループ。">
                            </td>
                            <td>ベン図形アイコンはセットを示します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/sortgroup_sets_create.htm" target="_blank" class="xref">セットの作成</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_unrelated.png" title="関連のないフィールドのアイコン" alt="">
                            </td>
                            <td>関連のないアイコンは、フィールドが Viz 内の少なくとも 1 つの他のフィールドと関連がないことを示します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_multiple_base_tables.htm#indicators" class="xref">フィールド レベルの関連性指標</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_related.png" title="関連のあるフィールドのアイコン" alt="">
                            </td>
                            <td>関連ありアイコンは、ディメンションが関連のないフィールドをつなぎ合わせていることを示します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/datasource_mfr_multiple_base_tables.htm#indicators" class="xref">フィールド レベルの関連性指標</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_groupfilter.png" style="text-align: center;" alt="フィールド グループ フィルター。">
                            </td>
                            <td>斜体で表示されるフィールド名は、アクションによってフィルターが生成および制御されたことを示します。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_context.png" style="text-align: center;" alt="企業セグメントのフィールド ピル">
                            </td>
                            <td>[フィルター] シェルフにある灰色のフィールドはコンテキスト フィルターを示します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/filtering_context.htm" class="xref">コンテキスト フィルターの使用</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_tablecalc.png" style="text-align: center;" alt="フィールドが表計算であることを示すデルタ アイコンを含むフィールドの例。">
                            </td>
                            <td>デルタ アイコンはフィールドが表計算であることを示します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/calculations_tablecalculations.htm" class="xref">表計算での値の変換</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/tips_drill_down.png" style="text-align: center;" alt="「国」というラベルの付いたドロップダウン ボタンと、「州」というラベルの付いた「追加」ボタン。">
                            </td>
                            <td>プラス記号とマイナス記号は、フィールドが、ドリル ダウンまたはロール アップできる階層の一部である場合に表示されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_forecast.png" alt="メジャー フィールド。">
                            </td>
                            <td>矢印アイコンは、予測がフィールドで表示されていることを示します。このアイコンは、実際の値と予測値を区別するのに使用する自動フィールドである [予測インジケーター] フィールドでも使用されます。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/forecasting.htm" class="xref">予測</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_secondary.png" alt="データ ソースがワークブック内のセカンダリ データ ソースであることを示すオレンジ色のチェック マークとともに、「売上合計」というラベルが付いたセカンダリ メジャーの例。">
                            </td>
                            <td>オレンジ色のチェック マークが付いたデータ ソース シリンダーは、フィールドがセカンダリ データ ソースからのものであることを示します。<a href="https://help.tableau.com/current/pro/desktop/ja-jp/multiple_connections.htm" class="xref">データのブレンド</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_specific_wrksheet.png" alt="特定のワークシートに割り当てられたフィールドの例。">
                            </td>
                            <td>フィルターが、特定のワークシートに割り当てられます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_all_wrksheets_same_data.png" alt="「セグメント」というラベルの付いた青いボタン。">
                            </td>
                            <td>フィルターが、同じデータ ソースを持つすべてのワークシートに割り当てられます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/field_incompatible.png" alt="互換性のないフィールドは、黄色の三角形の中に感嘆符で示されます。">
                            </td>
                            <td>フィールドにビュー内の 1 つ以上の別のフィールドとの互換性がありません。</td>
                        </tr>
                    </tbody>
                </table>

## \[マーク\] カード上のフィールド

\[マーク\] カード上に配置されているフィールドでは、ビュー内に表示される方法を説明するために特定のアイコンを使用します。詳細については、[ビュー内のマークの表示を制限する](https://help.tableau.com/current/pro/desktop/ja-jp/viewparts_marks_markproperties.htm)を参照してください。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>視覚キュー</td>
                            <td>説明</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_marks_color.png" alt="色の書式が適用されたマーク。">
                            </td>
                            <td>フィールドは [マーク] カードの [色] に適用されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_marks_size.png" alt="サイズの書式が適用されたマーク。">
                            </td>
                            <td>フィールドは [マーク] カードの [サイズ] に適用されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_marks_text.png" alt="テキストが適用されたマーク。">
                            </td>
                            <td>フィールドは [マーク] カードの [ラベル] に適用されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_marks_shape.png" alt="図形マーク タイプが適用されたマーク。">
                            </td>
                            <td>フィールドは [マーク] カードの [形状] に適用されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_marks_detail.png" alt="詳細が適用されたマーク。">
                            </td>
                            <td>フィールドは [マーク] カードの [詳細] に適用されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_marks_tooltip.png" alt="ツールヒントが適用されたマーク。">
                            </td>
                            <td>フィールドは [マーク] カードの [ツールヒント] に適用されます。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_marks_path.png" alt="パス マーク タイプが適用されたマーク。">
                            </td>
                            <td>フィールドは [マーク] カードの [パス] に適用されます。[パス] は、[マーク] ドロップダウン メニューから線または多角形のマーク タイプを選択した場合にのみ利用できます。</td>
                        </tr>
                    </tbody>
                </table>

## ダッシュボードおよびワークシート ペインのシート

次の表は、ストーリーにおけるシートの種類の説明に使用される各アイコンについて説明しています。青色のチェック マークは、1 つまたは複数のストーリー ポイントでシートが使用されていることを示します。![チェックマーク アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/symbol_check_7x7.png)

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>視覚キュー</td>
                            <td>説明</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_wksheet.png" alt="ワークシート アイコン。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_wksheet_check.png" alt="ワークシートは使用中です。">
                            </td>
                            <td>シートはワークシートです。</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_dashboard.png" alt="ダッシュボード アイコン。">
                                <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_dashboard_check.png" alt="このシートはダッシュボードのアイコンです。">
                            </td>
                            <td>シートはダッシュボードです。</td>
                        </tr>
                    </tbody>
                </table>

## 計算エディターのフィールド

計算エディター内のテキストは色分けされています。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>視覚キュー</td>
                            <td>説明</td>
                        </tr>
                        <tr>
                            <td style="color: #f18a3d;">[フィールド名]</td>
                            <td>オレンジ色のテキスト。フィールドはディメンション、メジャー、またはセットです。</td>
                        </tr>
                        <tr>
                            <td style="color: #936EB0;">[パラメーター].[パラメーター名]</td>
                            <td>
                                <p>紫色のテキスト。フィールドはパラメーターです。</p>
                                <p>パラメーターが別のフィールドと同じ名前を持つ場合、Tableau ではあいまいさを避けるためにプレフィックス [パラメーター] が追加されます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="color: #f18a3d;">[データ ソース].[フィールド名]</td>
                            <td>オレンジ色のテキスト。フィールドはセカンダリ データ ソースからのものです。データ ソース名がプレフィックスとして追加されます。</td>
                        </tr>
                        <tr>
                            <td style="color: #1274CA;">青()</td>
                            <td>青いテキスト。計算<a href="https://help.tableau.com/current/pro/desktop/ja-jp/functions_operators.htm">関数</a>。</td>
                        </tr>
                    </tbody>
                </table>