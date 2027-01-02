---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97ea0e3d199b213e971f0fc2c0e6113c4c6db37d3b1397c1051534de40d422f9
title: 複製步驟、動作和欄位
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/prep/prep_copy_reuse_steps.md
canonical_url: https://help.tableau.com/current/prep/zh-tw/prep_copy_reuse_steps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caa6d32da05006fb1cdda2b71ef6f326c4fec3813584dc009a6abbfdb991f503
description: Copy and reuse steps, actions, and fields across Tableau Prep flows.
---
[跳至主要內容](#main-content)

# 複製步驟、動作和欄位

**附註**：從版本 2020.4.1 開始，現在可以在 Tableau Server 和 Tableau Cloud 中建立和編輯流程。除非特別說明，否則本主題中的內容適用於所有平台。有關在 Web 上製作流程的詳情，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/prep_web_auth.htm) 和 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/prep_web_auth.htm) 說明中的 **Web 版 Tableau Prep**。

在清理資料時，您通常會在整個流程中反復執行相同的清理操作或動作。為了提升資料清除和調整的效率，您可以在整個流程中複製和貼上操作或動作，甚至複製並儲存選取的步驟或群組，這樣您就能執行清除操作或動作一次，然後在需要時重複使用該操作或動作。您甚至可以複製欄位，以實驗不同的清除操作。

有關在流程中建立群組的詳情，請參閱[分組步驟](https://help.tableau.com/current/prep/zh-tw/prep_build_flow.htm#group_steps)。

## 複製和貼上步驟

複製一個或多個步驟以在相同流程的其他區域中使用它們。對於在輸入步驟中包含聯集的輸入步驟，此選項不可用。

1. 在「流程」窗格中，選取流程中的一個或多個步驟或群組。
2. 以滑鼠右鍵按一下或按 Ctrl + 按一下 (MacOS) 選取的步驟，然後選取「複製」。
    
    ![Tableau Prep 流程窗格中某個步驟的右鍵點選功能表，並突出顯示「複製」選項。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_copy1.png)
3. 若要貼上複製的步驟，請執行下列其中一項動作：
    
    - 將游標暫留在步驟或流程行上，直至出現加號 ![帶有加號的按鈕。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_addicon.png) 圖示，然後按一下圖示並從功能表中選取「貼上」。
    - 在畫布中的空白處按一下滑鼠右鍵或按住 Ctrl 並按一下 (MacOS)，然後按一下「貼上」。
    
    ![建立流程時的「貼上」選項。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_paste1.png)
4. 若已將步驟貼上到流程空白中，請將步驟拖放到要在流程中放置的位置。如果將步驟新增至流程步驟的結尾，則步驟將會自動新增至步驟的結尾。如果在現有的流程步驟之間插入步驟，您可在流程中自由移動步驟及修正任何錯誤。
    
    如有需要，您可以移除流程線或移動步驟。舉例來說，若要將步驟連接至複製的步驟，請移除現有的流程線，然後將現有的步驟拖曳到新的步驟，然後放入「新增」。
    
    ![將移除流程線。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_paste_fix.png)
    
    有關組織流程的詳情，請參閱[重新組織流程配置](https://help.tableau.com/current/prep/zh-tw/prep_build_flow.htm#move_steps)。

## 複製並貼上清除操作

您可以透過以下選項，在相同流程中複製及貼上清理作業，藉此重複使用動作：

- 從一個步驟的「變更」窗格中複製操作，然後將該步驟貼至同一個步驟或另一個步驟的「變更」窗格，即可在該步驟中套用相同的操作。
- 從「變更」窗格將一個操作拖放到該步驟「設定檔」窗格中的其他欄位，即可在多個欄位中套用相同的操作。此選項不可用於影響多個欄位（例如計算欄位）的操作。

若要將步驟中的變更複製並貼到相同步驟或其他步驟，請執行以下操作：

1. 在「變更」窗格中，選取要複製的變更。
2. 在變更項目上按一下滑鼠右鍵或按住 Ctrl 並按一下 (MacOS)，然後選取功能表中的「複製」。
    
    ![「變更」窗格中的右鍵點擊功能表，並突出顯示「複製」選項。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_copy_changes1.png)
3. 在要貼上變更的「變更」窗格中，按一下滑鼠右鍵或按住 Ctrl 並按一下 (MacOS)，然後選擇「貼上」。選取變更，然後按一下「編輯」，視需要加以調整。
    
    ![顯示「貼上」選項的「變更」窗格。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_paste_change1.png)

若要將變更拖放到步驟的其他欄位，請執行下列操作：

1. 在「變更」窗格中，選取要複製的變更。
2. 將變更拖放到要套用變更的欄位上。視需要重複此動作。
    
    ![顯示可以拖放長條圖的螢幕。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_paste_change_drag.png)

## 複製欄位

從 Tableau Prep Builder 版本 2019.2.3 和更高版本及 Web 版本開始，若想在欄位中實驗清除操作，但不想變更原始資料，可以複製欄位。

1. 在設定檔窗格、資料網格、結果窗格或清單檢視中，選取要複製的欄位。
2. 從「其他選項」功能表中選取「複製欄位」。
    
    ![流程中設定檔卡上「更多選項」功能表上的「重複欄位」功能表選項。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_duplicate_field.png)

使用相同名稱和輔助按鍵建立新欄位。例如「Ship Date -1」。

![「重複欄位」選項的結果顯示已建立的新欄位「出貨日期 -1」。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_duplicate_field2.png)

## 建立可重複使用的流程步驟

_在 Tableau Prep Builder 版本 2019.3.2 及更高版本中受支援。_

**附註**：無法在 Web 上建立可重複使用的流程步驟，但是可以在 Web 流程中使用這些步驟。Web 上尚不支援包括基於檔案輸入步驟的可重複使用步驟。

若通常一次又一次地對資料執行相同的動作，並且想在其他流程中套用相同的步驟，在 Tableau Prep Builder 版本 2019.3.2 和更高版本中，可選取一個或多個流程步驟或群組及其關聯動作或整個流程，然後將其本機儲存到電腦上的檔案中。也可以將其發佈到 Tableau Server 或 Tableau Cloud，以與他人共用。

流程步驟發佈到您的伺服器時，系統會自動新增「已儲存步驟」標記，讓您在新增步驟到流程時能輕鬆搜尋並找到這些步驟。

從版本 2022.1.1 開始，可以建立包含參數的可重複使用步驟。儲存步驟後，使用參數的當前值將參數轉換為靜態值。有關在流程中使用參數的詳情，請參閱[在流程中建立和使用參數](https://help.tableau.com/current/prep/zh-tw/prep_parameters.htm)。

### 建立可重複使用的步驟

1. 選取一個或多個步驟。
2. 以滑鼠右鍵按一下或按 Ctrl + 按一下 (MacOS) 所選的步驟，並選取「儲存步驟為流程」。
    
    ![顯示將步驟儲存為流程或發佈到伺服器功能的流程圖。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_saved_steps_menu.png)
3. 選取「儲存到檔案」將流程儲存到本機，或選取「發佈到伺服器」以將流程發佈到 Tableau Server 或 Tableau Cloud。
4. 若您將流程發佈到 Tableau Server 或 Tableau Cloud，請視需要登入您的伺服器，填寫「發佈流程」對話方塊中的欄位，然後按一下「發佈」。
    
    ![將工作簿發佈到 Tableau Server 對話方塊。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_saved_steps_publish.png)

### 在流程中插入可重複使用的步驟

1. 開啟流程。
2. 在「流程」窗格中，執行下列其中一個操作：
    
    - 將游標暫留在步驟或流程行上，直到加號 ![帶有加號的按鈕。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_addicon.png) 圖示出現為止，然後按一下該圖示，並選取「插入流程」。
    - 在畫布的白色區域中，右鍵按一下或按住 Ctrl 並按一下 (MacOS)，然後按一下「插入流程」，或從頂部功能表中按一下「編輯」 > 「插入流程」。<table style="width: 100%;"><colgroup><col style="width: 393px;"><col></colgroup><tbody><tr><th>流程步驟功能表</th><th>畫布功能表</th></tr><tr><td><img src="https://help.tableau.com/current/prep/zh-tw/Img/prep_flow_menu.png" alt="「流程」畫布中的「+」功能表。"></td><td><p><img src="https://help.tableau.com/current/prep/zh-tw/Img/prep_saved_steps_add.png" alt="顯示「插入流程」功能表的訂單處理流程。"></p></td></tr></tbody></table>
3. 在「新增流程」對話方塊中，選取儲存到本機檔案或伺服器的流程，然後按一下「新增」。系統會自動篩選流程清單，藉此顯示附有「已儲存步驟」標籤的流程。若要插入其他流程，請將「流程類型」變更為「所有流程」。
    
    在 Tableau Prep Builder 版本 2019.4.2 和更高版本及 Web 版本中，可以按一下「檢視流程」，以在登入的伺服器中開啟並檢視已發佈的流程。
    
    ![「新增流程」對話方塊。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_saved_steps_insert.png)
4. 流程已新增至流程窗格。如果將流程新增至流程步驟的結尾，則流程步驟將會自動新增至步驟的結尾。如果在現有的流程步驟之間插入流程步驟，您可在流程中自由移動步驟及修正任何錯誤。
    
    ![包含一些錯誤標誌的流程。](/tableau/current/zh-tw/prep/zh-tw/Img/prep_saved_steps_add2.png)