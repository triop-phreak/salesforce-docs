---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e465530cfe3b3b322b5dd8cb083ae649fc7296825a52d4a89a1a0157ec901ce
title: 取代資料來源
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/zh-tw/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcabcb8215250a93097cbf929f0c9835b13cbe98811bdb1d9ffee92521b6aa1f
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 取代資料來源

**附註：**Tableau Cloud 或 Tableau Server 不支援取代資料來源，必須在 Tableau Desktop 中執行此動作。

可以使用不同的資料來源更新工作簿或工作表。取代資料來源不會合併或編輯資料來源。它重新定向工作表中的欄位以對應到新資料來源中的相應欄位。使用者在_原始_資料來源中建立的任何欄位都將複製到新資料來源。原始資料來源中未包含的欄位必須在取代舊資料來源之前手動複製並貼上到_新增_資料來源。取代資料來源時，不會複製資料夾結構。

兩個資料來源不必完全相同，資料來源之間的任何差異都將影響工作簿中的工作表以及檢視中的欄位。將從「資料」窗格中移除新資料來源中不存在（或具有不同名稱）的任何欄位、群組、集和計算欄位。有關如何替換欄位引用以修復無效欄位的詳細資料，請參閱[編輯資料來源](https://help.tableau.com/v0.0/pro/desktop/zh-tw/howto_connect.htm)。

### 取代資料來源

完成以下步驟以取代資料來源。

1. 開啟連線到_原始_資料來源的工作簿。
2. 選取 \[資料\] \> \[新資料來源\] ，然後連線到_新_資料來源。
3. 在 \[資料來源\] 頁面上，將一個表拖到畫布上以設定資料來源（如果未自動完成此操作）。
4. 轉到工作表標籤，並選取 \[資料\] \> \[替換資料來源\] 。
    
    **附註：** 檢視中至少必須有一個欄位， \[替換資料來源\] 選項才可用。
    
    ![管理資料來源的選項下拉式功能表。](/tableau/next/zh-tw/pro/desktop/zh-tw/Img/connect_basic_replace1.png)
5. 在 \[替換資料來源\] 對話方塊中，選取 \[當前\] 資料來源與 \[替換\] 資料來源。
6. （可選）在**「當前」**欄位下，選取核取方塊以僅取代當前工作表。
7. 完成後，按一下「確定」。

所有使用_原始_資料來源的工作表、儀表板和故事都更新為使用_新_資料來源。您可以按一下工具列上的 \[撤銷\] 可撤銷變更並恢復為原始資料來源。

**附註：**只有當兩個資料來源都是關係資料來源，或者兩個資料來源都是多維資料集（多維）資料來源時，您才能將一個資料來源替換為另一個資料來源。在 Tableau 中，只支援為 Windows 使用多維資料集資料來源。

### 取代單一工作表的資料來源

若您希望取代單一工作表的資料來源，請選取「僅取代目前工作表」核取方塊。

![](/tableau/next/zh-tw/pro/desktop/zh-tw/Img/replace_datasource.png "取代資料來源對話方塊，已選取核取方塊，以僅取代目前工作表")

## 已發佈資料來源

使用者從工作簿發佈資料來源時，Tableau Desktop 目前的工作簿將自動連線到發佈的資料來源，並關閉本機資料來源。有關發佈資料來源詳情請參閱[發佈資料來源](https://help.tableau.com/v0.0/pro/desktop/zh-tw/publish_datasources.htm)。