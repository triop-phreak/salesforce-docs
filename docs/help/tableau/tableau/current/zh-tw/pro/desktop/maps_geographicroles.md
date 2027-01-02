---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09dacc23e79ac0afa9d9094581a384e4e7a52002a81ac0ddfd422685fb1a79a6
title: 在 Tableau 中設定地理欄位的格式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2d1d305dd765de4e8b994f2c7f94407f26ff9c79456454aeaa7ae29a84a5ecd
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 指派地理角色

本文介紹如何在 Tableau 中為欄位指派地理角色，以便您能夠使用它來建立地圖檢視。

_地理角色_將欄位中的每個值與一個經緯度值關聯。在為欄位指派地理角色時，Tableau 會基於已經內建於 Tableau 地圖伺服器中的資料為您的資料中的每個位置指派經緯度值。

## 為欄位指派地理角色

基於位置的類型（例如市/縣與郵遞區號）指派地理角色可確保在地圖檢視上正確繪製您的資料。例如，您可以將 \[城市\] 地理角色指派給包含一系列城市名稱的欄位。

如果為欄位指派了地理角色，當您將該欄位新增到 **\[標記\]** 卡上的 **\[詳細資料\]** 時，Tableau 會建立地圖檢視。換句話說，Tableau 會對該欄位中的資訊進行_地理編碼_。

**為欄位指派地理角色：**

- 在 \[資料\] 窗格中，按一下欄位旁邊的資料類型圖示，選取 \[地理角色\] ，然後選取要指派給欄位的地理角色。

![選取地理角色類型的地理角色功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/georoles1.png)

為欄位指派地理角色時，Tableau 會向 \[資料\] 窗格的 \[度量\] 區域中新增兩個欄位： \[緯度(產生)\] 和 \[經度(產生)\] 。

這些欄位包含經緯度值，並指派有緯度和經度地理角色。如果按兩下其中的每個欄位，Tableau 會將這些欄位新增到 \[欄\] 和 \[列\] 架，並使用 Tableau 背景地圖建立一個地圖檢視。  
![Tableau 產生的緯度和經度度量。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/georoles2.png)

## Tableau 中的地理角色類型

下表描述了 Tableau 中可用的地理角色。許多地理角色為國際角色，但有些地理角色僅限於美國境內。

您可以根據您的欄位包含的地理資料類型為欄位指派地理角色。例如，您可以將 \[機場\] 地理角色指派給包含國際航空運輸協會 (IATA) 代碼的欄位。

如果您的位置資料不適合於這些角色其中之一，您可能必須匯入自訂地理編碼才能在地圖上繪製資料。有關詳情，請參閱[Tableau 無法識別和在地圖上繪製的地理編碼位置](https://help.tableau.com/current/pro/desktop/zh-tw/custom_geocoding.htm)。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>地理角色</b></td><td class="BodyD-Column1-Body1"><b>如果欄位包含以下內容，則將此角色指派給欄位：</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">機場</td><td class="BodyD-Column1-Body2">國際航空運輸協會 (IATA) 或國際民航組織 (ICAO) 機場代碼。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">地區代碼 (US)</td><td class="BodyD-Column1-Body1">美國電話區號；僅限數字。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (US)</td><td class="BodyD-Column1-Body2">由美國行政管理和預算局定義的美國核心基礎統計區域 (CBSA)，包括大都市統計區域 (MSA)。可識別 CBSA/MSA 代碼和名稱。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">City（城市）</td><td class="BodyD-Column1-Body1">全世界人口達到或超過 15,000 人的城市。名稱使用英文（英國或美國）、法文、德文、西班牙文、巴西葡萄牙文、日文、韓文和中文（簡體與繁體）顯示。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">國會選區 (US)</td><td class="BodyD-Column1-Body2">美國國會選區。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">國家/地區</td><td class="BodyD-Column1-Body1">全世界的國家、地區和領地。名稱使用英文（英國或美國）、法文（加拿大和法國）、德文、西班牙文、巴西葡萄牙文、日文、韓文和中文（簡體和繁體）、瑞典文、泰文和荷蘭文顯示。Tableau 還可識別 FIPS 10、ISO 3166-1 alpha 2 以及 ISO 3166-1 alpha 3。名稱使用多種格式，包括長名稱、短名稱，以及各種縮寫。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">郡/縣</td><td class="BodyD-Column1-Body2">所選國家/地區的二級行政區域。例如，美國的郡/縣、法國的 départements、德國的 kriese 等。<br><br><b>附註：</b> 二級行政區域定義因國家/地區而異。在 Tableau 中，所有二級行政區域都使用 [郡/縣] 地理角色進行編碼。有關詳情，請參閱 <a href="https://help.tableau.com/current/pro/desktop/zh-tw/maps_data.htm#Counties" class="xref">Tableau 支援用於構建地圖檢視的位置資料</a>部分。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">歐洲 NUTS</td><td class="BodyD-Column1-Body1">NUTS（地域統計單位命名法）1 - 3 級代碼。支援代碼和名稱，包括同義詞。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Latitude</td><td class="BodyD-Column1-Body2">以十進位度數為單位的緯度。只能用於數位欄位。</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Longitude</td><td class="BodyD-Column1-Body1">以十進位度數為單位的經度。只能用於數位欄位。</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">州/省</td><td class="BodyD-Column1-Body2">全世界範圍的市/縣，以及其他一級行政區域。名稱使用英文（英國或美國）、法文、德文、西班牙文、巴西葡萄牙文、日文、韓文和中文（簡體與繁體）顯示。<b>附註：</b> 某些名稱只能使用其本機形式。</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">郵遞區號</td><td class="BodyA-Column1-Body1">所選國家/地區的郵遞區號。例如，美國的五位郵遞區號、澳大利亞的四位郵遞區號、德國的五位郵遞區號等。更多資訊請參閱 <a href="https://help.tableau.com/current/pro/desktop/zh-tw/maps_data.htm#ZIP" target="_blank" class="xref">Tableau 支援用於構建地圖檢視的位置資料</a>部分。</td></tr></tbody></table>

## 另請參閱：

[Tableau 支援用於構建地圖檢視的位置資料](https://help.tableau.com/current/pro/desktop/zh-tw/maps_data.htm)

[Tableau 無法識別和在地圖上繪製的地理編碼位置](https://help.tableau.com/current/pro/desktop/zh-tw/custom_geocoding.htm)

[混合地理資料](https://help.tableau.com/current/pro/desktop/zh-tw/maps_customgeocode_ex_datablend.htm)

[依據空間檔案建立 Tableau 地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_shapefiles.htm)

[編輯未知或不明確的位置](https://help.tableau.com/current/pro/desktop/zh-tw/maps_editlocation.htm)