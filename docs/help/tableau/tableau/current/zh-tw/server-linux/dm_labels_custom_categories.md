---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56ad1422d4088adf27c0578256bdeb3500637aba8e4cf23bfc888d5e05f4a226
title: 具有自訂類別的標籤
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_labels_custom_categories.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_labels_custom_categories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 260e6723103843f3c23d87ee898a593ec411fdb6f758832fcd3682dfd7649a22
description: Create custom categories for data labels.
products:
  - Data Cloud
  - Tableau Server
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 具有自訂類別的標籤

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

Tableau 提供多種資料標籤（認證、品質警告和敏感度標籤），涵蓋多種資料分類方法。儘管如此，有時使用者可能需要與其他使用案例相符的其他標籤和類別。從 Tableau Cloud 2023 年 10 月版本和 Tableau Server 2023.3 開始，使用者可以使用具有管理員定義的自訂類別的標籤對資產進行分類。例如，管理員可以建立一個名為「部門」的類別，其中包含可供套用於資產的銷售、服務和營運部門的標籤。

具有自訂類別的標籤需要已啟用 Tableau Catalog 的 資料管理 授權，並且可以附加到與其他資料標籤可附加的相同類型的資產。但是，具有自訂類別的標籤不會像資料品質警告和敏感度標籤那樣顯示在下游資產上。

附註：若您是想要建立自訂類別和標籤的管理員，請參閱[管理資料標籤](https://help.tableau.com/current/server-linux/zh-tw/dm_labels_manage.htm)。

## 將具有自訂類別的標籤附加到資產

附註：從 Tableau Cloud 2024 年 2 月以及 Tableau Server 2024.2 開始，可以使用合併的「資料標籤」對話方塊新增與移除含自訂類別的標籤，而不是使用為每種類型標籤提供的單獨對話方塊。有關「資料標籤」對話方塊的資訊，請參閱[資料標籤對話方塊](https://help.tableau.com/current/server-linux/zh-tw/dm_labels.htm#data-labels-dialog)。

若要將具有自訂類別的標籤附加到資產：

### 在 Tableau Cloud 和 Tableau Server 版本 2023.3 及之後版本中：

1. 搜尋或巡覽到該資產。巡覽步驟取決於您想要為其新增品質警告的資產類型：
    - 資料來源或虛擬連線 - 在「探索」頁面上，選取「所有資料來源」或「所有虛擬連線」。
    - 虛擬連線表 - 在「探索」頁面上，選取「所有虛擬連線」 ，然後選取包含要認證的虛擬連線表的虛擬連線。然後選取虛擬連線表。
    - 資料庫或表 - 在「探索」頁面上，巡覽到資料庫或表。或者在「外部資產」頁面上選取「資料庫和檔案」或「表和物件」。
    - 欄 - 在「探索」頁面上，巡覽到該表。或者在「外部資產」頁面上選取「表和物件」並巡覽至該表。然後在該清單中找到該欄。
2. 選取該資產旁的動作功能表 (...)，然後選取「資料標籤」\>「所有資料標籤」。
3. 選取對話方塊左側與自訂標籤類別對應的垂直標籤。也可以是，如果您知道標籤的名稱，則可以在對話方塊頂部搜尋它。
4. 選取要附加到資產的標籤旁的核取方塊。
5. 如果需要，請輸入要向使用者顯示的訊息。可以使用粗體、底線和斜體來設定訊息中的文字格式，並包含連結或影像。要查看文字格式設定提示，懸停在「儲存」按鈕上方的資訊 (i) 圖示。
6. 對要新增的每個標籤重複步驟 3。
7. 選取「儲存」。  
    ![自訂類別索引標籤上的「資料標籤」對話方塊](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_data_labels_dialog_custom_category.png)

### 在 Tableau Server 2022.3 中

1. 選取該資產旁的動作功能表 (...)，然後選取「資料標籤」\>「更多資料標籤」。
2. 選取標籤下拉式清單。標籤名稱按標籤類別排列，可以捲動瀏覽。  
    ![在「更多資料標籤」對話方塊中選取標籤](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_custom_category_add_1_246.png)
3. 選取要附加的標籤，然後選取「標籤」下拉式清單旁邊的「新增」。標籤會出現在對話方塊右側的已套用標籤清單中。
4. 若要在此特定資產上新增可選標籤訊息，請選取「訊息（可選）」欄中的鉛筆，然後選取儲存。  
    ![在「更多資料標籤」對話方塊中新增訊息](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_custom_category_add_2_246.png)
5. 對要新增的每個標籤重複步驟 2 到 5。
6. 完成新增標籤後，關閉對話方塊。（選取對話方塊右上角的 X 或選取對話方塊外部的某些內容以將其關閉。）

## 從資產中移除具有自訂類別的標籤

附註：從 Tableau Cloud 2024 年 2 月以及 Tableau Server 2024.2 開始，可以使用合併的「資料標籤」對話方塊新增與移除含自訂類別的標籤，而不是使用為每種類型標籤提供的單獨對話方塊。有關「資料標籤」對話方塊的資訊，請參閱[資料標籤對話方塊](https://help.tableau.com/current/server-linux/zh-tw/dm_labels.htm#data-labels-dialog)。

若要從資產中移除具有自訂類別的標籤：

### 在 Tableau Cloud 和 Tableau Server 版本 2023.3 及之後版本中：

1. 搜尋或巡覽到該資產。巡覽步驟取決於您想要為其新增品質警告的資產類型：
    - 資料來源或虛擬連線 - 在「探索」頁面上，選取「所有資料來源」或「所有虛擬連線」。
    - 虛擬連線表 - 在「探索」頁面上，選取「所有虛擬連線」 ，然後選取包含要認證的虛擬連線表的虛擬連線。然後選取虛擬連線表。
    - 資料庫或表 - 在「探索」頁面上，巡覽到資料庫或表。或者在「外部資產」頁面上選取「資料庫和檔案」或「表和物件」。
    - 欄 - 在「探索」頁面上，巡覽到該表。或者在「外部資產」頁面上選取「表和物件」並巡覽至該表。然後在該清單中找到該欄。
2. 選取該資產旁的動作功能表 (...)，然後選取「資料標籤」\>「所有資料標籤」。
3. 選取對話方塊左側與自訂標籤類別對應的垂直標籤。也可以是，使用「選定的標籤」垂直索引標籤查看附加到資產的所有標籤。或者，如果您知道標籤的名稱，則可以在對話方塊頂部搜尋它。
4. 取消選取要從資產中移除的標籤旁的核取方塊。
5. 對要移除的每個標籤重複步驟 3 和 4。
6. 選取「儲存」。

### 在 Tableau Server 2022.3 中

1. 選取該資產旁的動作功能表 (...)，然後選取「資料標籤」\>「更多資料標籤」。
2. 在對話方塊的「已套用標籤」區段中，選取要移除的標籤所在列中的垃圾桶圖示。  
    ![在「更多資料標籤」對話方塊中移除標籤](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_custom_category_remove_246.png)
3. 對要移除的每個標籤重複步驟 2。
4. 完成移除標籤後，關閉對話方塊。（選取對話方塊右上角的 X 或選取對話方塊外部的某些內容以將其關閉。）

## 具有自訂類別的標籤出現的位置

巡覽 Tableau Cloud 和 Tableau Server 時，自訂標籤會顯示在資產上。

![具有自訂類別的標籤顯示在資料表頁面上](/tableau/current/zh-tw/server-linux/zh-tw/Img/dm_label_custom_category_masthead.png)

可在 Web 製作中選取資料來源或欄，然後選取「Catalog 詳細資料」以查看其全部索引標籤。

與品質警告和敏感度標籤不同，具有自訂類別的標籤不會出現在其所附加的資產的下游。例如，假設您的組織有一個名為「部門」的自訂標籤類別，名為「銷售」的自訂標籤屬於該類別。若將「銷售」標籤附加到名為「訂單」的資料表，則該標籤會僅顯示在「訂單」資料表上，而不會顯示在其下游的工作簿上。

## 誰可以新增自訂類別標籤

若要將具有自訂類別的標籤新增至資產（或從資產中移除標籤），您必須

- 為伺服器或站台管理員，或
- 具有資產的「覆寫」能力。

## 自訂具有自訂類別的標籤

有關管理員如何建立或編輯「更多資料標籤」對話方塊中顯示的自訂類別和標籤的資訊，請參閱[管理資料標籤](https://help.tableau.com/current/server-linux/zh-tw/dm_labels_manage.htm)。