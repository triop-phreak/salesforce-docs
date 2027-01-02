---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80d4d9fff476d81594d86279caeb33c973bd4c001aa2ffdf2c1b49ff457c353f
title: 使用自訂檢視
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/customview.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/customview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebe2b7b409568bbd22d1471dd00cb8e3490f132bf88c6787b534631e7cffd635
description: Create a custom view to save and share your modifications to a Tableau view and find custom views that others have saved.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 使用自訂檢視

自訂檢視是已發佈可視化的特定互動狀態（例如篩選器選取和排序）的快捷方式。自訂檢視不會影響底層內容。如果發現自己每次查看可視化時都調整相同的篩選條件或放大相同的資料，那麼它們是一個不錯的選取。

自訂檢視與 Web 編輯不同，Web 編輯會變更底層發佈的內容本身。參看[在 Web 上編輯 Tableau 檢視](https://help.tableau.com/current/pro/desktop/zh-tw/web_author_build_view.htm)。

如果自訂檢視專門用於篩選條件設定，請考慮在共用 URL 中使用內嵌篩選條件參數。參看 [Data School](https://www.thedataschool.co.uk/) 中的 [透過編輯 URL 篩選已發佈儀表板](https://www.thedataschool.co.uk/paul-hunt/filter-a-published-dashboard-by-editing-the-url)。

## 自訂檢視的注意事項

- 自訂檢視不會修改其所構建的內容。
- 刪除原始內容也會刪除其自訂檢視。
- 如果原始內容更新或重新發佈，則自訂檢視也將更新。
    
    > [!TIP]
    > 
    > **提示**：對原始內容的某些變更可能會破壞自訂檢視。參看[使用自訂檢視維護內容](https://help.tableau.com/current/pro/desktop/zh-tw/customview_update.htm)了解使用自訂檢視修改內容的最佳做法。
- 如果使用者從站台中刪除，他們擁有的任何共用自訂檢視也會丟失。
- 相比基於原始內容的訂閱和資料驅動通知，基於自訂檢視的訂閱和資料驅動通知可能更脆弱。

**附註**：從 2022.3 版本開始，Tableau 已將自訂檢視 URL 中的使用者名稱取代為 ID。添加書籤的 URL 仍然有效，但會重導向至新 URL 架構。這一變更是為了新增更多的公司和增加對使用者資料的保護。

## 建立自訂檢視

首先前往個人檢視。進行要在自訂檢視中捕獲的任何變更，例如選取標記、篩選資料或變更排序。

1. 準備好將所做變更儲存為自訂檢視後，在工具列中選取「儲存自訂檢視」。
    
    **附註**：對當前檢視及性任何變更後，會在工具列中顯示「儲存自訂檢視」。
2. 在「儲存自訂檢視」對話方塊中輸入該自訂檢視的名稱。
3. （可選）選取 「設定為我的預設值」。
4. （可選）選取 「設定為其他人可以看見」。這使得可以看到原始內容的每個人都可以使用自訂檢視。但是，在某些情況下此選項不可用：
    - 該使用者是 Viewer 站台角色。
    - 該站台的[使用者可見性設定](https://help.tableau.com/current/server/zh-tw/user_visibility.htm#limit-user-visibility)設定為有限。
    - 權限能力[共用自訂](https://help.tableau.com/current/server/zh-tw/permissions_capability.htm#workbooks)在工作簿上遭拒。
5. 儲存變更。

## 尋找自訂檢視

### 從檢視

查看可視化項時，可以透過選取工具列中的「檢視」圖示將其變更為不同的自訂檢視。如果工具列中有空間，則會顯示您正在檢視的自訂檢視名稱。

您建立的任何自訂檢視以及其他使用者建立的所有可見自訂檢視都會顯示在列表中。

### 從工作簿

查看工作簿級別的內容時，請使用「自訂檢視」索引標籤查看該工作簿的所有可用自訂檢視。

![包含名稱、操作、原始檢視與擁有者資訊的自訂檢視資料表。展開清單中檢視之一的內容功能表，顯示變更擁有者或刪除的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/customviews_tab.png)

## 設定預設自訂檢視

找到或建立自訂檢視後，可以將其設定為開啟該可視化時即可看到的預設檢視。

1. 選取「檢視」工具列中的圖示。
2. 選中「將此檢視設定為預設檢視」。
3. 關閉對話方塊以儲存。

下次開啟該可視化時將進入該自訂檢視。

## 共用自訂檢視

預設情況下，自訂檢視是私人的，只有建立它們的使用者可以看到。

**附註**：擁有 Viewer 站台角色的使用者無法將自訂檢視設定為讓其他人可見。但是，他們可以透過複製和共用該 URL 來共用自訂檢視。

具有 Explorer 或更高站台角色的使用者可以將自訂檢視設定為讓其他人可見。此設定允許所有有權存取原始內容的人查看自訂檢視。

要將現有私人自訂檢視變更為讓其他人可見（或將可見檢視設為私人）：

1. 選取「檢視」工具列中的圖示。
2. 將要共用檢視的眼睛圖示切換到所需狀態。
3. 關閉對話方塊以儲存。

帶斜線眼睛圖示 ![隱藏自訂檢視圖示，是一個含對角線的眼睛。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/customviews_hide.png) 表示該檢視是您的私人檢視。這個眼睛圖示 ![顯示自訂檢視圖示，這是一個睜開眼睛的符號。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/customviews_show.png) 表示該檢視對其他人可見。

## 刪除自訂檢視

要刪除自訂檢視：

1. 選取「檢視」工具列中的圖示。
2. 選取要刪除檢視的垃圾桶圖示。
3. 確認想要刪除的檢視。

### 刪除時要小心

如果您是對其他人可見的自訂檢視的所有者，請記住，如果您將其刪除，那麼所有人都看不到它。

刪除自訂檢視也會刪除基於該自訂檢視的任何訂閱或資料驅動通知。

## 管理自訂檢視

管理員可以變更自訂檢視的擁有權並刪除其他使用者建立的自訂檢視，除非站台的[使用者可見性](https://help.tableau.com/current/server/zh-tw/user_visibility.htm)設定為受限。

可以針對一段內容或針對特定使用者管理自訂檢視。

1. 移至工作簿或使用者的「自訂檢視」索引標籤。
2. 使用動作選單單變更擁有者或刪除自訂檢視。

![包含名稱、操作、原始檢視與擁有者資訊的自訂檢視資料表。展開清單中檢視之一的內容功能表，顯示變更擁有者或刪除的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/customviews_tab.png)

> [!TIP]
> 
> **提示**：最佳做法是先變更屬於某個使用者的任何自訂檢視的所有權，然後再將其從站台中刪除。刪除使用者也會刪除他們的自訂檢視，包括其他人可能正在使用的公共檢視。

### 使用自訂檢視安全地變更內容

若修改具有自訂檢視（或建置檢視的資料來源）的檢視，請注意某些變更可能會破壞自訂檢視。有關詳情，請參閱[使用內容自訂檢視維護內容](https://help.tableau.com/current/pro/desktop/zh-tw/customview_update.htm)。

## 此區段的其他文章