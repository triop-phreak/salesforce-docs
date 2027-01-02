---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1df63d46ecb51045afd4acdfd3d06594d8211ea035395da4639500c4dfb5a0b9
title: 下載檢視和工作簿
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f944e491fd3c76bc84bdf37dba1f74703d747fd57c7cf48bd508714a4cb31e3b
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 下載檢視和工作簿

**附註：**如要連結到其他格式的檢視，而不是下載這些檢視，請改成參閱[檢視的 PNG、PDF 或 CSV 連結](https://help.tableau.com/current/pro/desktop/zh-tw/link_view.htm)。或者，如果您使用 Tableau Desktop，請參閱[匯出檢視](https://help.tableau.com/current/pro/desktop/zh-tw/save_export_image.htm)和[匯出資料](https://help.tableau.com/current/pro/desktop/zh-tw/save_export_data.htm)。

1. 在 Tableau Cloud 或 Tableau Server 的檢視頂端，按一下「下載」。或者，按一下頁面上顯示的下載按鈕 ![下載圖示，以帶有向下箭頭的矩形表示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/download_icon.png)。
    
    ![下載圖示，其中包含選擇下載格式的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/export1_92.png)
2. 選取下載格式：
    
    **附註：**可用的下載格式取決於 Tableau 內容所有人和網站管理員授予的權限。
    
    ![下載內容功能表，其中醒目提示「下載 PowerPoint」的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/export_pp_online2.png)
    
    - **影像**：以 .png 格式下載檢視的影像。目前套用於 Tableau 的任何篩選器、參數或選取項目都會反映在下載的影像中。有關包含擴充功能或 Pulse 物件的檢視，請參閱[匯出包含擴充功能和 Pulse 物件的檢視](#Exportin)。
    - **資料**：在瀏覽器視窗中開啟一個新索引標籤，並顯示檢視的匯總和詳細資料。您可以隨後以逗號分隔值 (.csv) 檔形式下載資料。
        
        從儀表板中下載時，請先按一下包含所需資料的特定工作表。
    - **交叉表**：開啟對話視窗以選取下載選項。若正在檢視儀表板，請從儀表板上選取要下載的工作表。在「選取格式」下，選取「.csv」或 Microsoft Excel .xlsx。
        
        對於儀表板，將列出所有工作表，包括隱藏的工作表。
        
        目前套用於 Tableau 的任何篩選器、參數或選取項目都會反映在下載的交叉表中。
    - **PDF**：開啟對話視窗以選取下載選項。在**「包括」**下，選取要下載的工作簿部分。選取此檢視或工作簿或儀表板中的特定工作表，或選取全部。選取 \[縮放\] 以控制 PDF 上影像的外觀。選取紙張尺寸和方向。
        
        如果將儀表板下載為 PDF 格式，則不會包括網頁對象。
    - **PowerPoint**：在 PowerPoint 簡報中，將所選工作表下載為各個投影片上的圖像。對於未加索引標籤的檢視，您只能選擇目前可見的內容。但是，如果選取「工作簿中的特定工作表」，則可選擇儀表板窗格中可見的隱藏工作表。如果您選擇本文工作表，則所有本文點都將以個別的投影片匯出。
        
        目前套用於 Tableau 的任何篩選器、參數或選取項目都會反映在匯出的簡報中。產生的 PowerPoint 檔案將包含一個標題投影片，該檔案將使用工作簿的名稱及檔案產生的日期。該標題是在 Tableau Cloud 或 Tableau Server 中開啟工作簿的超連結。
    - **Tableau 工作簿**：下載您可使用 Tableau Desktop 開啟的工作簿。（作為替代方案，您可以在 Tableau Desktop 中選取「伺服器」\>「開啟工作簿」。）
        
        您可以選取將工作簿下載到不同版本的 Tableau 或者使工作簿保持為當前版本。舉例來說，若需要在 Tableau Desktop 2022.2 中開啟工作簿，請選取「Tableau 2022.2」。有關版本相容性的資訊，請參閱[使工作簿相容於舊版本](https://help.tableau.com/current/pro/desktop/zh-tw/publish_version_compatibility.htm)。
        
        下載工作簿和檢視時，.twb 或 .twbx 檔案的內容以純文字形式儲存。所有資料，包括可能為資料提供語義線索的篩選器值，都可以被開啟檔案的任何人讀取。

## 匯出包含擴充功能和 Pulse 物件的檢視

從 Tableau 版本 2026.1 開始，Tableau Cloud 中的影像匯出支援視覺效果擴充功能、儀表板擴充功能和 Pulse 儀表板物件，適用於影像下載、訂閱和 REST API 匯出。PDF 和 PowerPoint 匯出不支援這些物件，可能會顯示為空白。

### 匯出的內容

- **Tableau Cloud：**匯出中僅包含 Tableau 受信任的擴充功能和 Pulse 物件。已啟用網路的擴充功能不會被轉譯。
- **Tableau Server：**匯出包含在您組織的網路原則下可透過 Web 內容快照服務存取的內容，其中包含已啟用網路的擴充功能、網頁物件和 Web 影像物件。不支援 Pulse 物件。
- Tableau Desktop：影像匯出支援儀表板擴充功能，但不支援視覺效果擴充功能。

### 轉譯狀態和製作

- 匯出會反映已發佈的狀態或已儲存的自訂檢視。手動選取或暫時的醒目提示不會保留。
- 在 Web 製作中，您必須先儲存工作簿，這些物件才會出現在下載中。

### Tableau Server 經過改善的影像匯出

從 Tableau 版本 2026.3.1 開始，Tableau Server 包含 Web 內容快照服務，用於在 Windows 和 Linux 上匯出包含 Web 轉譯內容之檢視的影像。

- **運作方式：**檢視包含舊版匯出無法擷取的 Web 轉譯內容時，服務會透過伺服器用戶端載入檢視，並產生快照影像 (PNG)。
- **網路邊界：**在 Tableau Server 中，此服務會遵循您組織的網路原則和防火牆設定。
- **TSM 控制項：**預設會執行一個執行個體。您可以跨多個節點進行擴充，或停用服務以僅使用舊版匯出。

**附註：** 下載超大量的資料可能會影響伺服器效能或者無法成功完成。執行大量匯出作業或從複雜檢視產生匯出時，請驗證輸出。