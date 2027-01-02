---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69ad7e8b3a366bfc13f2c96aed6a4a99d9e95740e98d00b1749acad1de853140
title: 使用剪貼簿資料建立資料來源或新增新連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/clipboard_datasource.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/clipboard_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e772c942e13f435b6ab6925dad9111d5c30b46e68360b8d816d218086ecc1cf
description: Copy and paste data directly into Tableau to create a data source for quick analysis.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用剪貼簿資料建立資料來源或新增新連線

有時，為了進行某些快速分析，需要從外部源拉入資料。您可以將資料複製並直接貼上到工作簿中，而無需建立整個資料來源，然後在 Tableau 中連線。Tableau 自動建立可供您開始分析的資料來源。

在資料來源頁面上貼上資料時，Tableau 會在現有資料來源中建立一個新連線。

在工作表上貼上資料時，Tableau 會建立您可開始分析的新資料來源。以資料來源形式貼上資料時，當您儲存工作簿時，資料來源將以文字檔形式儲存到您的 Tableau 存放庫。

您可以從包括 Microsoft Excel 和 Microsoft Word 在內的多種 Office 應用程式中複製和貼上資料。還可以從網頁中複製和貼上 HTML 表。制為逗號分隔值或 Tab 字元分隔值的表可以貼上到 Tableau 中。

附註：並非所有應用程式在複製時都使用這些格式。

1. 選取所需資料並將其複製到剪貼簿中。
2. 開啟 Tableau Desktop 並執行以下操作之一：
    
    1. 在資料來源頁面上，選取 \[資料\] \> \[以連線形式貼上資料\] 或 \[以資料來源形式貼上資料\] 。
        
        ![顯示「將資料貼上為連線」和「將資料貼上為資料來源」功能表選項的「資料」下拉式功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/clipboard_datasource_datasourcepage.png)
    2. 在工作表上，選取 \[資料\] \> \[貼上\] ，以資料來源形式貼上資料。
        
        ![顯示「貼上」選單選項的「資料」下拉式功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/clipboard_datasource2.png)
3. 選取 \[檔案\] \> \[儲存\] ，儲存資料來源。
    
    儲存工作簿時，資料來源將成為現有資料來源的一部分，或新增到您的存放庫，具體情況視您選取哪種方法而定。如果以資料來源形式貼上資料，當您將工作簿另存新檔為已封裝工作簿 (.twbx) 時，資料來源將隨工作簿一起儲存。
    
    ![「已儲存剪貼板資料」圖示和對話方塊。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/clipboard_datasource6.png)