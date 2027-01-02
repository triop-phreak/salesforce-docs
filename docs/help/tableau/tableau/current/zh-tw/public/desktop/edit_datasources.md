---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8258e947914f2adc335079e94233f482cfe0345979245f224431c34c25c90af5
title: 編輯已發佈資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aa7577f584b74c0263bca976381db976bb3438d910d4ff865be7fcd25e52536
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 編輯已發佈資料來源

假設您發佈了一個資料來源，並且您的團隊正在多個工作簿中使用該資料來源。這是一個良好的開端，但您打算進行一些可改善該資料來源的變更。在實作這些變更之前，您希望查看您打算進行的變更在 Tableau 中看起來如何。最重要的是，您需要測試變更，以確保它們不會對使用該資料來源的任何現有工作簿產生負面影響。

編輯已發佈資料來源可讓您測試變更並改善資料來源，同時將其作為單一資料來源進行維護。

**附註**：僅具有 Creator 站台角色的使用者可以在瀏覽器中編輯已發佈資料來源。

或者，可以透過在新資料來源中進行變更來_擴充_已發佈的資料來源。擴充的已發佈資料來源會在不變更原始資料來源的情況下將覆寫分層到新資料來源中，並保持與該原始資料來源的連線。有關詳情，請參閱[擴充已發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_extend_compose.htm)。

## 編輯和測試變更

無論是建立新的已發佈資料來源還是編輯現有已發佈資料來源，都可以從「資料來源」頁面建立關係並修改資料模型，而無需離開瀏覽器。然後在發佈資料來源之前使用面板測試您的變更、建立資料夾、組織階層架構以及重新命名欄位和別名。在編輯資料來源時，您將擁有與在 Tableau Cloud 中進行製作時相同的所有功能。有關詳細資訊，請參閱 [Web 製作和 Tableau Desktop 功能比較](https://help.tableau.com/current/pro/desktop/zh-tw/server_desktop_web_edit_differences.htm)。

要編輯已發佈資料來源：

1. 從「開始」或「探索」頁面，巡覽到要編輯的資料來源。
2. 按一下編輯資料來源。  
    ![編輯資料來源按鈕](/tableau/current/zh-tw/public/desktop/zh-tw/Img/edit_published_data_source.png)
3. 按一下資料來源頁面，以建立聯結或編輯架構。
4. 按一下面板工作表。
5. 從資料窗格中，建立資料夾、組織階層架構、重新命名欄位及其別名，或更新儲存在已發佈資料來源中的中繼資料。
6. 將欄位拖放到面板上，以確保變更按預期工作。
7. 按一下發佈。

就像使用工作簿一樣，若想要製作資料來源的複本，您也可以按一下發佈為。

**附註：**個人空間不支援已發佈資料來源。

## 復原變更

要還原為已發佈資料來源的最新版本：

1. 巡覽到要還原的資料來源。
2. 按一下檔案。
3. 選擇還原為已發佈。

![檔案下拉式功能表，還原為已發佈選項](/tableau/current/zh-tw/public/desktop/zh-tw/Img/revert_to_published.png)

這會還原為該資料來源的最新發佈版本。

## 瞭解支援的連線

編輯已發佈資料來源不支援在 Tableau Cloud 和 Tableau Server 中使用內嵌密碼的資料來源。

此外，資料來源頁面不可用於不受支援的已發佈資料來源連線類型，包括但不限於 .hyper 檔案類型。要查看支援哪些連線類型，請參閱 [Creator：連線到 Web 上的資料](https://help.tableau.com/current/public/desktop/zh-tw/creator_connect.htm)。

## 瞭解權限

要編輯已發佈資料來源，需要 Creator 授權，該授權對相應資料夾中的資料來源具有「儲存」或「另存新檔」權限。有關詳情，請參閱[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)。

## 編輯流程發佈的資料來源

若對流程發佈的資料來源進行編輯，變更將在下一個排程流程期間被覆寫。相反，請編輯流程中的資料來源。有關詳細資訊，請參閱[將流程發佈到 Tableau Server 或 Tableau Cloud](https://help.tableau.com/current/prep/zh-tw/prep_conductor_publish_flow.htm)。