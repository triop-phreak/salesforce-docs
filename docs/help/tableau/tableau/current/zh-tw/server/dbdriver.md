---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b53e07770c775e203b7893db65168f12eca2400e93797ebb973b95bf0c796f65
title: 資料庫驅動程式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/dbdriver.md
canonical_url: https://help.tableau.com/current/server/zh-tw/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58876ce015411c6eb93380173097ca0245a409469b58bb21df352ea3f08dfef9
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[跳至主要內容](#main-content)

# 資料庫驅動程式

Tableau 連接器需要驅動程式來與資料庫通訊。您必須安裝要連線到的資料來源的驅動程式，然後才能從 Tableau Server 連線到資料來源。您可以在[驅動程式下載頁面](https://www.tableau.com/zh-tw/support/drivers)上找到所有支援的連接器的驅動程式連結和安裝說明。

**重要提示：**從版本 2023.1.0 開始，若要使用內建[管理檢視](https://help.tableau.com/current/server/zh-tw/adminview.htm)，則必須安裝 PostgreSQL 驅動程式。可以在[驅動程式下載頁面](https://www.tableau.com/zh-tw/support/drivers)上找到驅動程式。

## 在多節點伺服器中安裝驅動程式

您需要在 Tableau Server 叢集中的初始節點上安裝資料來源的驅動程式。若在多個節點上安裝 Tableau Server，則也必須在執行下列任一流程的每個節點上安裝驅動程式：

- 應用程式伺服器 (Vizportal)
- 背景程式
- 資料伺服器
- VizQL Server

## 在更新驅動程式之前停止伺服器

更新驅動程式時，我們建議您先停止 Tableau Server，然後再安裝新驅動程式版本並解除安裝舊驅動程式版本。可能並非所有驅動程式都需要這樣做，但停止伺服器可確保所有連線都使用更新的驅動程式，而不會發生衝突。