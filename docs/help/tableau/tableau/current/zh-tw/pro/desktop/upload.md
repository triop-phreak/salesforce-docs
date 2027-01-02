---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f53b0c3ec4e0b9d1a20a4e1e42e65fab44d13fe03435c0a3e65e7b9a083dacf
title: 將工作簿上傳到 Tableau 站台
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/upload.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/upload.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b09f3c960afd53fe1d5f9246c088fd9cdfa4434b299c49f7fa7e0a82cebf723c
description: Upload workbooks directly to a Tableau Cloud or Tableau Server site.
---
[跳至主要內容](#main-content)

# 將工作簿上傳到 Tableau 站台

您在 Tableau Cloud 或 Tableau Server 網站中所見的大多數工作簿都是使用 Tableau Desktop 建立並發佈到 Web，或者是直接在 Web 上建立。當 Desktop 無法使用時，若您有 Creator 和 Explorer（可發佈）網站角色，就可以將 Tableau 工作簿和 Tableau 封裝的工作簿直接上傳到 Tableau Cloud 或 Tableau Server 網站。

## 將新工作簿上傳到 Tableau 網站

若要上傳工作簿：  

1. 登入到 Tableau Cloud 或 Tableau Server 上的網站。
2. 從「首頁」或「探索」頁面，選擇 「新建」\>「工作簿上傳」。
    
    ![功能表，其中包含建立新專案、工作簿或流程，或上傳現有工作簿的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/uploadworkbook.png)
3. 在開啟的對話方塊中，執行下列任一動作：
    
    - 選取「選擇檔案」，從您的電腦中選擇 .twb 或 .twbx 檔案
    - 將檔案拖放到對話方塊的上傳區域中。
    
    檔案必須為 50 MB 或更小才能上傳。
    
    ![上傳工作簿的對話方塊。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/uploadworkbook_dialog.png)
4. 在「名稱」欄位中，輸入工作簿的名稱。預設情況下，工作簿將保留檔案的名稱。
5. 選擇要發佈工作簿的專案，或保持原狀以便將工作簿發佈到預設專案。
    
    **附註：**如果專案已包含同名工作簿，則會出現一則警告。您可以覆寫現有工作簿，或將「名稱」欄位更新為其他內容。
6. 您也可以新增工作簿描述，或選取「將工作表顯示為索引標籤 」以提供索引標籤式巡覽。
    
    設定工作表索引標籤的方式也會影響權限。當工作簿將工作表顯示為索引標籤時，工作簿層級權限規則會套用至工作表。未將工作表顯示為索引標籤時，對工作簿權限所做的任何變更不會套用至個別工作表（也稱為檢視）。必須單獨設定檢視層級權限。有關詳情，請參閱[權限](https://help.tableau.com/current/server/zh-tw/permissions.htm)主題中的[設定內容權限](https://help.tableau.com/current/server/zh-tw/permissions.htm#set-permissions)索引標籤。
7. 選取「上傳」。

如果工作簿將覆寫現有工作簿，請確認您要覆寫，或選取「取消」以重新命名。

9. 成功上傳工作簿後，系統會您導向至工作簿的第一個工作表。

**附註：**上傳將發佈工作簿中的每個工作表。若要限制發佈特定工作表，請使用 Tableau Desktop 上載。

## 權限和資料來源連線

若要上載工作簿，您必須擁有發佈到網站和專案的權限。

若工作簿使用需要密碼的內嵌資料來源，則可以在發佈工作簿後內嵌認證。

若要在上傳並發佈工作簿後編輯資料來源連線，請：

- 打開工作簿進行編輯，選取「資料來源」索引標籤，接著選取「編輯連線」。
- 從「資料來源」索引標籤中，選取「動作」功能表 (...)，接著選取「編輯連線」。