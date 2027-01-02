---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a24a9a6ebb77c6b6aa02008721eb54d82ba8835ccba538495af5abf30c1a9d7
title: 建立和測試資料原則
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd82f298094c8ab25a8c2d2bab104ccec36587dc38441a502b25152fd81c3b62
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 建立和測試資料原則

使用資料原則可篩選使用虛擬連線的任何檢視、資料來源或流程中的資料。使用原則資料表或權限資料表中的欄可將資料篩選為僅使用者應該看到的內容。

- **原則資料表** - 進行篩選的資料表。
- **原則欄** - 用於篩選資料的欄。
- **權限資料表**\- 該資料表包含可用於篩選資料的欄。當原則資料表不包含原則欄時使用。

將資料表新增到原則

要建立資料原則：

1. 按一下 ![建立新原則按鈕](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_Create_New_Policy_btn.png)
2. 按一下索引標籤上的預設名稱以重新命名原則。
3. 按兩下左窗格中的資料表名稱以將資料表新增到資料原則。

[閱讀完整主題](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

對應資料表欄

對於每個原則資料表，將原則資料表中的欄對應到原則欄或權限資料表。

### 對應到原則欄

1. 按一下 ![將欄新增到對應按鈕。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_vconn_add_col_map_btn.png) 以新增一欄或多欄以用於篩選資料。
2. 命名原則欄。將在原則條件中使用此名稱。
3. 對於每個原則資料表，使用下拉式功能表選取對應到原則欄的資料表欄。
4. 對要在原則條件中使用的盡可能多的原則欄重複此流程。

**快速剪輯：**將資料表欄對應到原則欄，並為按銷售人員篩選發票的資料原則編寫原則條件。

Your browser does not support the video tag.

[閱讀完整主題](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### 對應到權利表

1. 選取權利表，將其拖到右側，然後將其放到新增為權利表上。可以將來自任何連線或資料庫的表用作中央權利表，以保護許多其他資料庫中的表。
2. 對於每個原則表，按一下下拉式功能表，並選取將原則表對應到權利表的欄。

**快速剪輯：**將權利表（具有「員工 ID」和「全名」欄）對應到原則表欄，並為資料原則編寫原則條件。

Your browser does not support the video tag.

[閱讀完整主題](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

編寫原則條件

原則條件是一種會經常使用使用者函數來定義資料列層級存取的計算。線上說明中有關[使用者函數](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_user.htm)的更多資訊。

原則條件:

- 在資料原則中為必需。
- 必須評估為 true 或 false。
- 原則條件為 true 時顯示列。

範例：

`FULLNAME() = [EmployeeName]`

[閱讀完整主題](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

使用「以使用者身分預覽」測試資料原則

測試原則，以查看使用者可看到的資料，並確保原則按預期工作。

1. 選取資料表。
2. 在資料表詳細資訊區段，選擇 ![標示為「已套用原則」的核取方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_vconns_with_policy_applied.png)
3. 按一下以使用者身分預覽，選取群組（可選）和使用者。
4. 驗證原則是否在資料表詳細資訊中顯示該使用者的正確資料。
5. 根據需要對其他使用者重複此動作。

[閱讀完整主題](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_test_preview.htm)

發佈連線並設定權限

### 儲存草稿或發佈連線

工作時，連線會自動儲存為草稿。要手動儲存草稿，請按一下![儲存圖示](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_Save_16px_medium.png)。

要與其他使用者共用新的虛擬連線，需要發佈該連線。

1. 按一下編輯器右上角中的 ![「發佈」按鈕](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_vconn_publish_btn.png)。
2. 在名稱欄位中輸入連線的名稱。
3. 選取要儲存連線的專案。
4. 按一下 ![「發佈」按鈕](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_vconn_publish_btn.png)

編輯現有連線時，其在目前已發佈狀態下仍可供使用者使用。

- 要將更新儲存到草稿，請按一下 ![儲存圖示](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_Save_16px_medium.png)。
- 要讓更新的連線對使用者可用，請按一下 ![「發佈」按鈕](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_vconn_publish_btn.png)

### 設定權限以便其他人可以使用連線

您已發佈連線，並準備好讓其他人使用。為此，請將連線功能設定為允許。

1. 巡覽到虛擬連線。
2. 開啟「動作」功能表 (...)，然後按一下「權限」。
3. 選取「連線」圖示下的方塊，讓所有使用者都可以連線。
    
    ![「權限規則」下的連線功能核取方塊](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_vconn_connect_capability.png)
4. 按一下「儲存」。

[閱讀發佈和權限主題](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_publish_save.htm)

## 相關任務

[關於虛擬連線編輯器](https://help.tableau.com/current/server-linux/zh-tw/ipa_vconn_about_editor.htm)

[新增資料表到連線](https://help.tableau.com/current/server-linux/zh-tw/ipa_vconn_add_tables.htm)

[關於資料原則](https://help.tableau.com/current/server-linux/zh-tw/ipa_vconn_about_data_policy.htm)

是否沒找到您需要的內容？

請在線上查看[所有 Tableau 說明](https://www.tableau.com/zh-tw/support/help)