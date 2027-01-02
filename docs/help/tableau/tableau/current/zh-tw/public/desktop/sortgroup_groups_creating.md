---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5ff0cb8bd16a659c6a4050970582eaa5373d0206aec2a5bc3a7e4c1a9a7a2e4
title: 對資料進行分組
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/sortgroup_groups_creating.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_groups_creating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ece29d5f64aaef90712fc20de429cbde054e323190bc23334f8e3028b7b4b542
description: Create groups to combine related members in a field.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 對資料進行分組

您可以建立群組以在欄位中合併相關成員。例如，如果您正在使用一個顯示各科平均考試分數的檢視，則您可能需要將某些科目分組在一起以建立科目類別。 \[English\] 和 \[History\] 可合併到 \[Liberal Arts Majors\] 群組中，而 \[Biology\] 和 \[Physics\] 可分組為 \[Science Majors\] 。

群組對於更正資料錯誤（例如，將 CA、Calif. 和 California 合併成一個資料點）以及回答 \[假設\] 類型的問題（例如， \[如果將 East 和 West 地區合併在一起，會怎麼樣?\] ）十分有用。

## 建立群組

有多種建立群組的方式。您可以利用 **\[資料\]** 窗格中的欄位來建立群組，或者透過在檢視中選取資料，然後按一下群組圖示來建立群組。

### 透過在檢視中選取資料來建立群組

1. 在檢視中，選取一個或多個資料點，然後在出現的工具提示上按一下群組圖示 ![回形針附件圖示和內容功能表圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc1.png)。
    
    **附註：** 您也可以在工作區頂端的工具列上選取群組圖示。
    
    如果檢視中有多個詳細資料層級，則必須選取層級才能組合成員。您可以選取對所有維度進行組合，也可以選取只對一個維度進行組合。

### 利用 \[資料\] 窗格中的欄位來建立群組

1. 在 **\[資料\]** 窗格中，以右鍵按一下欄位，然後選取 **\[建立\]** \> **\[群組\]** 。
    
    ![資料窗格中含內容功能表的欄位，顯示在何處分組欄位或建立計算欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc4.png)
2. 在 \[建立群組\] 對話方塊中，選取要組合的多個成員，然後按一下 \[組合\] 。
    
    ![編輯群組對話方塊包含三個群組：儲存、耗材和資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc6.png)

所選的成員將合併為單個群組。預設名稱是使用合併的成員名稱建立的。

要重新命名群組，請在清單中選取它，然後按一下 \[重新命名\] 。

**提示**：您可以使用對話方塊右下角的 **\[尋找\]** 選項搜尋成員。（僅 Tableau Desktop）

![編輯群組對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc7.png)

## 包括其他群組

在 Tableau 中建立群組時，您可以選取將所有剩餘或未分組的成員歸入到 \[其他\] 群組中。

\[包括其他\] 選項對於反白顯示某些群組或將特定群組與其他所有群組進行比較很有用。例如，如果有一個顯示銷售與利潤產品類別的檢視，則可能需要在檢視中反白顯示高低績效類別，並將所有其他類別歸入到 \[其他\] 群組中。

<table><colgroup><col><col></colgroup><tbody><tr><th>包括其他</th><th>不包括其他</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/ad-hoc24.png" alt="演示三類績效者（高、低和其他）之間利潤和銷售之間相關性的散點圖。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/ad-hoc25.png" alt="演示八個產品類別的利潤和銷售額之間的相關性的散點圖。"></td></tr></tbody></table>

**要包括其他群組，請執行以下操作：**

1. 在 **\[資料\]** 窗格中，以右鍵按一下群組欄位，並選取 \[編輯群組\] 。
2. 在 \[編輯群組\] 對話方塊中，選取 \[包括其他\] 。
    
    ![編輯群組對話方塊，其中包含三個群組的清單：其他、高績效者和低績效者。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc23.png)

## 編輯群組

在建立分組欄位後，您可以在群組中新增和刪除成員、建立新群組、變更預設群組名稱以及變更分組欄位的名稱。您可以直接在檢視中進行某些變更，而其他變更則透過 \[編輯群組\] 對話方塊進行。

**要將成員新增到現有群組，請執行以下操作：**

- 在 **\[資料\]** 窗格中，以右鍵按一下群組欄位，然後按一下 \[編輯群組\]。
    
    ![資料窗格中含內容功能表的欄位，顯示在何處選取「編輯群組」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ad-hoc8.png)
- 在 \[編輯群組\] 對話方塊中，選取一個或多個成員並將其拖到您想要的群組中。
- 按一下 \[OK\] （確定）。

**要從現有群組中刪除成員，請執行以下操作：**

- 在 **\[資料\]** 窗格中，以右鍵按一下群組欄位，然後按一下 \[編輯群組\]。
- 在 \[編輯群組\] 對話方塊中，選取一個或多個成員，然後按一下 \[取消分組\] 。
    
    成員將從當前群組中刪除。如果您有 \[其他\] 群組，則會向其新增成員。
- 按一下 \[**OK**\] （確定）。

要在群組欄位中建立新群組，請執行以下操作：

- 在 **\[資料\]** 窗格中，以右鍵按一下群組欄位，然後按一下 \[編輯群組\]。
- 在 \[編輯群組\] 對話方塊中，選取一個或多個成員，然後按一下 \[分組\] 。
- 按一下 \[OK\] （確定）。

**附註：** 要重新命名群組，請在 \[編輯群組\] 對話方塊中選取群組，然後按一下 **\[重新命名\]** 。

## 另請參閱

[使用群組為檢視設定色彩](https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_groups_editing.htm)

[透過將資料分組來糾正資料錯誤或合併維度成員](https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_groups.htm)

## 此區段的其他文章