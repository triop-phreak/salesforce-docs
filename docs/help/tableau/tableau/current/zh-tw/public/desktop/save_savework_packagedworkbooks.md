---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1960f43f7c35a896fd820583d142173dfbf6a3abc22f848ad2a1edf69d11686d
title: 已封裝工作簿
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/save_savework_packagedworkbooks.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/save_savework_packagedworkbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a48fc2fb1f7c9b7b754fd53576ac027baa36450bca0ef2b9675c81146f08fdad
description: Create or unpackage packaged workbooks (.twbx) in Tableau Desktop.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 已封裝工作簿

工作簿通常引用外部資源。例如，工作簿可能會引用背景影像或本機檔資料來源，例如 Excel 檔、Access 檔和 Tableau 擷取檔（.hyper）。

儲存工作簿時，也將儲存指向這些資源的連結。下次開啟該工作簿時，將自動用所有資料和影像變更來更新檢視。大多數情況下，您需要以這種方式來儲存工作簿。但是，如果排程與無權存取所引用資源或 Tableau Server 的某個人共用工作簿，則可能需要改為儲存已封裝工作簿。

已封裝工作簿包含工作簿以及所有本機檔資料來源和背景影像的副本。該工作簿不再連結到原始資料來源和影像。將以 .twbx 檔案副檔名來儲存這些工作簿。其他使用者可以使用 Tableau Desktop 或 Tableau Reader 開啟已封裝工作簿。

**附註：**.twbx 檔案的內容以純文字形式儲存。所有資料，包括可能為資料提供語義線索的篩選器值，都可以被開啟檔案的任何人讀取。

## 建立具有基於檔的資料來源的 .twbx

1. 選取「檔」>「另存為」。
2. 在「另存為」對話方塊中指定已封裝工作簿的檔案名。
3. 在「儲存類型」下拉式清單中選取「Tableau 已封裝工作簿」。
    
    ![將檔案儲存為 Tableau 打包工作簿。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/save_packaged3.png)
4. 按一下「儲存」。

預設位置為 Tableau 存放庫的 Workbooks 資料夾。不過，您可以選取將已封裝工作簿儲存到任何目錄。

已封裝工作簿中包括以下檔：

- 背景影像
- 自訂地理編碼
- 自訂形狀
- 本機 Cube 檔案
- Microsoft Access 文件
- Microsoft Excel 文件
- Tableau 擷取檔（.hyper）
- 文字檔（.csv、.txt 等）

如果您要共用的已封裝工作簿包含 Microsoft Excel 或 Access 2007 資料來源，則開啟此工作簿的人員必須在其電腦上安裝 Microsoft Excel 和 Access 2007 或 Office 2007 資料連線元件。Tableau 的 [Tableau 驅動程式](http://www.tableau.com/zh-tw/drivers)頁面上提供了這些資料連線元件。

## 建立具有並非基於檔的資料來源的 .twbx

如果工作簿包含與企業資料來源或其他並非基於檔的資料來源（例如 Microsoft SQL、Oracle 或 MySQL）的連線，則必須從資料來源中擷取資料才能將資料包括在已封裝工作簿 (.twbx) 中。

1. 在此工作簿中，以右鍵按一下「資料」窗格中的資料來源，然後選取「擷取資料」。
    
    ![含擷取資料選項的功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/SendingPackagedWorkbook_ExtractData.png)
2. 在「擷取資料」對話方塊中，按一下「擷取」按鈕以擷取資料來源中的所有資料。
    
    ![包含用於指定資料儲存和擷取設定選項的擷取資料對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/extract1.png)
    
    擷取完成後，資料來源圖示會變更，以指明擷取對該資料來源有效。存在由箭頭連線的兩個圓柱體，而不是單個圓柱體。
    
    ![提取資料窗格上的重新整理圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/SendingPackagedWorkbook_ExtractIcon.png)
3. **可選：** 對工作簿中的每個資料來源重複上述步驟。
4. 選取「檔案」\>「另存新檔」。
5. 在「儲存類型」下拉式功能表中，選取「Tableau 已封裝工作簿(\*.twbx)」。
    
    ![將檔案儲存為 Tableau 打包工作簿。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/save_packaged3.png)
    
    為所有非基於檔的資料來源建立了擷取並儲存了已封裝工作簿後，您可以傳送您的工作簿。

## 建立具有 Tableau Server 資料來源的 .twbx

如果工作簿包含與已發佈的 Tableau Server 資料來源的連線，您必須下載 Tableau Server 資料來源的本機複本，擷取其資料，然後替換與本機複本的連線才能將其包括在已封裝工作簿 (.twbx) 中。

1. 在工作簿中，以右鍵按一下「資料」窗格中的發行資料來源，然後選取「建立本機複本」。
    
    ![選取「建立本機副本」選項的功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/SendingPackagedWorkbook_localcopy.png)
    
    發行資料來源的一個副本將新增至「資料」窗格。
2. 以右鍵按一下本機複本，然後選取「擷取資料」。  
    **附註：**如果本機副本屬於已發佈的擷取，則您可以略過此步驟。
    
    ![含擷取資料選項的功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/SendingPackagedWorkbook_ExtractData.png)
3. 在「擷取資料」對話方塊中，按一下「擷取」按鈕以擷取資料來源中的所有資料。建立資料來源的擷取將允許您要與其共用工作簿的人員存取資料來源的副本。
    
    ![包含用於指定資料儲存和擷取設定選項的擷取資料對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/extract1.png)
4. 在「資料」窗格中，以右鍵按一下發行資料來源，然後選取「替換資料來源」。
    
    ![遊標懸停在「取代資料來源...」上的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/SendingPackagedWorkbook_replacedatasource.png)
5. 驗證發行資料來源是否將由本機資料來源替換，然後按一下「確定」。
    
    ![用於取代資料來源的系統對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/SendingPackagedWorkbook_replacedialogbox.png)
6. 以右鍵按一下發行資料來源，然後按一下「關閉」。
7. 選取「檔案」\>「另存新檔」。
8. 在「儲存類型」下拉式功能表中，選取「Tableau 已封裝工作簿(\*.twbx)」。
    
    ![將工作簿儲存為 Tableau 打包工作簿的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/SendingPackagedWorkbook_Twbx1.png)
    
    在建立本機複本及其擷取並儲存了已封裝工作簿之後，您可以傳送工作簿。

## 解包 .twbx

可以解包已封裝工作簿。

在 Windows 或 macOS 電腦上，使用 .zip 副檔名重新命名檔案（例如，從 myfile.twbx 重新命名為 myfile.zip），然後按兩下該檔案。

解包工作簿時，您將獲得常規工作簿文件 (.twb)，以及包含與工作簿打包在一起的資料來源和影像的資料夾。