---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 393ac512e9b5be818f0fdafc9e50a4e906b2b61bc798657ffcc58046422be7bc
title: Dropbox
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53b11365d9037a3872ddaffa841106216d79c0b246a3e112df31e08f9eb2f83d
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Dropbox

本文介紹如何將 Tableau 連線到 Dropbox 資料並設定資料來源。

**附註：**目前無法透過 Dropbox 連接器使用「團隊」資料夾。

## 開始之前

在開始之前，請獲取您的 Dropbox 帳戶的電子郵件地址和密碼。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[Dropbox\]。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。在 Tableau 在預設瀏覽器中開啟的索引標籤內，請執行以下操作：
    
    1. 輸入您的電子郵件和密碼，然後選取 \[登入\]。
    2. 選取 \[允許\] ，讓 Tableau Desktop 能夠存取您的 Dropbox 檔案和資料夾。
    3. 收到通知時關閉瀏覽器窗口。
    4. 搜尋或選取要連線到的檔案，然後選取 \[連線\]。
        
        **附註：**此連接器可能不支援所有檔案類型。不支援的檔案類型顯示為灰色。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 選取工作表索引標籤以開始分析。

附註：Tableau 不支援 Dropbox 中的 Pivot 資料表。

## 使用 Data Interpreter 清理您的資料

如果 Tableau 偵測到它可以幫助優化資料來源以進行分析，則會提示您使用資料解譯器。資料解譯器能夠偵測您可以使用的子表，並且能夠刪除以後可能會在分析中引起問題的唯一格式。有關詳情，請參閱[使用 Data Interpreter 清理 Excel、CSV、PDF 和 Google Sheets 中的資料](https://help.tableau.com/current/pro/desktop/zh-tw/data_interpreter.htm)。

## Dropbox 問題疑難排解

### 多個帳戶的連線

使用網頁製作或發佈至網路時，您無法在相同的工作簿中使用多個 Dropbox 帳戶。您可以在 Desktop 中有多個 Dropbox 帳戶連線。

### Internet Explorer 11 和 Edge 的 Web 製作

在 Internet Explorer 11 和 Edge 中，您無法使用不安全連線 (http) 存取伺服器。請使用安全連線 (https) 或切換至其他瀏覽器。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。