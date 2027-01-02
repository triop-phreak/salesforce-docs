---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 679e1ef8f32d75181a5d08b861704a2c4fd045bca7c870d2dc7286934fb0b0ec
title: 使用加速器快速視覺化資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/accelerators.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/accelerators.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe0f7af4be71e3d44f75a1355b59fb106199b774d1a2a038beb0bf1029e32652
description: Deploy pre-built Accelerator dashboard templates by mapping your own data sources to the existing structure.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用加速器快速視覺化資料

Tableau 加速器是預先建立的儀表板，旨在幫助您快速開始資料分析。加速器是為具體行業和企業應用程式量身定制，使用樣本資料組建，您可以使用自己的資料取代這些資料替，讓您以最少的設定發現洞察。

![加速器樣本](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_example.png)

Salesforce 銷售雲端管道加速器

## 在哪裡可以找到加速器

您可以在 [Tableau Exchange](https://exchange.tableau.com) 和 Tableau Desktop 中存取完整的加速器集。此外，在 Tableau Cloud 中建立工作簿時，選取可使用的加速器。

### 在 Tableau Exchange 網站中

1. 存取 Tableau Exchange 網站的[加速器頁面](https://exchange.tableau.com/accelerators)。您可以根據加速器適用的行業及其連線的資料類型進行篩選查找加速器。
2. 登入 Tableau Exchange 網站。如果還沒有帳戶，請建立新帳戶。
3. 找到要使用的加速器後，請選取「下載」獲取 TWBX 檔案。
    
    由於加速器只是封裝的工作簿，因此您可以在 Tableau Desktop 中開啟下載的檔案，或將其上傳到您在 Tableau Cloud 或 Tableau Server 中的站台。有關上傳工作簿的更多資訊，請參閱[將工作簿上傳到 Tableau 站台](https://help.tableau.com/current/pro/desktop/zh-tw/upload.htm)。

### 在 Tableau Desktop 中

1. 在 Tableau Desktop 的「開始頁面」中按一下「更多加速器」 。
    
    ![開始頁面中的加速器](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_desktop_more.png)
2. 此清單中的加速器與 Tableau Exchange 網站上顯示的加速器相同，讓您無需離開 Tableau Desktop 即可開啟加速器。
3. 找到要使用的加速器後，按一下「開啟」開始使用。

### 在 Tableau Cloud 中

在 Tableau Cloud 中建立工作簿時，可用的加速器數量有限。這些加速器可連線至雲端型資料，例如 Salesforce、ServiceNow ITSM、LinkedIn Sales Navigator、Marketo 和 Oracle Eloqua。

1. 若您在 Tableau Cloud 是 Creator，請前往「首頁」或「探索」頁面，然後選取「新增」按鈕，並選取「工作簿」。
    
    ![建立按鈕選項](/tableau/current/zh-tw/public/desktop/zh-tw/Img/jumpstarts_new_workbook.png)
    
    **附註**：站台管理員還可以從「首頁」標記為加速器部分的下方存取加速器。
2. 在「連線至資料」視窗頂部選取「加速器」，瀏覽可用於連線至 Tableau Cloud 的加速器。

您也可以從 Tableau Exchange 將其他加速器上傳到 Tableau Cloud，並像在 Tableau Desktop 中一樣使用。但需要按照 Tableau Desktop 指示而不是 Tableau Cloud 指示在加速器中加入資料。

## 使用 Tableau Exchange 中的加速器

請按照本節中的說明使用從 Tableau Exchange 網站下載或從 Tableau Desktop 開啟的加速器。有關在 Tableau Cloud 建立工作簿時使用加速器的說明，請參閱[在 Tableau Cloud 中直接使用加速器](#Create)。

### 在 Tableau Desktop 的加速器中新增您的資料

#### 使用資料對應程式

在 Tableau Desktop 2023.1 中，已為有限數量的加速器引入資料對應功能。

從 2023.2 開始，資料對應程式現在可：

- 在關閉時儲存您的選取項目，以便您可以從上次中斷的地方繼續
- 允許您在不同的已連線資料來源之間切換
- 支援更多加速器

資料對應程式可幫助您連線至資料，並將資料中的欄位與加速器所需欄位對應。如果您已下載的加速器支援資料對應程式，則會出現提示，幫助您開始使用。要查找支援資料對應的加速器，請選取在 [Tableau Exchange 網站](https://exchange.tableau.com/accelerators)上篩選器啟用資料對應。

對於不支援資料對應的加速器，請按照下一節中的說明[手動新增您的資料](#manual)。

開啟支援資料對應的加速器時，資料對應也會開啟。

1. 選取「開始」。
    
    如果關閉資料對應，可以隨時從「資料」功能表中選取「資啟料對應器」將其重新開啟。
2. 如果已經已連線到資料，請選取要用於對應的資料來源。否則，選取連線到資料，然後選取要與加速器一起使用的檔案或基於雲端的資料。
3. 如果未發佈的資料來源含多個表格，則必須將資料新增至畫布，以便 Tableau 可以存取欄位。如果您看到設定資料提示，請將一個或多個表格或工作表拖到資料源畫布上。新增的資料將可用於對應到加速器。
    
    ![資料來源畫布](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_data_source.gif)
    
    有關組建資料來源的更多資訊，請參閱[使用關係進行多表資料分析](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_multitable_normalized.htm)。
4. 新增資料後，欄位將顯示在資料對應的「至」欄上。對於每個加速器欄位（從），請選取與您的資料具有相同資料類型的欄位（至）。將滑鼠暫留在欄位查看其詳情。
    
    - 若您注意到資料中的某個欄位被標記為錯誤類型，請變更[資料類型](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles_datatypes.htm)，以便可以進行對應。
    
    - 若要切換要引入加速器的資料來源，請選取至後面的資料來源名稱，然後選取其他的已連線資料來源，或選取新資料來源。切換資料來源會清除您對個別欄位所做的任何選取。
    
    ![資料對應選取畫面](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_mapper.png)
5. 資料對應程式左下方的指示器顯示您已指派的欄位數量。完成指派後，選取「取代資料」。
    
    所有未對應欄位均可導致使用這些欄位的儀表板無法使用。因為取代資料時，加速器中的所有範例資料都會被移除。
6. 您的資料將取代加速器中的範例資料。關閉資料對應程式前，請檢查儀表板，以確保資料已按預期對應。如果發現資料有問題，請選取「做出變更」返回指派頁面。進行調整，然後再次取代資料。

從 Tableau Desktop 2023.2 開始，如果想在關閉資料對應後進行調整，請選取「資料」\>「開啟資料對應」以最佳化選取。在 Tableau Desktop 2023.1 中，您所做的選取不會持久儲存，如果重新開啟資料對應，需要為每個欄位重新新增資料來源並進行指派。

#### 手動新增您的資料

有兩種方法可以將資料新增至加速器：用新資料來源取代資料來源（方法 1）或為現有資料來源新增新的連線（方法 2）。

| 方法 1：取代資料來源 | 方法 2：新增新的連線 |
| --- | --- |
| 適用於具有多個表格的資料來源。 | 資料來源必須只有一個實體表格。 |
| 可讓您變更欄位名稱，以與加速器相符。 | 資料來源中的欄位名稱必須與加速器中的欄位相符。 |
| 不保留加速器中的資料夾結構。 | 保留資料夾結構，讓加速器使用的欄位保持有序。 |

#### 方法 1：取代資料來源

如果要新增具有多個表的資料來源，請使用此方法。

1. 在 Tableau Desktop 中開啟加速器後，選取「資料\>新增資料來源」。
    
    ![資料功能表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_new_datasource.png)
2. 連線至要使用的資料。有關詳情，請參閱[連線到您的資料](https://help.tableau.com/current/pro/desktop/zh-tw/basicconnectoverview.htm)。要使用 Salesforce 加速器，請確保您的帳戶具可以存取 Salesforce 執行個體的 API。
3. 在「資料來源」索引標籤中，將表格拖到畫布上以建置新資料來源。有關詳情，請參閱[使用關係進行多表資料分析](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_multitable_normalized.htm)。
4. 開啟儀表板，然後選取列出的任意工作表的「前往工作表」圖示。
    
    ![「前往工作表」按鈕](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_go_to_sheet.png)
    
    此步驟是必要的，因為您只能從工作表中取代資料，而無法從儀表板或故事索引標籤中取代資料。有關工作簿中工作表類型的詳細資訊，請參閱 [工作簿與表格](https://help.tableau.com/current/pro/desktop/zh-tw/environ_workbooksandsheets.htm).
5. 選取「資料」\>「取代資料來源」。有關詳情，請參閱 [取代資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_replace.htm)。
    
    ![資料功能表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_replace_datasource.png)
6. 在「取代」下選取您新增的資料來源，然後選取「確認」 。
7. 在「資料」窗格中，以右鍵按一下原始資料來源，然後選取「關閉」。有關詳情，請參閱 [關閉資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/close_connection.htm)。
    
    ![資料來源功能表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_datasource_close.png)

#### 修復損壞的引用

如果新資料來源的欄位名稱與原始資料來源不同，則加速器的部分內容將為空白。請取代損壞的引用，以便它們使用新資料來源中的正確欄位。

1. 開啟儀表板，然後選取某個所列出工作表的「移至工作表」圖示。
    
    ![「前往工作表」按鈕](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_go_to_sheet.png)
2. 在「資料」窗格中，識別「加速器」的必填欄位。[Tableau Exchange](https://exchange.tableau.com)上的「加速器」頁面應在描述區段列出這些欄位。
3. 請取代任何標有紅色驚嘆號欄位的欄位引用。
    - 為此，請右鍵按一下欄位名稱，並選取取代引用...。然後從清單中選取正確的欄位名稱。
    - 有關詳情，請參閱 [取代欄位參考](https://help.tableau.com/current/pro/desktop/zh-tw/howto_connect.htm#replace-field-references)。
    
    ![損壞的引用指示器](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_broken_references.png)

#### 方法 2：編輯資料來源

如果資料來源只有一張實體表可以直接取代「加速器」中的實體表，請使用此方法。

1. 在 Tableau Desktop 中開啟加速器後，選取「資料來源」索引標籤。
    
    ![「資料來源」索引標籤](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_datasource_tab.png)
2. 在「連線」旁選取「新增」。連線至要使用的資料。有關詳情，請參閱[連線到您的資料](https://help.tableau.com/current/pro/desktop/zh-tw/basicconnectoverview.htm)。
    
    ![新增連線](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_add_datasource.png)
3. 在資料來源畫布上，雙擊邏輯表以開啟實體表。有關邏輯表和實體表的詳情，請參閱 [Tableau 資料模型](https://help.tableau.com/current/online/zh-tw/datasource_datamodel.htm#layers-of-the-data-model)。
    
    ![資料來源邏輯表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_table.png)
4. 將表從您新增的資料來源拖放到現有的實體表中以取代樣本資料。您的資料來源只能是一張實體表。
    
    ![拖動新表格取代實體表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_table_replace.png)
5. 在連線下，右鍵按一下樣本資料的連線，然後選取「移除」。
    
    ![移除連線](/tableau/current/zh-tw/public/desktop/zh-tw/Img/accelerator_connection_remove.png)

## 在 Tableau Cloud 中直接使用加速器

在 Tableau Cloud 中建立工作簿時，可供您使用的加速器數目有限制。這些加速器會提示您直接連線到雲端型資料來源，而不是要求您手動新增資料。

1. 在 Tableau Cloud 中建立一個新的工作簿。
2. 在「連線至資料」視窗的頂端選取「加速器」。
3. 從預先建置的設計清單中，尋找與您所需資料來源與業務指標相符的選項，並選取「使用儀表板」。
4. 要快速查看包含範例資料的工作簿的外觀，請選取「繼續但不登入」。或選取「繼續」使用您的資料建立工作簿。
5. 為工作簿指定名稱和包含專案。
6. 若選擇使用您的資料建立工作簿，請連線到您的資料來源。在 Tableau 為您的資料準備擷取時，會顯示範例資料，以便您能夠探索配置。

**附註：**如果您從 Tableau Exchange 下載加速器並要將其上傳到 Tableau Cloud，則需要按照[使用 Tableau Exchange 中的加速器](#exchange)下的指示取代資料。

## 變更與同事共用加速器的權限

為避免暴露機密資料，預設情況下，加速器的工作簿僅對作者和管理員可見。要與同事共用加速器，請按照以下步驟作業：

1. 在 Tableau Cloud 中，[巡覽到加速器的工作簿](https://help.tableau.com/current/pro/desktop/zh-tw/navigating.htm)。
2. 在工作簿中選取「動作」 > 「權限」。
3. 為希望其檢視儀表板窗格的任何使用者或群組授予「檢視」權限。有關詳情，請參閱 Tableau Cloud 說明中的[編輯權限](https://help.tableau.com/current/online/zh-tw/permissions.htm)。

## 將樣本資料取代為您的資料

如果選擇在儀表板窗格中快速載入範本資料，則可隨時使用自己的資料取代。

1. 在 Tableau Cloud 中，[巡覽到加速器的工作簿](https://help.tableau.com/current/pro/desktop/zh-tw/navigating.htm)。
2. 在「資料來源」索引標籤上，選取資料來源。從「動作」功能表中，選取「編輯連線」。
3. 對於驗證，選取「連線中的內嵌認證」，並選取現有使用者帳戶或新增新帳戶。然後選取「儲存」。
4. 在「重新整理排程」索引標籤上，選擇排程。從「動作」功能表中選取「立即執行」。

## 透過取代欄位名稱修復顯示為灰色的檢視

若您的組織已為基於雲端的系統自訂資料結構，您可能需要在資料載入到加速器中後匹配這些變更。例如，若您的組織已將 Salesforce 的「帳戶」欄位重新命名為「客戶」，則您需要在加速器中進行相應的變更，以避免出現像下面這樣顯示為灰色的檢視：

![灰色的銷售效能儀表板。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/jumpstarts_grayed_out.png)

取代欄位引用以修復損壞的欄位。

1. 在儀表板中選取「編輯」。
2. [直接巡覽到顯示為灰色的工作表](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#environ_workbooksandsheets_sheets_hideshow.htm#Temporar)。
3. 在左側的「資料」窗格中，查看欄位名稱旁邊是否有紅色驚嘆號 (!)，該符號表示組織使用不同的名稱。
4. 右鍵按一下每個欄位，然後選取取代引用...。然後從清單中選取正確的欄位名稱。
    
    ![內容功能表從度量中展開，其中醒目提示取代引用的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/jumpstarts_replace_references.png)

## 透過變更預設日期範圍修復空儀表板窗格

如果儀表板窗格看起來完全為空，可能的原因是預設日期範圍與來源資料中的日期不對應。

1. [下載工作簿](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#export.htm)，然後在 Tableau Desktop 中開啟。
2. 選取資料來源索引標籤。
3. 在左上角按一下資料來源名稱旁邊的箭頭，並選取「編輯連線」。然後登入。
    
    ![連線的內容功能表，其中包含編輯所選連線的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/jumpstarts_empty_connection.png)
4. 指定與資料中的日期對應的日期範圍，並選取「連線」。
5. 選取「伺服器」\>「發佈資料來源」，在 Tableau Cloud 上更新資料的擷取。