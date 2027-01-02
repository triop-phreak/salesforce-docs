---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 527c1607bd0e746844008e1e05a3c9231bc14961bfbb7cbe6e18f4b51dca84a5
title: 從 Tableau Desktop 將檢視匯出到另一個應用程式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/save_export_image.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/save_export_image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8605ec2b4cdcd834f9ee9372309c6c34b49b73dd4b776bba7efff270bded2dfe
description: Export views from Tableau Desktop as images, PowerPoint, or PDF.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 從 Tableau Desktop 將檢視匯出到另一個應用程式

從 Tableau Desktop 將檢視與工作簿匯出到簡報、報告或 Web 頁面中有幾種方法可選。

**附註：**如果您使用 Tableau Cloud 或 Tableau Server，請參閱[下載檢視和工作簿](https://help.tableau.com/current/pro/desktop/zh-tw/export.htm)以及[檢視的 PNG、PDF 或 CSV 連結](https://help.tableau.com/current/pro/desktop/zh-tw/link_view.htm)。

## 將檢視複製為影像

您可以將個別檢視快速複製為影像並貼到另一個應用程式中，例如 Microsoft Word 或 Excel。如果要在 macOS 上使用 Tableau Desktop，您在剪貼簿上複製的是 TIFF（標記影像檔案格式）影像。在 Windows 上，您複製的是 BMP（點陣圖）影像。

1. 選取 \[工作表\] \> \[複製\] \> \[影像\] 。
2. 在「複製影像」對話方塊中，選取要包括在影像中的元素。如果檢視包含圖例，請在「影像選項」下選取圖例版面配置。
3. 按一下 \[複製\] 。
4. 開啟目標應用程式，並貼上剪貼簿的影像。

## 將檢視匯出為影像檔案

要建立可以重複使用的影像檔案，請匯出（而非複製）檢視。可以在 macOS 或 Windows 上選擇 BMP、JPEG、PNG 或 SVG 影像檔案格式。但是請注意，SVG 會將 Tableau 字型（Tableau Regular、Tableau Semibold 等）替換為類似的字型。

1. 選取 \[工作表\] \> \[匯出\] \> \[影像\] 。
2. 在「匯出影像」對話方塊中，選取要包括在影像中的元素。如果檢視包含圖例，請在「影像選項」下選取圖例版面配置。
3. 按一下「儲存」。
4. 在「儲存影像」對話方塊中，指定檔案位置、名稱和格式。然後按一下「儲存」。

## 匯出為 PowerPoint 簡報

將工作簿匯出到 Microsoft PowerPoint 格式時，所選工作表將在個別的投影片上轉換成靜態 PNG 影像。如果您匯出本文工作表，則所有本文點都會以個別的投影片匯出。目前套用於 Tableau 的任何篩選器都會反映在匯出的簡報中。

**提示：**如要最佳化 PowerPoint 的儀表板，請在「儀表板」索引標籤上選取**「大小」**\>「固定大小」\>**「PowerPoint (1600 x 900)」**。

如何將工作簿匯出到 PowerPoint：

1. 選取 **\[檔案\]** ＞ **\[匯出為 PowerPoint\]**。
2. 選取要加入簡報的工作表（可以包含隱藏的工作表）。
    
    匯出的 PowerPoint 檔案會反映工作簿的檔案名稱，標題投影片也會指出工作簿名稱和檔案產生日期。

**提示**：選擇**「檔案」**\>**「頁面設定」**以顯示或隱藏個別工作表的標題、檢視、圖例和輔助字幕。（上述「顯示」部分中的選項無法在儀表板使用。）

## 匯出至 PDF

若要建立嵌入 Tableau 字型的向量檔案，請列印到 PDF。使用「檔案」\>「頁面設定」對話方塊自訂頁面元素的版面配置後，選擇「檔案」\>「列印到 PDF」。如需詳細說明，請參閱[列印來自 Tableau Desktop 的檢視](https://help.tableau.com/current/pro/desktop/zh-tw/printing.htm)。