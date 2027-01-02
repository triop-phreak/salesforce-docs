---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dced65d14de36f8941ec1ed1bdd3a9aec3971c9cf93f3f01933068199ad6bc4e
title: データベースの空間データへの接続
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/maps_spatial_sql.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/maps_spatial_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 409b258f4b225c35ea8d28d208c14db3573bbb96e594a6fc3c3f2abb41c58052
description: Connect to spatial data in a database and use custom SQL or RAWSQL for analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# データベースの空間データへの接続

データベースに格納されている空間列を使用して、Tableau でのマップの視覚化を構築できます。サポートされている空間データソースに接続すると、それらを使用してビジュアライゼーションを作成して空間データを分析したり、カスタム SQL や RAWSQL クエリに接続して高度な空間分析を実行したりできます。

Tableau では以下のコネクタによる空間データへの直接接続がサポートされています。

- Amazon Redshift
- Microsoft SQL Server
- Google BigQuery (Tableau 2026.2 以降の場合)
- Oracle
- PostgreSQL + PostGIS
- Pivotal Greenplum + PostGIS
- Snowflake

これらのコネクタの使用方法の詳細については、[Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/ja-jp/examples_sqlserver.htm)、[PostgreSQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_postgresql.htm)、[Pivotal Greenplum Database](https://help.tableau.com/current/pro/desktop/ja-jp/examples_greenplum.htm)、[Oracle](https://help.tableau.com/current/pro/desktop/ja-jp/examples_oracle.htm)、[Snowflake](https://help.tableau.com/current/pro/desktop/ja-jp/examples_snowflake.htm) のコネクタの例を参照してください。

## サポートされている空間データおよび SRIDs

Microsoft SQL Server では **Geography 型**の空間データのみがサポートされています。

**PostgreSQL + PostGIS**、Oracle、**Pivotal Greenplum + PostGIS** は、Geography 型と Geometry 型のフィールドに対応しています。Geometry フィールドでは、空間フィールドとして認識するために geo 型 (例えば、POINT、LINESTRING) および SRID を指定する必要があります。Geography フィールドでは、認識されるために geo 型を指定する必要があります。

**注:** PostgreSQL + PostGIS では、両方の混合形状タイプ (ポイント、ライン、および多角形) のあるテーブルに接続することができますが、Tableau はこれらを同時にレンダリングしません。

以下の **SRID** は、これらのコネクタでサポートされています。

- NAD83 (EPSG:4269)
- ETRS89 (EPSG:4258)
- WGS84 (EPSG:4326)

PostgreSQL + PostGIS では、SRID は常に WGS84 (EPSG:4326) になります。

Tableauは、これらのコネクタを使用して接続と抽出の両方をサポートします。

## 空間フィールドへの接続

**注**: Tableau 2026.2 以降では、[Google BigQuery](https://help.tableau.com/current/pro/desktop/ja-jp/examples_googlebigquery.htm) の空間列に接続できます。

1. Tableau を開きデータに接続します。  
    対応するコネクタを使用してデータに接続する方法の詳細については、[Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/ja-jp/examples_sqlserver.htm)、[PostgreSQL](https://help.tableau.com/current/pro/desktop/ja-jp/examples_postgresql.htm)、[Oracle](https://help.tableau.com/current/pro/desktop/ja-jp/examples_oracle.htm)、[Pivotal Greenplum Database](https://help.tableau.com/current/pro/desktop/ja-jp/examples_greenplum.htm)、[Snowflake](https://help.tableau.com/current/pro/desktop/ja-jp/examples_snowflake.htm) コネクタの例を参照してください。
2. \[データ ソース\] ページの左側のペインにある \[表\] より、空間データを含む表をキャンバスにドラッグします。  
    ![シアトル公立学校のデータ ソースが \[データ ソース\] キャンバスにドラッグされています。](Img/maps_sql2.png)  
    
    空間列は、データベース内にある同じ名前を表示します。
    
    これで、Tableau で空間データを使用して、マップを作成する準備ができました。空間ファイルからマップを作成する方法の詳細については、[空間データからマップ ビューを構築する](https://help.tableau.com/current/pro/desktop/ja-jp/maps_shapefiles.htm#Build)を参照してください。

## カスタム SQL および RAWSQL を使用した高度な空間分析の実行

### カスタム SQL クエリへの接続

1. Tableau を開きデータベースに接続します。
2. \[データ ソース\] ページの左側のペインより、\[新しいカスタム SQL\] をキャンバスにドラッグします。
3. 表示された \[カスタム SQL の編集\] ダイアログ ボックスにクエリを入力するか、貼り付けます。空間データで使用できるカスタム SQL の例については、[カスタム SQL クエリの例](#CustomSQL)を参照してください。
4. 終了したら、\[OK\] をクリックします。

詳細については、[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)を参照してください。

### カスタム SQL クエリの例

以下のクエリは例です。カスタム SQL クエリはデータ ソースによって異なる点に注意してください。

#### データに学校や公園などポイントが 2 セット含まれ、交点を表示する場合:

SELECT S.\[name\] as SchoolName, P.\[name\] as PubSpaceName, S.geog\_schools.STBuffer(<Parameters.Radius>) as Geog\_School, P.geog\_pub\_space as Geog\_Pub\_Space FROM TestSpatial.dbo.seattle\_public\_schools S LEFT JOIN TestSpatial.dbo.seattle\_pub\_space P ON S.geog\_schools.STBuffer(<Parameters.Radius>).STIntersects(P.geog\_pub\_space) = 1

このクエリの例では、学校から公共スペースの多角形までの距離が「半径」(メートル) 以内の場合、それぞれの行が作成されます。データ グリッドでは、クエリの結果は次のようになります。

![地理的役割が適用された 2 つのフィールドを含む \[データ ソース\] ペイン。](Img/maps_sql3.png)

**注**: この例では「Radius」という名前のパラメーターを参照します。距離 (メートル) を測定し、以下の設定になっています。

- データ型: フロート
- 現在の値: 600
- 許容値: 範囲
- 最小: 100
- 最大 2,000
- ステップ サイズ: 50

このパラメーターを使用すると、学校と公共スペースの関係を動的に調整できます。

詳細については、[カスタム SQL クエリでパラメーターを使用する](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm#parameters)を参照してください。

#### 特定のポイント周辺のデータのみが必要な場合

`SELECT * FROM [Test_spatial_<username>].[dbo].[SDOT_Collisions] C WHERE C.geom.STIntersects(geography::STGeomFromText('POINT(-122.344706 47.650388)', 4326).STBuffer(1000))=1`

このクエリ例ではデータをポイント周辺の 1,000 メートルに制限します。[最初の例で使用したパラメーター](#Radius)のように、半径をパラメーターにできます。

または、ポイントと半径ではなく、長方形を使用できます。例は次のとおりです。

`SELECT * FROM [Test_spatial_<username>].[dbo].[SDOT_Collisions] C   WHERE C.geom.STIntersects(geography::STGeomFromText('POLYGON ((-122.3625 47.6642,-122.3625 47.6493,-122.3427 47.6493,-122.3422 47.6642,-122.3625 47.6642))', 4326))=1`

多角形ポイントのワインディング順 (時計回りまたは反時計回り) で、取得するポイントのセットが決まります。ワインディング順は SQL Server 関数 ReorientObject() で反転できます。

#### 混合データ型でエラーが発生する場合

`SELECT *, F.geom.STGeometryType() as geomtype FROM [Test_spatial_<username>].[dbo].[us_historic_fire_perimeters_dd83] F   WHERE F.geom.STGeometryType() = 'MultiPolygon' OR F.geom.STGeometryType() = 'Polygon'`

Tableau は Microsoft SQL Server 接続で geometry 型の空間データをレンダリングできないため、このクエリ例では geometry 型の空間データを除外するようにフィルターします。他の空間型も選択可能です。

#### Tableau でのデータのレンダリングが遅すぎる場合

`SELECT [Id], [OBJECTID], [fire_num], [year_], [acres], [fire_name], [unit_id], [Shape_Leng], [Shape_Area], [geom].Reduce(500) as SimpleGeom   FROM [Test_spatial_<username>].[dbo].[us_historic_fire_perimeters_dd83]   WHERE [geom].Reduce(500).STGeometryType() = 'MultiPolygon' OR [geom].Reduce(500).STGeometryType() = 'Polygon'`

このクエリ例ではデータ サイズが大幅に小さくなることがあります(オブジェクトによってはポイントに減らされ、これらは破棄されます)。

### RAWSQL の使用

空間データで RAWSQL を使用するために、RAWSQL\_SPATIAL または RAWSQLAGG\_SPATIAL 関数を使用して計算フィールドを作成できます。例は次のとおりです。 

`RAWSQL_SPATIAL("Select %1.STIntersection(%2.STBuffer(200))",[school_geom], [park_geom])`

この式により、2 つの値の交点に基づいて一意の空間データが返されます。

`RAWSQLAGG_SPATIAL("ST_ConvexHull(ST_Collect(%1))", [Geog])`

`RAWSQLAGG_SPATIAL("ST_ConcaveHull(ST_Collect(%1), %2, false)", [Geog], [ParameterValue])`

これらの各式からは、指定したデータ ポイントの周囲にある境界領域が返されます。ConcaveHull は、精度 (この関数のパラメーター値) に基づく最小境界領域です。

空間データでの RAWSQL の使用の詳細については、[パススルー関数 (RAWSQL)](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_passthrough.htm)を参照してください。計算フィールドの作成方法の詳細については、[計算フィールドの作成](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_create.htm#Create)を参照してください。

> [!WARNING]
> 
> 注: Oracle に接続している場合、RAWSQL 空間関数は使用できません。

**注**: PostgreSQL + PostGIS を使用する場合、PostGIS 関数に固有の RAWSQL を使用するときにエラーが発生する可能性があります。

## 空間接続のトラブルシューティング

### パフォーマンスの問題

大量のレコードを含む結合した空間列を操作する場合、マークの重複が生じることがあります。これによりパフォーマンス低下につながる可能性があります。

パフォーマンスを向上させるには、結合したデータ ソースを抽出します。詳細については、[データの抽出](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm)を参照してください。

### Microsoft SQL Serverのエラーメッセージとソリューション

空間表がサポートされていない空間参照を使用している場合

**エラー メッセージ:**

Microsoft SQL Server のデータ ソース '<data source name>' との通信中にエラーが発生しました。  
接続不良: Tableau はデータ ソースに接続できませんでした。  
\[Microsoft\]\[ODBC Driver 13 for SQL Server\]\[SQL Server\]オペランド型のクラッシュ: geography​ にはジオメトリとの互換性がありません  
\[Microsoft\]\[ODBC Driver 13 for SQL Server\]\[SQL Server\]ステートメントを準備できませんでした。

**解決策:**

- 空間データを Microsoft SQL Server からシェープファイルにエクスポートし、それを Tableau に接続します。空間ファイル接続はデータ変換プロセスを経て、何千もの投影に対応するようになります。
- Microsoft SQL Server からデータをエクスポートし、QGIS や ArcGIS などの GIS ツールを使用してデータを変換します。その後、表を Microsoft SQL Server に再読込みします。​​

空間表に複数型の空間オブジェクトが含まれる場合

エラー メッセージ:

アクションを完了できません  
空間操作により、MixedGeometry または MixedGeography になりましたが、これはまだ Tableau でサポートされていません。  
空間操作により、MixedGeometry または MixedGeography になりましたが、これはまだ Tableau でサポートされていません。

**解決策:**

カスタム SQL を使用してデータをフィルターします。詳細については、[混合データ型でエラーが発生する場合](#mix)のカスタム SQL の例を参照してください。

ビジュアライゼーションでメジャーが集計される場合

エラー メッセージ:

Microsoft SQL Server のデータ ソース '<data source name>' との通信中にエラーが発生しました。  
接続不良: Tableau はデータ ソースに接続できませんでした。  
集計やサブクエリが含まれる式に対して集計関数を実行することはできません。

**解決策**:

ビジュアライゼーション内のメジャーを非集計する: \[分析\] を選択してから、\[メジャーの集計\] をクリアします。

### PostgreSQL + PostGIS、Oracle、Pivotal Greenplum + PostGIS エラー メッセージと解決策

混在 SRID モードを使用していて、SRIDs の 1 つがサポートされていない場合

**エラー メッセージ:**

PostgreSQL のデータ ソース '<data source name>' との通信中にエラーが発生しました。  
接続不良: Tableau はデータ ソースに接続できませんでした。  
エラー：混合 SRID geometries での操作；  
クエリ実行中のエラー  
<datasource> からの <query>  
エラー：混合 SRID geometries での操作；  
クエリ実行中のエラー  
ST\_ForceCollection(ST\_Collect("mixed\_SRID\_geography"."location"::geometry)) を "clct:location:nk" として選択  
FROM "public"."mixed\_SRID\_geography" "mixed\_SRID\_geography"HAVING (COUNT(1) > 0)

解決策:

ビジュアライゼーション内のメジャーを非集計する: \[分析\] を選択してから、\[メジャーの集計\] をクリアします。これにより、エラーメッセージとSRIDがサポートされていないデータを削除します。

空間表がサポートされていない空間参照を使用している場合

PostgreSQL + PostGIS では、サポートされていない SRID がある表に接続できますが、\[ジオメトリ\] 列には「不明」と表示されます。

**解決策:**

- 空間データを PostgreSQL + PostGIS からシェープファイルにエクスポートし、それを Tableau に接続します。空間ファイル接続はデータ変換プロセスを経て、何千もの投影に対応するようになります。
- PostgreSQL + PostGIS からデータをエクスポートし、QGIS や ArcGIS などの GIS ツールを使用してデータを変換します。その後、表を PostgreSQL + PostGIS に再読込みします。​​

クエリ結果が 1GB の制限を超える場合

**エラー メッセージ**:

エラー:配列サイズが最大許容値を超えています(0.1073741823)、クエリの実行中にエラーが発生しました  
ST\_Collect(geom)を<data source>から選択

**解決策**:

計算をより効率的に書き直します。[Tableau での計算作成のベスト プラクティス](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_bestpractices.htm) または [効果的な計算の作成](https://help.tableau.com/current/pro/desktop/ja-jp/perf_efficient_calcs.htm)を参照してください。

## 例 - Microsoft SQL Server の空間データによるマップの作成

次の例では、ワシントン州シアトルで公園の 600 メートル以内にある学校を表示する以下のマップの作成方法について説明します。

![シアトルの学校から 400 メートル以内の公共スペースの地図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/maps_sql10.png)

この例では、"TestSpatial (テスト空間)" という名前のデータベースに対する Microsoft SQL Server 接続を使用します。このデータベースより次の表を使用します。

- seattle\_schools
- seattle\_public\_space

### ステップ 1: 接続

1. Tableau Desktop を開き、Microsoft SQL Server に接続します。
2. \[データ ソース\] ページの左側のペインより、\[新しいカスタム SQL\] をキャンバスにドラッグします。
3. 表示された \[カスタム SQL の編集\] ダイアログ ボックスにクエリを入力するか、貼り付けます。
    
    この例では次のクエリを使用しています。
    
    SELECT S.\[name\] as SchoolName, P.\[name\] as PubSpaceName, S.geog\_schools.STBuffer(<Parameters.Radius>) as Geog\_School, P.geog\_pub\_space as Geog\_Pub\_Space FROM TestSpatial.dbo.seattle\_public\_schools S FULL JOIN TestSpatial.dbo.seattle\_public\_space P ON S.geog\_schools.STBuffer(<Parameters.Radius>).STIntersects(P.geog\_pub\_space) = 1
    
    **注**: この例では「Radius」という名前のパラメーターを参照します。詳細については、[カスタム SQL クエリでパラメーターを使用する](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm#parameters)を参照してください。
    
    このクエリの結果は次のようになります。
    
    ![地理的役割が適用された 2 つのフィールドを含む \[データ ソース\] ペイン。](Img/maps_sql3.png)

### ステップ 2: マップの作成

1. 新しいワークシートに移動します。
2. **\[データ\]** ペインで、空間フィールドをダブルクリックします。
    
    この例では、**Geog\_School** が使用されています。ダブルクリックすると、それらは \[マーク\] カードの \[詳細\] に自動的に追加され、マップ ビューが作成されます。
    
    ![データ ポイントが点で表されたシアトルの地図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/maps_sql4.png)
3. **\[データ\]** ペインから、ディメンション フィールドを \[マーク\] カードの \[ラベル\] にドラッグします。この例では、**"School Name (学校名)"** が使用されています。
4. \[分析\] > \[計算フィールドの作成\] を選択します。
5. 開いた計算エディターで、次の操作を実行します。
    
    - 計算フィールドに名前を付けます。この例では、計算フィールドに「Intersection (交点)」という名前を付けています。
    - RAWSQL 式を入力します。この例では次の式を使用します。
        
        RAWSQL\_SPATIAL ("Select %1.STIntersection(%2)", \[Geog\_School\], \[Geog\_Pub\_Space\])
        
        この式により、2 つのジオメトリの交点に基づいて一意の空間データが返されます。
    - 終了したら、\[OK\] をクリックします。
6. \[分析\] を選択してから、\[メジャーの集計\] をクリアします。
7. \[**データ**\] ペインから、新しい計算フィールド (この場合は **Intersection (交点)**) を \[マーク\] カードの \[詳細\] にドラッグします。
    
    ![すでにマップが含まれているキャンバスに地理フィールドをドラッグすると表示される \[マーク レイヤーの追加\] ボックス。](Img/maps_sql6.png)  
    マップが、交点フィールドからの多角形の新しいレイヤーで更新されます。マークは RAWSQL 式のために一意の空間形状になっています。  
    ![シアトルのモントレイク地区の地図。さまざまな公園、通り、建物が表示されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/maps_sql11.png)
8. **\[データ\]** ペインから、ディメンション フィールドを \[マーク\] カードの \[詳細\] にドラッグします。このようにしてもマークの集計は行われません。
    
    この例では、ディメンションとして「PubSpaceName (公共スペース名)」が使用されています。
9. **\[データ\]** ペインから、同じディメンションを \[マーク\] カードの \[色\] にドラッグします。
    
    この例では、各公共スペースに色が割り当てられました。
    
    ![ボランティア パークと周囲の道路や建物の位置を正確に示すシアトルの地図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/maps_sql7.png)

1. マップを書式設定します。詳細については、[マップの外観のカスタマイズ](https://help.tableau.com/current/pro/desktop/ja-jp/maps_options.htm)を参照してください。
    
    この例では次の書式設定を適用しています。
    
    - \[School\] (学校) バッファー マーク (Geog\_School) の色は灰色。
    - \[School Name\] (学校名) マーク ラベルの色は白。
    - マップのバックグラウンド スタイルは \[暗い\] に設定。
    - 道路/高速道路レイヤーがバックグラウンド マップに表示されています。
    
    これでマップは完成です。
    
    ![インタラクティブ パネルを備えたワシントン州シアトルの学校の地図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/maps_sql9.png)

## 関連項目

[空間ファイルから Tableau マップを作成する](https://help.tableau.com/current/pro/desktop/ja-jp/maps_shapefiles.htm)

[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)

[パススルー関数 (RAWSQL)](https://help.tableau.com/current/pro/desktop/ja-jp/functions_functions_passthrough.htm)

[Tableau での計算の開始](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_create.htm)

[シェープファイルまたは GeoJSON からインポートされた KML または SQL 空間データを使用するとき、空間結合が遅く、反転した結果を返す](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=ja-jp)