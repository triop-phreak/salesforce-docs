---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d123c410b7fcc3b9402f2cadd34f6b51872dd1aaf46bcc88ccf8e39d5c032259
title: 無法識別地圖位置
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/custom_geocoding.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/custom_geocoding.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7da64747e08b8a32849f466d6f398a34e47a4094fe706aab19796b6275521917
description: Geocode locations Tableau doesn't recognize by importing custom latitude and longitude data.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Tableau 無法識別和在地圖上繪製的地理編碼位置

如果有 Tableau 無法對應的位置，例如街道位址，則可以對這些位置進行自訂地理編碼。自訂地理編碼意味著您為您的位置指派緯度和經度座標，使 Tableau 能夠準確繪製它們。它還允許建立在 Tableau 中建立地圖檢視時可以使用的自訂地理角色。

例如，如果您的資料包含國家/地區、州/省和街道位址資料，則 Tableau Desktop 會按國家/地區和州/省層級對資料進行地理編碼，但它將無法識別街道位址資料。在這種情況下，您可以為街道位址資料建立一個自訂地理角色，以便可以在 Tableau 中的地圖檢視上繪製該資料。

請按這些步驟操作瞭解如何自訂資料地理編碼。

**開始之前**：自訂您的資料地理編碼可能很棘手。我們建議您查閱[指派地理角色](https://help.tableau.com/current/public/desktop/zh-tw/maps_geographicroles.htm)主題，以在開始之前瞭解更多關於 Tableau 可識別的地理角色和資料類型的資訊。

## 步驟 1：使用位置資料建立 CSV 檔案

自訂資料地理編碼的第一步是建立要匯入到 Tableau 中的 CSV 檔案。根據您是要[擴展現有的地理階層結構](#ExtendRole)、[新增新地理角色](#AddRole)、還是要向 Tableau [新增新的階層結構](#AddHierarchy)，此檔案的內容會有所不同。

但是，以下兩點適用於所有自訂地理編碼檔案：

- .CSV 檔案必須包含 \[Latitude\] 和 \[Longitude\] 列。
- Latitude 和 Longitude 值必須是實數。在指定這兩個值時，確保包含至少一個小數位。

#### 擴展現有角色

Tableau 中的內置地理角色包含一些分層結構，您可以將它們擴展以包含與資料相關的位置。例如，\[Country（國家/地區）> State/Province（州/省）\]的現有分層結構可能不包含資料中的所有州/省。可以擴展此層級以包含缺少的市/縣。

此地理編碼類型的匯入檔應包含在分層結構中位於您擴展的層級上面的每個層級。例如，如果要擴展（將資料新增至）「州/省」地理角色，則現有「州/省」階層結構會具有對應於「國家/地區」與「州/省」以及「緯度」與「經度」的欄。

![提供英格蘭、蘇格蘭、威爾斯和北愛爾蘭的緯度和經度座標的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/extending_1.0.png)

在匯入檔案中，列的名稱定義了地理角色。在擴展現有角色時，欄名稱必須與您要擴展的階層中的現有地理角色相符。這將確保將新的位置新增至正確的角色和階層中。

有關如何在匯入檔案中組織階層的資訊，請參閱下表。

<table style="margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">內置的分層結構</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">要包含在 .CSV 檔案中的列（順序為從左到右）</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>州/省</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province, City</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>州/省</p><p>City</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province, County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>州/省</p><p>County</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), ZIP Code/Postcode</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>郵遞區號</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), Area Code</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Country (Name)</p><p>地區代碼</p><p>Latitude</p><p>Longitude</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Country (Name), CBSA</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Country (Name)</p><p>CBSA</p><p>Latitude</p><p>Longitude</p></td></tr></tbody></table>

除了包含 \[Country (Name)\] 列之外，還可以根據需要包含以下列： \[Country 2 char (ISO 3166-1)\] 、 \[Country 3 char (ISO 3166-1)\] 和 \[Country (FIPS 10)\] 。如果包含這些列，則它們應以任意順序剛好位於 \[Country (Name)\] 列的右側。

**附註：**階層中的最高層級為「國家/地區」，不能將其擴展以包含更高層級（如 「洲際」等）。

#### 新增新角色

若要將新的地理角色新增到 Tableau 內的現有地理分層結構中，請設定匯入檔案的格式，以包含這些新角色及其父角色。

在將新角色新增到現有的分層結構中時，這些角色的匯入檔必須包含對應於現有分層結構中的每個層級的列。有關要包含在每個地理階層中所含欄的詳細資料，請參閱《擴展現有角色》部分中的[內建階層表](#BuiltIn)。

下表是包含北美隕石坑撞擊位置的匯入檔案範例。匯入以下檔案會將地理角色「隕石坑名稱」新增至現有「國家（名稱），州/省」階層中。請注意，對應於國家/地區的列名稱與現有 \[Country (Name)\] 地理角色相符。

![列出了 10 個隕石坑的名稱、它們所在的美國州或加拿大省、緯度和經度座標以及國家的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/add_new_roles.png)

建立匯入檔案後，將此檔案另存新檔為逗號分隔 (.csv) 檔（如果在 Mac 電腦上則另存新檔為 Windows 逗號分隔檔），並儲存在電腦中的資料夾中。

## 步驟 2：將自訂地理編碼檔案匯入 Tableau Desktop

建立含自訂地理編碼的 .csv 檔案後，可以將該檔案匯入 Tableau。

1. 開啟 Tableau Desktop 並巡覽到新的或現有的工作表。
2. 選取 \[地圖\] \> \[地理編碼\] \> \[匯入自訂地理編碼\] 。
3. 在 \[匯入自訂地理編碼\] 對話方塊中，按一下文字欄位右側的按鈕，以瀏覽到儲存了匯入檔案的資料夾。此資料夾中的所有檔均將匯入 Tableau 中。

![匯入自訂地理編碼對話方塊，其中包含從電腦匯入檔案的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_geocoding6.png)

5. 按一下「匯入」。

自訂地理編碼資料將匯入到工作簿中，並且新地理角色變為可用。

#### Tableau 在哪裡存儲我的自訂地理編碼資料？

在匯入自訂地理編碼時，資料存儲在 Tableau 存放庫內的 \[本機資料\] 資料夾中。若要匯入自訂地理編碼，Tableau 存放庫必須位於本機硬碟上。自訂地理編碼之後可用於所有工作簿。

將自訂地理編碼檔儲存在本機電腦上的一個單獨資料夾中。如果有多組不同的自訂地理編碼檔案，則將每組檔儲存在各自的資料夾名稱下。

可以透過按一下 \[地圖\] \> \[地理編碼\] \> \[移除自訂地理編碼\] 來移除 Tableau 存放庫中存儲的自訂地理編碼。此操作不會從已封裝工作簿中移除地理編碼，而是從我的 Tableau 存放庫內的「本機資料」資料夾中將其移除。

#### 儲存工作簿時我的自訂地理編碼資料會發生什麼情況？

在將工作簿儲存為已封裝工作簿時，自訂地理編碼資料會隨工作簿一起打包。在開啟已封裝工作簿時，可以將該工作簿中的自訂地理編碼匯入您自己的 Tableau 存放庫中。

**附註：** 匯入新的自訂地理編碼檔將會替換以前匯入 Tableau 中的任何自訂地理角色。

## 步驟 3：為欄位指派地理角色

將自訂地理編碼匯入您的工作簿後，自訂地理角色會變為可用。下一步是將這些地理角色指派給您的資料來源中的欄位。

例如，如果決定新增一個新的地理角色，以列出北美隕石坑的緯度和經度座標，則可以將該地理角色指派給資料來源中列出北美隕石坑名稱的欄位，因此在用該欄位建立地圖檢視時，會在地圖檢視上的正確位置繪製隕石坑。

若要將自訂地理角色指派給欄位，請在 \[資料\] 窗格中按一下該欄位旁邊的資料類型圖示，並選取 **\[地理角色\]** 。下一步，從清單中選取一個自訂的地理角色。

![含兩個內容功能表的資料表；第一個標記為「地理角色」並選取「無」選項，第二個標記為「火山口名稱」，選項包括「無」、「機場」和「區號（美國）」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/add_new_roles2.png)

現在，您準備開始用自訂的地理角色組建地圖檢視。有關組建地圖檢視的詳細資料，請參閱[Tableau 中的地圖概念](https://help.tableau.com/current/public/desktop/zh-tw/maps_build.htm)。

## 另請參閱

[資料混合與自訂地理編碼](https://help.tableau.com/current/public/desktop/zh-tw/maps_customgeocode_datablend.htm)

[混合地理資料](https://help.tableau.com/current/public/desktop/zh-tw/maps_customgeocode_ex_datablend.htm)