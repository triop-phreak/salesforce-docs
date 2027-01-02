---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 304db3790d2bf502d1784894dc2278dad1499721f8a492741965967c3128b6b2
title: 空間檔案
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/examples_spatial_files.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/examples_spatial_files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2767ac30c11992c3087aafffab77c62167be4899dc560e64f29f178d98ccdded
description: Connect Tableau to spatial files such as Shapefiles, KML, GeoJSON, and Esri File Geodatabases.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 空間檔案

本主題說明如何將 Tableau 連線到 Shapefile、MapInfo 表格、KML（鎖眼標記語言）檔案、TopoJSON 檔案、GeoJSON 檔案和 Esri 檔案地理資料庫。

**附註：** 在 Tableau Desktop 版本 10.2 和更高版本中支援連線到空間資料。  

## 在連線之前

在連線到空間檔案之前，請確保將以下所有檔案包含在同一目錄中：

- **如果是 Esri 形狀檔**：資料夾必須包含 `.shp`、`.shx`、`.dbf` 和 `.prj` 檔案，以及 Esri Shapefile 的 `.zip` 檔案。
    
    **對於 Esri 檔案地理資料庫**：資料夾必須包含檔案地理資料庫的 `.gdb` 或檔案地理資料庫之 `.gdb.` 的 `.zip`。
- **對於 MapInfo 資料表**（僅限 Tableau Desktop）：資料夾必須包含 `.TAB`、`.DAT`、`.MAP` 和 `.ID` 或 `.MID` 和 `.MIF` 檔案。
- **對於 KML 檔案**：資料夾必須包含 `.kml` 檔案。（不需要其他檔案。）
- **對於 GeoJSON 檔案**：資料夾必須包含 `.geojson` 檔案（不需要其他檔案）。
- **對於 TopoJSON 檔案**：資料夾必須包含 `.json` 或 `.topojson` 檔案。（不需要其他檔案。）

**附註**：一般檔案將拉進整個資料夾的內容。出於效能原因，請刪除不必要的檔案並減少檔案中的資料量。  
  
您只能在當前版本的 Tableau 中連線到點幾何圖形、線性幾何圖形和多邊形。您無法連線到混合幾何類型。  
  
如果您的資料未正常顯示變音符號（字元上的重音符號），請檢查以確保檔採用 **UTF-8** 編碼。  

## 進行連線並設定資料來源

在 Tableau Desktop 中，按一下「新增資料來源」圖示，並選取「空間檔案」。  
在 Tableau Cloud 或 Tableau Server（Creator 角色）中：選取「建立」\>「工作簿」。選取 \[檔案\] 索引標籤。

然後執行以下操作：

1. 導航到包含空間資料的資料夾，並選取要連線的空間檔案。
2. 選取 \[開啟\]。

### 空間檔案資料來源範例

以下是在 Mac 電腦上使用 Tableau Desktop 的空間檔案資料來源的範例：

![空間檔案範例，顯示包含有關陸地哺乳動物詳細資料的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/examples_spatial_file1.png)

## 處理 \[Geometry\] （幾何圖形）列

在開始分析之前，您可以根據需要對資料執行多個工作，例如隱藏或重命名欄位。但是請注意，在處理 \[Geometry\] （幾何圖形）列時有以下限制：

- 您不能隱藏 \[Geometry\] （幾何圖形）列。
- 您不能拆分 \[Geometry\] （幾何圖形）列。
- 在資料來源頁面上，您無法使用 \[Geometry\] （幾何圖形）列建立計算欄位。

## 關於 Tableau Desktop 中的 .ttde 和 .hhyper 檔案

在電腦的目錄中巡覽時，您可能會注意到 .ttde 或 .hhyper 檔案。當您建立連線至資料的 Tableau 資料來源時，Tableau 會建立 .ttde 或 .hhyper 檔案。此檔案（也稱為陰影擷取）用於幫助提高 Tableau Desktop 中資料來源載入的速度。儘管陰影擷取包含類似於標準 Tableau 擷取的基礎資料和其他資訊，但陰影擷取將以其他格式儲存，並且無法用於恢復資料。

**附註**：2024.2 之後的 Tableau 版本不再支援 .tde 檔案。所有擷取現在均為 .hyper 格式。

## 另請參閱

[依據空間檔案建立 Tableau 地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_shapefiles.htm)