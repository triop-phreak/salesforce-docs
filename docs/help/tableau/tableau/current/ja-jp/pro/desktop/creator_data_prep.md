---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02bdef2cee18d2093bd86022e5cdc16519f4483bb1ef7dba28e43affffa775a9
title: "Creators: Web 上のデータの準備"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c6a8eb8454831248e3f10104876c5267df8b2c058fe6fc0777dc9cee2764760
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Web 上のデータの準備

   

Tableau Cloud または Tableau Server のデータに接続後、\[データ ソース\] ページを使用してデータ ソースを設定し、データ分析の準備を行うことができます。Tableau が好む方法でデータを書式設定することは、Tableau でのビューの構築や分析を行い、適切な情報を適切なユーザーに伝えるために重要です。

この記事では、Tableau Cloud または Tableau Server を使用したブラウザーでのデータ準備について説明します。Tableau では、ブラウザーで分析用データを準備する際にも、Tableau Desktop と同じ機能の多くがサポートされていますが、具体的な違いについては、「[Web 作成と Tableau Desktop 機能の比較](https://help.tableau.com/current/pro/desktop/ja-jp/server_desktop_web_edit_differences.htm)」を参照してください。

**データを最新に保つことについての注**: パブリッシュされた**フラット ファイル** (Excel やテキスト) に接続する場合、データが変更されても更新は行われません。データが**オンプレミスのサーバー**にあり Tableau Desktop より Web にパブリッシュされる場合、抽出としてレンダリングされ、更新は行われません。Web 上で Tableau Desktop よりパブリッシュしたデータを最新に保つ必要がある場合、Tableau Bridge を使用します。これらの要件の詳細については、[「データを最新に保つ」](https://help.tableau.com/current/online/ja-jp/to_keep_data_fresh.htm)および[Bridge を使用してデータを最新に保つ](https://help.tableau.com/current/pro/desktop/ja-jp/qs_refresh_local_data.htm)を参照してください。

## データ ソース ページの概要

![Tableau Cloud のデータ ソース ペイン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/online_datasource.png)

\[データ ソース\] ページには以下の 4 つの部分があります。 

### A: 左側のペイン

データ接続の詳細を表示します。たとえば Excel ベースのデータの場合、左側のペインには Excel ワークブック名、およびそのワークブックに含まれるシートが表示されます。データベースの場合、左側のペインにはサーバー、データベースまたはスキーマ、およびデータベース内の表が表示されます。

### B: キャンバス

接続先がリレーショナル データやファイル ベース データの場合は、通常、1 つまたは複数の表をキャンバス エリアにドラッグして、分析のために表を結合できます。

キャンバスでは、同じデータ ソースまたは複数のデータ ソースの表を結合することもできます。

### C: データ グリッド

データ グリッドを使用すると、フィールドの確認や名前の変更、計算の作成、変更のプレビューなどを行うことができます。

### D: メタデータ グリッド

メタデータ グリッドのボタンを選択すると、データ ソースに含まれるフィールドが行で表示されます。このビューは、データ ソースの構造を理解するのに役立ちます。

## データ ソースの設定

データに接続した後、\[データ ソース\] ページを使用してデータ ソースを設定し、データ分析の準備を行います。分析を開始する前に設定できる多くのオプション構成があります。データ ソース ページで行った設定により、Tableau がデータの解釈や操作に使用するデータ ソースが作成されます。

[データ ソースの計画](https://help.tableau.com/current/pro/desktop/ja-jp/datasource_plan.htm)

[データの関連付け](https://help.tableau.com/current/pro/desktop/ja-jp/relate_tables.htm)

[カスタム SQL クエリへの接続](https://help.tableau.com/current/pro/desktop/ja-jp/customsql.htm)

[データの結合](https://help.tableau.com/current/pro/desktop/ja-jp/joining_tables.htm)

[データのユニオン](https://help.tableau.com/current/pro/desktop/ja-jp/union.htm)

[フィールドを日付フィールドに変換する](https://help.tableau.com/current/pro/desktop/ja-jp/data_dateparse.htm)

[ピボット データ (\[列\] から \[行\])](pivot.htm)

[Excel、CSV、PDF、および Google スプレッドシートからのデータ インタープリターを使用するデータのクリーニング](https://help.tableau.com/current/pro/desktop/ja-jp/data_interpreter.htm)

### データ グリッドでフィールドの編集および並べ替えを行う

データ グリッドでは、フィールドに変更を加えることができます。フィールド名の変更、それらのグループ化、別名の作成、計算フィールドの作成、データ型の変更、メジャーへの変換を行うことができます。

[フィールド型の検出と命名の向上について理解する](https://help.tableau.com/current/pro/desktop/ja-jp/data_clean_adm.htm)

[Tableau での計算の開始](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_create.htm)

[フィールドを日付フィールドに変換する](https://help.tableau.com/current/pro/desktop/ja-jp/data_dateparse.htm)

[データ型](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles_datatypes.htm)

[フィールド タイプ: ディメンションとメジャー、青と緑](https://help.tableau.com/current/pro/desktop/ja-jp/datafields_typesandroles.htm)

## データ ソースの管理

[データ ソースの編集](https://help.tableau.com/current/pro/desktop/ja-jp/howto_connect.htm)

[データ ソースの更新](https://help.tableau.com/current/pro/desktop/ja-jp/refreshing_data.htm)

[データ ソースの置換](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_replace.htm)

[データ ソースを閉じる](https://help.tableau.com/current/pro/desktop/ja-jp/close_connection.htm)

[データ ソースの保存](https://help.tableau.com/current/pro/desktop/ja-jp/export_connection.htm)

[初期 SQL の実行](https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_initialsql.htm)