---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65d3bd64c3fbc51945768f7f66c55c0f8d92cec943288ea571ebda3a29fa020c
title: 建立或開啟工作簿
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53216ca7a2ab3816abe749a16c07e0e2e1c73ee7eef7903ee125d790cdedd601
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 建立或開啟工作簿

工作簿包含一個或多個工作表，每個工作表都可以是工作表、儀表板或本文。您可以使用工作簿組織、儲存、共用和發佈您的結果。

- [建立或開啟工作簿](#open-workbook-windows)
- [開啟資料連線在 Mac 上不受支援的工作簿](#open-workbook-mac)
- 本機[從伺服器開啟發佈的工作簿](#open-from-server)

## 建立或開啟工作簿

開啟 Tableau 時，會自動開啟一個新的空白工作簿。

**若要建立新工作簿**，請選取「檔案」\>「新增」。

**若要開啟現有工作簿**，請按一下開始頁面上的工作簿縮圖影像。

可同時開啟多個工作簿。每個工作簿均顯示在其自己的視窗中。

**備註：**當您在 Mac 上使用 Tableau Desktop 開啟多個工作簿時，將建立應用程式的多個執行個體，每個執行個體在 Dock 中都有自己的圖示。這不同於典型的 Mac 應用程式列為，其中應用程式的一個執行個體處理所有開啟的文件。

## 開啟資料連線在 Mac 上不受支援的工作簿

在 Mac 中使用 Tableau Desktop 時，您可能需要開啟 Windows 工作簿，其中包含 Mac 上的 Tableau Desktop 不支援的資料來源為此，請按以下步驟進行操作：

1. 在 Windows 上的 Tableau Desktop 中，將工作簿另存新檔為擷取。若要建立和儲存擷取，請在「資料」功能表中選取一個資料來源，然後選取「擷取資料」。

![Mac OS 上擷取資料路徑。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/extract_data_macQSG.png)

3. 開啟在 Mac 上的 Tableau Desktop 中儲存的擷取檔 (.hyper)。

## 從伺服器開啟發佈的工作簿

如果已為已發佈工作簿的「下載/儲存存新檔」權限，則可以使用 Tableau Desktop 從伺服器開啟該工作簿。從伺服器開啟工作簿並進行變更時，可將其儲存到電腦，或者如果在您擁有「編輯」權限，可將變更直接儲存在伺服器上。

**從伺服器開啟工作簿**

1. 選取「伺服器」\>「開啟工作簿」。
    
    ![含登出、開啟工作簿、發佈工作簿、建立使用者篩選器和存取 Tableau Public 選項的下拉式功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/open1.png)
2. 如果您尚未登入到 Tableau Server 或 Tableau Cloud，請在出現提示時登入。
    
    如果不確定如何登入到您使用的伺服器，請參閱[從 Tableau Desktop 登入至 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm)。
3. 在「從 Tableau Server 中開啟工作簿」對話方塊中，選取要開啟的工作簿，然後按一下「開啟」。
    
    **提示：** 您可以使用「尋找」下拉清單或「搜尋」方塊來瀏覽或搜尋所需的工作簿。也可以搜尋站台上的所有工作簿，或者按標記、發佈者、專案或已發佈的工作簿尋找。