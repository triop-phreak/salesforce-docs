---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55e660827439a5d9753e330f4089085531dac61fe7eb49102ac20eb00c411976
title: 空間ファイル
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/examples_spatial_files.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/examples_spatial_files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9df171464e84ba38abf8918ae0f32a1787ef03e661d1cd96bd4efbd23a962592
description: Connect Tableau to spatial files such as Shapefiles, KML, GeoJSON, and Esri File Geodatabases.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 空間ファイル

このトピックでは、Tableau をシェープファイル、MapInfo 表、KML (Keyhole Markup Language) ファイル、TopoJSON ファイル、GeoJSON ファイル、および Esri File Geodatabases に接続する方法について説明します。

**注:** 空間データへの接続は、Tableau Desktop バージョン 10.2 以降でサポートされます。  

## 接続する前に

空間ファイルに接続する前に、次のファイルがすべて同じディレクトリに含まれていることを確認します。

- **Esri シェープファイルの場合**: フォルダーには `.shp`、`.shx`、`.dbf`、`.prj` ファイル、および Esri シェープファイルの `.zip` ファイルを含める必要があります。
    
    **Esri File Geodatabases の場合**: フォルダーには File Geodatabase の `.gdb` または File Geodatabase の `.gdb.` の `.zip` ファイルを含める必要があります。
- **MapInfo テーブルの場合** (Tableau Desktop のみ): フォルダーには `.TAB`、`.DAT`、`.MAP`、および `.ID` または `.MID`、および `.MIF` ファイルを含める必要があります。
- **KML ファイルの場合**: フォルダーに `.kml` ファイルが含まれている必要があります(他のファイルは不要です)。
- **GeoJSON ファイルの場合**: フォルダーには `.geojson` ファイルを含める必要があります (他のファイルは不要)。
- **TopoJSON ファイルの場合**: フォルダーに `.json` または `.topojson` ファイルが含まれている必要があります(他のファイルは不要です)。

**注**: フラット ファイルにはフォルダー全体の内容が取り込まれます。パフォーマンス上の理由から、不要なファイルを削除し、ファイル内のデータ量を減らしてください。  
  
注: 現在のバージョンの Tableau では、ポイント ジオメトリ、線形ジオメトリ、多角形にのみ接続できます。混合ジオメトリ タイプに接続することはできません。  
  
注: データに付加記号 (文字の上のアクセント マーク) が適切に表示されない場合は、ファイルが **UTF-8** にエンコードされていることを確認する必要があります。  

## 接続してデータ ソースを設定する

Tableau Desktop: \[新規データ ソース\] アイコンをクリックし、\[空間ファイル\] を選択します。  
Tableau Cloud または Tableau Server (Creator の役割): \[作成\] > \[ワークブック\] を選択します。\[ファイル\] タブを選択します。

その後、次を実行します。

1. 空間データを含むフォルダーへ移動し、接続する空間ファイルを選択します。
2. \[開く\] を選択します。

### 空間ファイル データ ソースの例

Mac コンピューターで Tableau Desktop を使用した空間ファイル データ ソースの例:

![陸生哺乳類に関する詳細を含むデータ テーブルを示す空間ファイルの例。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/examples_spatial_file1.png)

## \[ジオメトリ\] 列の操作

フィールドの非表示や名前変更など、分析を始める前にデータに対して実行できる操作は多数あります。ただし、\[ジオメトリ\] 列の操作では次の制限が適用されることに注意してください。

- \[ジオメトリ\] 列を非表示にすることはできません。
- \[ジオメトリ\] 列を分割することはできません。
- データ ソース ページで、\[ジオメトリ\] 列を使用して計算フィールドを作成することはできません。

## Tableau Desktop の .ttde ファイルおよび .hhyper ファイルについて

コンピューターのディレクトリを移動していると、.ttde または .hhyper ファイルに気づくかもしれません。お使いのデータに接続する Tableau データ ソースを作成すると、Tableau は .ttde または .hhyper ファイルを作成します。このファイルはシャドー抽出としても知られ、Tableau Desktop でデータ ソースの読み込み速度を向上させるのに使用されます。シャドー抽出には参照元データや標準的な Tableau 抽出に似た他の情報が含まれますが、シャドー抽出は別の形式で保存されているため、データの復元には使用できません。

**注:** Tableau バージョン 2024.2 以降では、.tde ファイルはサポートされなくなりました。すべての抽出は .hyper 形式になりました。

## 関連項目

[空間ファイルから Tableau マップを作成する](https://help.tableau.com/current/public/desktop/ja-jp/maps_shapefiles.htm)