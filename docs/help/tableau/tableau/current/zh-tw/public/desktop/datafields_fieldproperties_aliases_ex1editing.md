---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 910ea1fdd269fd2f6ce065d8a3a971851ac27e942938994ae32066cb512c2273
title: 在檢視中建立別名以重新命名成員
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7383f8e74710d95dfd63c994ccc14d2d5f7bfefe269651d4216fe72473ebc8b
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 在檢視中建立別名以重新命名成員

您可以為維度中的成員建立別名（備用名稱），以便其標籤在檢視中以不同方式顯示。

只能為離散維度的成員建立別名。無法為連續維度、日期或度量建立別名。

## 建立別名

1. 在 \[資料\] 窗格中，以右鍵按一下一個維度，並選取 \[別名\] 。
    
    ![下拉式功能表提供用於新增至工作表、複製、重新命名、隱藏、建立別名、轉換為度量、變更資料類型和指派地理角色的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datasource_edit_alias.png)
    
    **提示**：若對話方塊中未出現**別名**選項，請確認您是否未連線到已發佈資料來源，且您嘗試建立別名的欄位是離散維度。
2. 在 \[編輯別名\] 對話方塊的 **\[值（別名）\]** 以下，選取成員並輸入新名稱。
    
    ![編輯「別名」視窗，含突出顯示值（別名）列，並為三個值輸入別名。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datasaource_edit_alias3.png)
    
    **提示：**若要將成員名稱重設回其原始名稱，請按一下 \[清除別名\] 。
3. 要儲存變更：
    
    - 在 Tableau Desktop 中，按一下 \[**確定\]** 。
    - 在 Tableau Server 或 Tableau Cloud 上，按一下對話方塊右上角的 \[**X**\] 圖示。

向檢視中新增欄位時，別名將以標籤形式出現在檢視中。例如，

![按區段劃分的銷售額橫條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/datasource_edit_alias2.png)

## 別名選項不可用時

### 無法為度量重新建立別名

Tableau 不允許為度量重新建立別名，因為這會涉及修改資料值本身。若資料中的欄位包含諸如 _0_ 和 _1_ 之類的值，但實際上對諸如 _no_ 和 _yes_ 之類的資訊進行編碼，則 Tableau 會將其解譯為連續度量。可以將其轉換為離散維度，然後為值重新建立別名。有關離散與連續以及維度與度量的詳情，請參閱：

- [維度和度量（藍色和綠色）](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles.htm)
- [將量值轉換為維度](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles_convertdimtomeas.htm)
- [在離散和連續之間轉換欄位](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles_convertdisctocont.htm)

### 已發佈資料來源

或者，由於已連線到已發佈資料來源，所以離散維度的「別名」選項可能會丟失。使用已發佈資料來源時，無法建立或編輯別名。您只能在您建立於工作簿中的欄位上變更別名。可以編輯已發佈資料來源上的「度量名稱」欄位別名，除非發佈前已設定。若未發佈資料來源，則可以複製欄位（按右鍵 > **複製**），並編輯複製欄位的別名而不受限制。