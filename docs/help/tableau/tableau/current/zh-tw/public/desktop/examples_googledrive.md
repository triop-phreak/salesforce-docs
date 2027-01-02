---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 708d95c6197fa78363cfc00d5bcf30979499e52279c85e70c8557199cf7782bd
title: Google 雲端硬碟
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 107ab0fffc6cbefb1e9324711b1b72cb910ca032827f60db0796d16617939970
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Google 雲端硬碟

本文介紹如何將 Tableau 連線到 Google 雲端硬碟並設定資料來源。

**附註：**自 2023.1 起，Google 雲端硬碟支援共用檔案。

## 開始之前

在開始之前，請收集以下連線資訊：

- Google 電子郵件地址和密碼

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下選取「Google 雲端硬碟」。有關資料連線的完整清單，請在「至伺服器」下面選取「更多」。在 Tableau 在預設瀏覽器中開啟的索引標籤內，請執行以下操作：
    
    1. 使用您的電子郵件或電話登入 Google 雲端硬碟，然後選取「下一步」以輸入您的密碼。如果列出了多個帳戶，請選取具有您要存取的 Google 雲端硬碟資料的帳戶，如果尚未登入，請輸入密碼。
    
    ![Google 雲端硬碟登入畫面。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/example_googlesheets_signin.png)
    
    3. 選取「允許」，以便 Tableau Desktop 能夠存取您的 Google 雲端硬碟資料。
    4. 收到通知時關閉瀏覽器窗口。
    5. 從清單中選取檔案，或者使用文字方塊按名稱或 URL 搜尋檔案，然後選取**「連線」**。還可以在「與我共用」或「共用硬碟」索引標籤下選取檔案。
        
        ![將 Google 雲端硬碟上的資料連線到 Tableau。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/connect_to_google_drive.png)
        
        **附註：**此連接器可能不支援所有檔案類型。不支援的檔案類型顯示為灰色。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。例如，使用可幫助其他資料使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 如果 Google 雲端硬碟檔案具有一個表，請選取工作表索引標籤開始進行分析。

## 關於 .ttde 和 .hhyper 檔案

在電腦的目錄中巡覽時，您可能會注意到 .ttde 或 .hhyper 檔案。當您建立連線至資料的 Tableau 資料來源時，Tableau 會建立 .ttde 或 .hhyper 檔案。此檔案（也稱為陰影擷取）用於幫助提高 Tableau Desktop 中資料來源載入的速度。儘管陰影擷取包含類似於標準 Tableau 擷取的基礎資料和其他資訊，但陰影擷取將以其他格式儲存，並且無法用於恢復資料。

**附註**：2024.2 之後的 Tableau 版本不再支援 .tde 檔案。所有擷取現在均為 .hyper 格式。

## 排查 Google 雲端硬碟問題

附註**：** Google 雲端硬碟停用了嵌入式密碼功能。而是使用嵌入式 <username>。

### Google 雲端硬碟中的資料限制

對於在 Google 試算表中建立或轉換為 Google 試算表的試算表，Google 雲端硬碟可支援有限數量的儲存格（達數百萬）。有關詳情，請參閱 Google 雲端硬碟說明中的[可在 Google 雲端硬碟中存放的檔案](https://support.google.com/drive/answer/37603)。

### 多個帳戶的連線

使用 Web 製作或發佈至 Web 時，無法使用多個 Google 雲端硬碟帳戶，即便使用不同的連線。您可以在 Desktop 中有多個 Google 雲端硬碟帳戶連線。

### Internet Explorer 11 和 Edge 的 Web 製作

在 Internet Explorer 11 和 Edge 中，您無法使用不安全連線 (http) 存取伺服器。請使用安全連線 (https) 或切換至其他瀏覽器。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/public/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/public/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。