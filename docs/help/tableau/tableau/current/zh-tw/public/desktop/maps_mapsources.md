---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0eb748b8af7286e1194f8054f83f293ec1010d8d3a88a6fa5f5d56bdf0044085
title: 選取背景地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72c0c5d4da37e6ebde870ac1343b33fe3ae6d7c7cbffbad3d6d7195fa9f54099
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 選取背景地圖

Tableau 隨附安裝了一組背景地圖，您可以存取它們來建立地圖檢視。

預設情況下，Tableau 地圖顯示時會帶有 Mapbox 地圖提供的淺色背景層。

下表中描述了 Tableau 附帶安裝的八種背景地圖。

| 背景地圖 | 描述 |
| --- | --- |
| 淺色 | 一張精緻的地圖，強調標記，同時提供地理內容。所有沒有資料的區域均會顯示為白色或淺灰色。 |
| 普通 | 類似於淺色的通用地圖。沒有資料的陸地區域顯示為白色或淺灰色，水體顯示為淺藍色。 |
| 深色 | 一張精緻的地圖，強調標記，同時提供地理內容。淺色地圖的反向；沒有資料的區域顯示為黑色或深灰色。 |
| 街道 | 包含主要道路和交通網路的通用地圖。 |
| 戶外 | 包含地形和自然特徵（包括水體和公園）的通用地圖。 |
| 衛星 | 帶有全球衛星影像的風格化地圖。 |
| 離線 | 可以在未連線到網際網路時使用的地圖。此背景地圖將構成地圖的影像儲存在您的電腦上的快取中，以改進效能和離線存取。有關更多資訊，請參閱離線地圖部分。 |
| 無 | 在地圖以外的視覺效果類型上顯示緯度和經度之間資料的視覺效果。 |

## 變更背景地圖：

在 Tableau 中，選取「地圖」 > 「背景地圖」，然後選取要使用的背景地圖。

## 在 Tableau Desktop 中變更預設背景地圖（已棄用功能）

> [!WARNING]
> 
> **附註：**變更預設背景地圖是一項舊版功能，僅適用於 Tableau Desktop 上的 WMS 地圖。我們不建議使用此功能。

可以選擇將預設背景地圖設定為 Web 地圖服務 (WMS) 或離線地圖。要瞭解有關使用 WMS 地圖的詳細資訊，請參閱[使用 Web 地圖服務 (WMS) 伺服器](https://help.tableau.com/current/pro/desktop/zh-tw/maps_mapsources_wms.htm)。

指定預設背景地圖：

1. 在 Tableau Desktop 中，選取「地圖」 > 「背景地圖」 > 「新增 WMP 地圖…」或「離線」。
2. 選取「地圖」 > 「背景地圖」 > 「設定為預設值」，將選定的背景地圖設定為預設值。

背景地圖會自動儲存為 Tableau 地圖來源 (.tmsd) 檔案，並放置在「我的 Tableau 存放庫」的 Mapsources 資料夾中

。現在它是所有新工作表的預設背景地圖。

## 使用離線背景地圖

您可以使用 Tableau Desktop 附帶的離線背景地圖在地圖檢視中離線建立和檢查資料。

**使用離線背景地圖：**

- 在 Tableau 中，選取 \[地圖\] \> \[背景地圖\] \> \[離線\]

**附註：**離線背景地圖使用存儲在電腦上的地圖影像。可在以下位置找到這些影像：

- 在 Windows 上：`C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- 在 Mac 上：`//Applications/<Tableau Version>.app/Contents/install/local/maps`

但是，有若干動作都需要 Tableau 檢索可能未存儲的地圖影像。若新的地圖影像未儲存在您的電腦上，則在重新連線到 Tableau 隨附的線上地圖之前，您將無法載入地圖。

如果希望執行以下一項或多項操作，您可能需要重新連線到連線地圖：

- 開啟或關閉圖層 - 若您決定開啟未儲存在快取中的圖層，Tableau 需要連線以擷取必要的資訊。
- 放大或縮小 - 放大或縮小地圖需要不同的地圖影像。若快取中不存在指定縮放層級的影像，Tableau 需要擷取更新的地圖。
- 平移 — 平移有時需要新的地圖影像。若您離線工作並且快取中沒有儲存必要的地圖影像和圖例，則不會載入新影像和圖例。

**重新連線到 Tableau 地圖：**

- 在 Tableau Desktop 上，選取 \[地圖\] \> \[背景地圖\] \> \[Tableau\]

附註：若將地圖設定為離線，然後發佈工作簿，則發佈的工作簿仍將使用離線儲存的地圖，並具有前面提到的離線地圖的所有功能和限制。