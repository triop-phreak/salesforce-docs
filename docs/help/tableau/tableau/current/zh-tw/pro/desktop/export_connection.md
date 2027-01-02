---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0eb6d7842cfa1a3f332c59996b242f47ab0ceed5fd74a0a3d86a7ac3a36a7381
title: 儲存資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/export_connection.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/export_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2434b85a67d79fdf9c62ab3781e31f414202b0ac883e67aa9fea6540964a1306
description: Save a data source to a .tds or .tdsx file to reuse or share locally.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 儲存資料來源

如果您建立了可能要與其他工作簿一起使用或要與同事共用的資料連線，則可以將資料來源匯出（儲存）到檔案中。如果已將聯合資料表、預設屬性或自訂欄位（如組、集、計算欄位和分桶欄位）新增到 \[資料\] 窗格中，則也可能需要這樣做。

**附註：** 本主題介紹在不發佈到 Tableau Server 或 Tableau Cloud 的情況下如何儲存在本機重新使用的資料來源。有關在伺服器上共用資料來源的資訊，請參閱 [\[發佈資料來源和工作簿\]](https://help.tableau.com/current/pro/desktop/zh-tw/publish_overview.htm) 。

## 用於儲存本機資料來源的選項

您可以將資料來源儲存為以下格式之一：

![匯出連線圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/export_connection3.png)資料來源（.tds） - 僅包含連線到資料來源所需的資訊，包括以下內容：

- 資料來源類型
- 在資料來源頁面中指定的連線資訊；例如，資料庫伺服器位址、埠、本機檔案的位置、表
- 組、集、計算欄位、資料桶
- 預設欄位屬性；例如，數位格式、彙總和排序順序

如果將使用資料來源的每個人都可以存取連線資訊中定義的底層檔或資料庫，請使用此格式。例如，基礎資料是電腦上的 CSV 檔案，您是唯一使用它的人；或者資料託管在雲端平台上，您的同事們都擁有與您相同的存取權限。

![匯出連線圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/export_connection4.png)打包資料來源 (.tdsx) - 包含資料來源 (.tds) 檔案中的所有資訊以及任何基於本機檔案的資料或擷取的副本。

打包的資料來源是單個壓縮檔案。如果您想要與無權存取連線資訊中所定義的基礎資料的人分享您的資料來源，請使用此格式。

## 儲存資料來源

1. 在 Tableau Desktop 中，開啟工作簿，該工作簿具有要儲存為檔案的資料的連線。
2. 在 \[資料\] 窗格頂端，以右鍵按一下（在 Mac 上，Control + 按一下）資料來源的名稱，然後選取 \[新增到已儲存的資料來源\] 。
3. 輸入檔案名，選取檔案類型（.tds 或 .tdsx），然後按一下 \[儲存\] 。

## 連線到您的資料來源

預設情況下，Tableau 會將 .tds 和 .tdsx 檔儲存到 Tableau 存放庫以下的 \[資料來源\] 資料夾中。使用預設位置時，可以在 \[連線\] 窗格上連線到資料來源。

![連線功能表，其中包含標示為「銷售連線」的醒目提示按鈕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/export_connection2.png)

如果您指定了不同的位置，則可以透過選取 \[檔案\] \> \[開啟\] 並巡覽到資料來源來連線到資料來源。

## 基礎資料位置變更後更新資料來源

如果您移動本機資料檔案，並且 .tds 檔包含對該本機資料檔案的引用，那麼當您嘗試在 Tableau 中開啟資料來源時，系統將會提示您找到或替換原始資料來源。如果替換原始資料來源，則替換資料的類型必須與原始資料來源的類型相同（例如，Excel 或 MySQL）。為了避免儲存特定的檔路徑，請將資料來源另存新檔為 .tdsx 檔案。