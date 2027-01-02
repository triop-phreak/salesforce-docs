---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b72af58d1636f6a8e5812856d986202f1806a684772d0df18f7b86fc14e9651b
title: 資料混合與自訂地理編碼
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_customgeocode_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_customgeocode_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0e3076a6c9a5dff5bda24fcbe3a4109f21bed22766d4292227ebc8bc4a570ce
description: Compare data blending and custom geocoding for plotting your own locations on a map.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 資料混合與自訂地理編碼

如果資料中有不會在 Tableau 自動進行地理編碼的地理位置，則可以透過兩種方式在地圖檢視上繪製這些位置 – 資料混合和自訂地理編碼。資料混合和自訂地理編碼都允許您在地圖上繪製您自己的位置。資料混合更易於設定，並且您能夠使用任何資料來源中的資料。自訂地理編碼使您能夠新增到現有角色，並建立階層。自訂地理編碼在設定和匯入之後更易於使用。

本主題介紹將地理資訊與其他資料來源混合與在 Tableau 中匯入自訂地理編碼資料的不同之處。

下面對資料混合和自訂地理編碼進行了快速比較。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>能力</b></td><td class="BodyE-Column1-Body1"><b>資料混合</b></td><td class="BodyD-Column1-Body1"><b>自訂地理編碼</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">在地圖檢視上繪製您自己的位置</td><td class="BodyE-Column1-Body2">是</td><td class="BodyD-Column1-Body2">是</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">使用任何資料</td><td class="BodyE-Column1-Body1">是</td><td class="BodyD-Column1-Body1">否，僅限文字檔</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">新增新的地理角色</td><td class="BodyE-Column1-Body2">否</td><td class="BodyD-Column1-Body2">是</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">新增到現有地理角色</td><td class="BodyE-Column1-Body1">否</td><td class="BodyD-Column1-Body1">是</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">建立新的地理階層</td><td class="BodyE-Column1-Body2">否</td><td class="BodyD-Column1-Body2">是</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">可重新用於其他工作簿</td><td class="BodyB-Column1-Body1">否</td><td class="BodyA-Column1-Body1">是</td></tr></tbody></table>

## 資料混合

資料混合是在地圖檢視上繪製資料的最簡便方式。如果您要新增具有經緯度的單一地理層次，則資料混合非常適合。與只能使用文字檔的自訂地理編碼不同，您可以使用任何資料來源。您可以與 Tableau Server 上的其他工作簿共用地理資料來源。也可以透過建立只包含地理資料的擷取來提高地圖效能。

下面是用於混合地理資料的高層級過程。有關更詳細的範例，請參閱[混合地理資料](https://help.tableau.com/current/public/desktop/zh-tw/maps_customgeocode_ex_datablend.htm)。

### 混合地理資料

1. 建立一個定義地理資料的資料來源。
2. 在 Tableau Desktop 中，連線到要對應的原始資料，然後連線到定義地理資料的資料來源。
3. 將兩個資料來源混合在一起。有關詳情，請參閱[混合您的資料](https://help.tableau.com/current/public/desktop/zh-tw/multiple_connections.htm)。
4. 在地圖檢視上繪製資料。

## 自訂地理編碼

自訂地理編碼是在地圖上繪製資料的一種更靈活的方式。匯入自訂地理編碼資料之後，自訂地理編碼將可用於電腦上的所有工作簿。自訂編碼資料將複製到任何已封裝工作簿 (.twbx) 或使用自訂地理角色的已發佈工作簿中。這會使工作簿的大小超過約 40 MB。

如果升級 Tableau Desktop，您可能需要重新整理自訂地理編碼以利用對 Tableau 中的地理編碼資料的任何修正之處。

在自訂地理編碼中，您可以使用其他列來定義更大地理位置。舉例來說，如果您在建立一組美國人口普查區，則可能需要定義這些人口普查區位於美國的哪個縣。您可以包括其他列以在匯入檔案中定義更大的地理位置。

您也可以為具有相符關係（表示它們共用較大的地理資料，例如國家/地區或州/省）的多個地理角色使用多個檔案。匯入自訂地理編碼資料後，您將看到可指派給地理資料的其他地理角色。

最後，自訂地理編碼使您能夠向現有地理角色中新增其他位置，例如向城市角色中新增新城市。它還允許您定義對內置階層進行擴展的地理角色階層（例如，縣中的人口普查區），或定義一個新階層（例如，領地中的子領地）。

有關自訂地理編碼的詳情，請參閱[Tableau 無法識別和在地圖上繪製的地理編碼位置](https://help.tableau.com/current/public/desktop/zh-tw/custom_geocoding.htm)。

## 另請參閱

[指派地理角色](https://help.tableau.com/current/public/desktop/zh-tw/maps_geographicroles.htm)