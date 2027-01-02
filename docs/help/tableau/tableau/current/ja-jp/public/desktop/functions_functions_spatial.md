---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 551568d26214c774ae34df46bcf1751d065b1933dde5ac13f8faae83de3c056f
title: 空間関数
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/functions_functions_spatial.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_spatial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3dce17c09533bbf52b3e3988f78d0689fbf040cfd666fdab35943dadb036f473
description: Reference for spatial functions such as BUFFER, DISTANCE, and INTERSECTS.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 空間関数

空間関数を使用すると、高度な空間分析を実行し、テキスト ファイルやスプレッドシートなど他の形式のデータを含む空間ファイルを組み合わせることができます。たとえば、市議会の地区の空間ファイルと、窪みが報告された緯度と経度の座標を含むテキスト ファイルがあるとします。データ ソースの作成時に空間計算を使用してこれらのファイルを結合し、どの地区で窪みの修復に最も時間がかかるかを分析することができます。

起点 - 終点マップの 2 つのデータ ポイントを接続する線を作成することもできます。たとえば、通勤者の移動の開始場所と終了場所を示す公共交通機関データに関するスプレッドシートがあるとします。この場合、空間計算を使用して、通勤者が通っている経路を確認することができます。

## Tableau で利用可能な空間関数

### AREA

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>AREA(Spatial Polygon, 'units')</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>数値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td><code>&lt;spatial polygon&gt;</code> の総表面積を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>対応している単位名 (計算では <code>'miles'</code> のように引用符で囲む必要があります):</p><ul><li><i>メートル</i>: meters、metres、m</li><li><i>キロメートル</i>: kilometers、kilometres、km</li><li><i>マイル</i>: miles、mi</li><li><i>フィート</i>: feet、ft</li></ul><p></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### BUFFER

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>BUFFER(Spatial point, distance, 'units')</code>
                                <p><code>BUFFER(Spatial linestring, distance, 'units')</code>
                                </p>
                                <p><code>BUFFER(Spatial polygon, distance, 'units')</code>
                                </p>
                                <ul>
                                    <li><i>メートル</i>: meters、metres、m</li>
                                    <li><i>キロメートル</i>: kilometers、kilometres、km</li>
                                    <li><i>マイル</i>: miles、mi</li>
                                    <li><i>フィート</i>: feet、ft</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p>空間ポイントの場合、半径が <code>&lt;distance&gt;</code> と <code>&lt;unit&gt;</code> の値で決まる、<code>&lt;spatial point&gt;</code> を中心とする多角形の形状を返します。</p>
                                <p>ラインストリングの場合、ラインストリングから半径距離内のすべての点を含めることによって形成される多角形を計算します。</p>
                                <p>ポリゴンの場合、指定された各ポリゴンのインセット(負の距離)またはアウトセット(正の距離)のポリゴンを計算します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>対応している単位名 (計算では <code>'miles'</code> のように引用符で囲む必要があります):</p>
                                <ul>
                                    <li><i>メートル</i>: meters、metres、m</li>
                                    <li><i>キロメートル</i>: kilometers、kilometres、km</li>
                                    <li><i>マイル</i>: miles、mi</li>
                                    <li><i>フィート</i>: feet、ft</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DIFFERENCE(Spatial, Spatial)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>空間ポリゴン</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>2 番目の引数のすべての領域が、重複する領域内の最初の引数から切り取られたときに残る領域の部分を計算します。重複しない領域内の 2 番目の引数の領域を切り捨てます。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>空間ポイントやラインではなく、空間ポリゴンとマルチポリゴンがサポートされます。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DISTANCE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>数値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;unit&gt;</code> で 2 つのポイント間の距離を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>対応している単位名 (計算では <code>'miles'</code> のように引用符で囲む必要があります):</p>
                                <ul>
                                    <li><i>メートル</i>: meters、metres、m</li>
                                    <li><i>キロメートル</i>: kilometers、kilometres、km</li>
                                    <li><i>マイル</i>: miles、mi</li>
                                    <li><i>フィート</i>: feet、ft</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>データベースの制限</td>
                            <td>この関数はライブ接続でのみ作成することができますが、データ ソースが抽出に変換された場合も引き続き機能します。</td>
                        </tr>
                    </tbody>
                </table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>出力</td><td>多角形</td></tr><tr><td>定義</td><td>最初の引数の領域と重複する 2 番目の引数の領域の部分を計算して返します。</td></tr><tr><td>例</td><td><tt>INTERSECTION (Spatial Polygon1, Spatial Polygon2)</tt></td></tr><tr><td>注</td><td>空間ポイントやラインではなく、空間ポリゴンとマルチポリゴンがサポートされます。</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>構文</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>出力</td><td>ブール値</td></tr><tr><td>定義</td><td>2 つのジオメトリが空間で重なっているかどうかを示す True または False を返します。</td></tr><tr><td>注</td><td>サポートされている組み合わせ: ポイント/ポリゴン、ライン/ポリゴン、およびポリゴン/ポリゴン</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>LENGTH(geometry, 'units')</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>数値</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>指定された <code>&lt;units&gt;</code> を使用して、<code>&lt;geometry&gt;</code> 内の 1 つまたは複数のライン ストリングの測地パスの長さを返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>ジオメトリ引数にライン ストリングがない場合、他の要素は許可されますが、結果は <code>&lt;NaN&gt;</code> になります。</td>
                        </tr>
                    </tbody>
                </table>

### MAKELINE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ (線)</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>2 点間に線のマークを生成します</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>出発地と目的地のマップを作成するのに役立ちます。</td>
                        </tr>
                    </tbody>
                </table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>MAKEPOINT(latitude, longitude, [SRID])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ (点)</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>
                                <p><code>&lt;latitude&gt;</code> 列および <code>&lt;longitude&gt;</code> 列のデータを、空間オブジェクトに変換します。</p>
                                <p>オプションの <code>&lt;SRID&gt;</code> 引数を追加すると、入力として他の投影地理座標を使用できます。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p><code>MAKEPOINT</code> では、自動的に生成された緯度と経度のフィールドを使用できません。データ ソースには座標がネイティブに含まれている必要があります。</p>
                                <p><code>SRID</code> は、<a href="https://epsg.io/" target="_blank">ESPG 参照系コード</a>を使用して座標系を指定する空間参照識別子です。<code>SRID</code> を指定しない場合は WGS84 が使用され、パラメーターは度を単位とする緯度/経度で処理されます。</p>
                                <p><code>MAKEPOINT</code> を使用すると、データ ソースを空間的に有効化し、空間結合を使用している空間ファイルと結合することができます。詳細については、<a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_spatial_join.htm" class="xref">Tableau で空間ファイルを結合する</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>NO_CUTOUTS (spatial)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>修正された空間ポリゴン</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>平面地球の解釈にポリゴンの反転が必要な場合、修正された空間ポリゴンを返します。それ以外の場合は、元の出力を返します。</td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>キーホール マークアップ言語 (.kml) などの空間ファイル形式では、特定の座標方向に従うポリゴン境界が必要です。データ セットが境界を逆に描画している場合、Tableau は外部空間を形状として解釈します。<code>NO_CUTOUTS</code> は、これらの座標を並べ替えて正しいレイアウトを復元します。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### OUTLINE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>OUTLINE(spatial polygon)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>多角形のジオメトリをライン ストリングに変換します。</td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>塗りつぶしとは異なるスタイルを設定できる、枠線用の別のレイヤーを作成する場合に便利です。</p>
                                <p>マルチ多角形内の多角形をサポートします。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>PARSE_WKT (String)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>空間 (地理)</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>地理的エンティティ (点、ラインストリング、ポリゴンなど) を表す既知のテキスト (WKT) 表現を含むテキスト文字列フィールドを空間値に変換します。</td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>座標は WGS-84 緯度および経度を使用するものと想定されます。WKT の詳細については、「<a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">ジオメトリの既知のテキスト表現</a>」を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>SHAPETYPE(geometry)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>文字列</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>Empty、Point、MultiPoint、LineString、MultiLinestring、Polygon、MultiPolygon、Mixed、およびサポートされていないものなどの空間 <code>&lt;geometry&gt;</code> の構造を説明する文字列を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre>
                            </td>
                        </tr>
                    </tbody>
                </table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>SYMDIFFERENCE(spatial, spatial)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>最初の引数の領域と重複する 2 番目の引数の領域の部分を計算し、両方の領域から切り捨てます。両方の引数から領域の残りの部分を返します。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td>
                                <p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### ユニオン

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>UNION(spatial 1, [spatial 2])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>隣接または重なり合う境界を 1 つの空間ジオメトリに統合することで、空間ジオメトリを結合します。</td>
                        </tr>
                        <tr>
                            <td>注</td>
                            <td>
                                <p>1 つの引数 (<code>UNION(spatial)</code>) で使用する場合、<code>UNION </code>は行をまたいでフィールド内のすべての空間オブジェクトをマージする集計関数として機能します。</p>
                                <p>2 つの引数を指定して使用する場合 (<code>UNION(spatial1, spatial2)</code>)、<code>UNION </code>は 2 つの異なる空間フィールドまたはジオメトリをマージします。</p>
                                <p>ポイントとラインストリングの場合、<code>UNION </code> はすべての要素を 1 つのコレクションに結合します。ポリゴンの場合、重なり合う計上または接触している形状は、単一のポリゴンまたはマルチポリゴンに統合されます。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### VALIDATE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>構文</td>
                            <td><code>VALIDATE(spatial geometry)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>出力</td>
                            <td>ジオメトリ</td>
                        </tr>
                        <tr>
                            <td>定義</td>
                            <td>空間値内のジオメトリのトポロジの正確性を確認します。ポリゴンの周囲が交差するなどの問題により値を分析に使用できない場合、結果は null になります。ジオメトリが正しければ、結果は元のジオメトリになります。</td>
                        </tr>
                        <tr>
                            <td>例</td>
                            <td>
                                <p><code>UNION(VALIDATE([Geometry]))</code>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## 空間計算の使用

### MAKEPOINT を使用した空間データ ソースの作成

MAKEPOINT を使用すると、データ ソースを空間的に有効化し、空間結合を使用している空間ファイルと結合することができます。MAKEPOINT を使用するには、データに緯度と経度の座標を含める必要があります。

1. Tableau を開き、空間データ ソースに接続します。
2. \[接続\] で \[追加\] をクリックし、2 つ目の非空間データ ソースを追加します。
    
    2 つのデータ ソースがキャンバスに追加されます。
    
    > [!TIP]
    > 
    > ヒント: \[結合\] ダイアログ ボックスを表示するには、キャンバス上のデータ ソースをダブルクリック (Mac では Control を押しながらクリック) します。
3. 非空間データ ソースを \[結合\] ダイアログ ボックスにドラッグします。
4. \[結合\] アイコンをクリックします。
5. 表示される \[結合\] ダイアログ ボックスで、次のように実行します。
    - 結合タイプを選択します。
    - \[データ ソース\] より、結合する空間ファイルより空間フィールドを選択します。空間フィールドの隣には地球儀アイコンがあります。
6. 非空間データ ソースの場合、結合句として \[結合計算の作成\] を選択します。  
    ![結合計算を作成するオプションを含む結合ダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_spatialcalcs_csvspatial.png)
    
    計算は次のようになります。
    
    `MAKEPOINT(Latitude,Longitude)`
7. \[OK\] を選択します。
8. \[交点\] 結合句演算子を選択し、空間分析用のデータ ソースを作成します。
9. 終了したら、\[結合\] ダイアログ ボックスを閉じます。

空間結合の詳細については、「[Tableau で空間ファイルを結合する](https://help.tableau.com/current/public/desktop/ja-jp/maps_spatial_join.htm)」を参照してください。

### MAKELINE を使用してビジュアライゼーションを作成する

Tableau Desktop では、Flight Path ワークブックを、[ここから入手可能](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link)な Tableau Public からダウンロードします。

1. 新しいワークシートに移動します。
2. \[分析\] > \[計算フィールドの作成\] を選択します。
3. 開いた計算で、次の操作を実行します。

- 計算フィールドに「Flight Path（フライトパス）」と名付けます。
- 次の式を入力します

`MAKELINE(MAKEPOINT([Lat],[Lng]),MAKEPOINT([Dest Lat],[Dest Lng]))`

この式は、原点および宛先の都市から緯度座標と経度座標を取り、空間分析のために地理的にポイント化します。これらの座標は、原点と宛先の間に 2 点間の線を作成するために使用されます。

7. 終了したら、\[OK\] をクリックします。

新しい計算フィールドは、\[データ\] ペインの \[ディメンション\] に表示されます。他のフィールドと同様に、このフィールドを 1 つ以上のビジュアライゼーションで使用できます。

9. \[データ\]ペインで、\[Flight Paths\]をダブルクリックしそれを視覚的に追加します。これにより、自動的にマップとしてレンダリングされます。

![アメリカとメキシコの国内の航空路を示す地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_spatialcalcs_flight.png)

この計算では、線が地球儀の広がりより長くなると、曲線の測地線が自動的に作成されます。

### BUFFER を使用してエリアを視覚化する

Tableau Desktop では、Flight Path ワークブックを、[ここから入手可能](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link)な Tableau Public からダウンロードします。

1. 新しいワークシートに移動します。
2. \[データ\] ペインを右クリックして、\[パラメーターの作成\] を選択します。
3. 開いた \[パラメーター\] ダイアログで、次のオプションを設定します。
    
    - パラメーターに「バッファー距離」という名前を付けます
    - \[データ型\] を \[整数\] に設定します
    - \[許容値\] を \[範囲\] に設定します
    - \[最小範囲\] を 100、最大値範囲を 1000、ステップ サイズを 100 に設定します。
    
    ![名前がバッファ距離、データ型が整数、許容値が範囲、最小範囲が 100、最大範囲が 1000、ステップ サイズが 100 に設定された \[パラメーターの作成\] ダイアログ ボックス。](Img/map_buffer_2.png)
4. 終了したら、\[OK\] をクリックします。

このパラメーターを使用すると、100 から 1000 マイルまでの範囲でバッファー半径をカスタマイズできます。パラメーターを右クリックし、\[パラメーターの表示\] を選択します。

6. \[分析\] > \[計算フィールドの作成\] を選択します。
7. 開いた計算で、次の操作を実行します。

- 計算フィールドに「バッファー」と名前を付けます。
- 次の式を入力します

`BUFFER(MAKEPOINT([Dest Lat],[Dest Lng]),[Buffer Distance],"miles")`

BUFFER 計算は、点空間データを受け取り、そのデータを \[バッファー距離\] パラメーターで決定された半径 (マイル単位) を持つ図形に変換します。

注: BUFFER は点空間データでのみ使用できるため、前の例で示したように、緯度と経度のデータを Makepoint を使用して点に変換しています。

12. 終了したら、\[OK\] をクリックします。

新しい計算フィールドが \[データ\] ペインに表示されます。他のフィールドと同様に、このフィールドを 1 つ以上のビジュアライゼーションで使用できます。

14. \[データ\] ペインで、\[Buffer (バッファー)\] をダブルクリックして Viz に追加します。これにより、自動的にマップとしてレンダリングされます。
15. \[マーク\] カードの \[カラー\] パネルに \[Destination (終点)\] をドラッグして、Viz を完了します。

![マップ タイプ マーク付きのバッファ マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/map_buffer_1.png)

**注:** ビューが上の図のように表示されない場合は、\[マーク\] の種類が \[円\] ではなく \[マップ\] に設定されていることを確認します。\[マーク\] の種類に関する詳細については、[ビュー内のマークのタイプを変更する](https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_marktypes.htm) を参照してください。