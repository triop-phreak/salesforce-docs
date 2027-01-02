---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 240ca1ce66e6ffce14b3505cf9012d4959d0ee8267970ed8c5941689bc55dd58
title: 使用 Web 地圖服務 (WMS) 伺服器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28487830bdaf85f916279eaff67c44bef05a3e5b5fdfbfa92abd728bba8122aa
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用 Web 地圖服務 (WMS) 伺服器

在 Tableau Desktop 中，可使用 Web 地圖服務 (WMS) 通訊協定連線到地圖伺服器。WMS 是一種標準通訊協定，用於請求和接收地理參考影像。

您可以連線到支援 WMS 1.0.0、1.1.0 或 1.1.1 標準的任何 WMS 伺服器。

## 連線到 WMS 伺服器

1. 在 Tableau Desktop 中，選取「地圖」\>「背景地圖」\>「WMS 伺服器」。
2. 在「新增 WMS 伺服器」對話方塊中，鍵入要在 Tableau 中連線到的伺服器的 URL，然後按一下「確定」。

![新增 WMS 伺服器對話方塊，其中包含用於伺服器 URL 的空白欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/map_mapsources_wms1.png)

可以根據需要將任意多個地圖伺服器新增到工作簿。您新增的每個 WMS 伺服器將顯示為**「背景地圖」**功能表中的背景地圖。

### 將 WMS 伺服器另存新檔案為 Tableau 地圖來源

將 WMS 伺服器新增到工作簿後，該伺服器將隨工作簿一起儲存，並可供您與之共用工作簿的任何人使用。您還可以將 WMS 伺服器另存為可與其他人共用的 Tableau 地圖源 (.tms) 檔案，以便他們可快速連線到該地圖源，並在其自己的工作簿中使用。

有關如何將地圖另存為 Tableau 地圖源詳情，請參閱[儲存地圖來源](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_export.htm)。

## 使用 WMS 背景地圖

連線到 WMS 伺服器之後，您可以使用 Tableau 建立的 WMS 背景地圖來建立地圖檢視。

**使用 WMS 伺服器建立地圖檢視：**

1. 在 Tableau Desktop 中，選取「地圖」\>「背景地圖」，然後選取要在檢視中使用的 WMS 背景地圖。
    
    ![地圖功能表展開，其中選取背景地圖和 GeoServer Web 地圖服務。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/map_mapsources_wms4.png)
2. 向檢視中新增地理欄位。
    
    有關詳情，請參閱[Tableau 中的地圖概念](https://help.tableau.com/current/public/desktop/zh-tw/maps_build.htm)。
    
    ![新增到美國地圖檢視中的兩個地理欄位（國家/地區和州）。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/map_mapsources_wms5.png)
3. 選取「地圖」\>「地圖層」，然後選取要在檢視中顯示的地圖層。
    
    有關詳情，請參閱[自訂地圖的外觀](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm)。
    
    ![可套用於檢視的地圖層清單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/map_mapsources_wms6.png)

## 效能注意事項

WMS 伺服器的內容、速度和效能依賴於網路和 WMS 提供商。如果您的 Internet 連線中斷，或者您在限制性防火牆後面工作，則可以在組建地圖檢視時使用隨 Tableau Desktop 一起安裝的離線背景地圖來避免效能問題。您可以隨時切換回 WMS 伺服器。

**附註：** 使用離線背景地圖，您可能最多只能存取四個縮放層級。有關詳情，請參閱[選取背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm)。

## 支援的空間參照系

Tableau 自動支援下面列出的空間參照系 (SRS)/歐洲石油調查組織 (EPSG) 代碼。WMS 伺服器至少必須支援以下其中一個空間參考系才能與 Tableau 地圖功能相容。

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Tableau 中支援的 SRS/EPSG 代碼：</b></p></td></tr><tr><td><p>3857 - WGS 84/偽墨卡托投影「預設」</p><p>4326 - WGS 84</p><p>4269 - NAD83</p><p>3824 - TWD97</p><p>3889 - IGRS</p><p>4019 - 基於 GRS 80 橢圓體的未知資料</p><p>4023 - MOLDREF99</p><p>4030 - 基於 WGS 84 橢圓體的未知資料</p><p>4031 - 基於 GEM 10C 橢圓體的未知資料</p><p>4046 - RGRDC 2005</p><p>4075 - SREF98</p><p>4081 - REGCAN95</p><p>4126 - LKS94 (ETRS89)</p><p>4130 - Moznet</p><p>4140 - NAD83(CSRS98)</p><p>4148 - Hartebeesthoek94</p><p>4151 - CHTRF95</p><p>4152 - NAD83(HARN)</p><p>4163 - Yemen NGN96</p><p>4166 - Korean 1995</p><p>4167 - NZGD2000</p><p>4170 - SIRGAS 1995</p><p>4171 - RGF93</p><p>4172 - POSGAR</p><p>4173 - IRENET95</p><p>4176 - 澳大利亞南極</p><p>4180 - EST97</p><p>4189 - REGVEN</p><p>4190 - POSGAR 98</p><p>4258 - ETRS89</p><p>4283 - GDA94</p><p>4319 - KUDAMS</p><p>4612 - JGD2000</p><p>4617 - NAD83(CSRS)</p><p>4619 - SWEREF99</p><p>4627 - RGR92</p><p>4640 - RRAF 1991</p><p>4645 - RGNC 1991</p><p>4659 - ISN93</p><p>4661 - LKS92</p><p>4667 - IKBD-92</p><p>4669 - LKS94</p><p>4670 - IGM95</p><p>4674 - SIRGAS 2000</p><p>4686 - MAGNA-SIRGAS</p><p>4687 - RGPF</p><p>4693 - Nakhl-e Ghanem</p><p>4694 - POSGAR 94</p><p>4702 - Mauritania 1999</p><p>4737 - Korea 2000</p><p>4742 - GDM2000</p><p>4747 - GR96</p><p>4749 - RGNC91-93</p><p>4755 - DGN95</p><p>4756 - VN-2000</p><p>4757 - SVY21</p><p>4758 - JAD2001</p><p>4759 - NAD83(NSRS2007)</p><p>4761 - HTRS96</p><p>4762 - BDA2000</p><p>4763 - Pitcairn 2006</p><p>4764 - RSRGD2000</p><p>4765 - Slovenia 1996</p><p>102100 - WGS 84 Web 墨卡托投影（輔助球面）</p></td></tr></tbody></table>

## 另請參閱：

[使用 Mapbox 地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_mapbox.htm)

[儲存地圖來源](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_export.htm)

[匯入地圖來源](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources_import.htm)

[選取背景地圖](https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm)

[自訂地圖的外觀](https://help.tableau.com/current/public/desktop/zh-tw/maps_options.htm)