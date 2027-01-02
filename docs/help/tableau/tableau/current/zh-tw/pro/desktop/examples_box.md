---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d5ffbae8c5e2deaecf84330f81a605283b2b31b7b4d3b8c782f9fae22793576
title: Box
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52b42e90a1fc35d36c0af6b2211559dcd08d5a4fa3f5018fdd75edc9cb653fa9
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Box

本文介紹如何將 Tableau 連線到 Box 資料並設定資料來源。

## 開始之前

在開始之前，請獲取您的 Box 帳戶的電子郵件地址和密碼。

## 進行連線並設定資料來源

1. 在開始頁面上的 \[連線\] 下，按一下 \[Box\]。有關連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\] 。在 Tableau 在預設瀏覽器中開啟的索引標籤內，請執行以下操作：
    
    1. 輸入您的電子郵件和密碼，然後按一下 \[授權\]。
    2. 按一下 \[授權存取 Box\]。
    3. 收到通知時關閉瀏覽器窗口。
    4. 搜尋或選取要連線到的檔案，然後按一下 \[連線\]。
        
        **附註：**此連接器可能不支援所有檔案類型。不支援的檔案類型顯示為灰色。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 按一下工作表索引標籤以開始分析。

## 使用 Data Interpreter 清理您的資料

如果 Tableau 偵測到它可以幫助優化資料來源以進行分析，則會提示您使用資料解譯器。資料解譯器能夠偵測您可以使用的子表，並且能夠刪除以後可能會在分析中引起問題的唯一格式。有關詳情，請參閱[使用 Data Interpreter 清理 Excel、CSV、PDF 和 Google Sheets 中的資料](https://help.tableau.com/current/pro/desktop/zh-tw/data_interpreter.htm)。

## 將 Tableau 新增到您的 Box 帳戶

您可以正式啟用 Tableau 作為您的 Box 帳戶的核准應用。有關啟用此功能的資訊，請參閱 Box 網站上的 [Box 應用程式中心簡介](https://support.box.com/hc/en-us/articles/360043692634-Introducing-Box-App-Center "外部連結")。

## 限制和已知問題

Box 連接器只能連線到單一 Excel、JSON 或文字檔。

### 已知問題

- 如果在驗證階段中重複按一下 \[授權存取 Box\] ，將會產生錯誤。
- 長檔名會導致欄沒有對齊。
- 檔案視窗不會調整大小。
- 使用網頁製作或發佈至網路時，您無法在相同的工作簿中使用多個 Box 帳戶。您可以在 Desktop 中有多個 Box 帳戶連線。
- 在 Internet Explorer 11 和 Edge 中，您無法使用不安全連線 (http) 存取伺服器。請使用安全連線 (https) 或切換至其他瀏覽器。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。