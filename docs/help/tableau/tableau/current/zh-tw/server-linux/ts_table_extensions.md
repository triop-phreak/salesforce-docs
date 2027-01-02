---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8268c427f417a6b3c072d2b6adabe4b96b1bf54691034736d1ff28f030f271e7
title: 資料表擴充功能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4dfb05d0370cebbf6289fb6eb8a76c11012e53e16f534aff15844cc7352c6deb
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[跳至主要內容](#main-content)

# 資料表擴充功能

資料表擴充功能允許您使用分析擴充功能指令碼建立新的資料表。您可以編寫自訂 TabPy 或 Rserve 指令碼，並可選擇新增一或多個輸入表。Tableau Cloud、Tableau Server 和 Tableau Desktop 支援資料表擴充功能。本文件重點介紹 Tableau Server。

**注意：**每次開啟工作簿或重新整理資料來源時，資料都會重新整理。

### 優點

資料表擴充功能對新使用者和有經驗的使用者都有以下好處。

- 更快的資料處理
- 低程式碼編輯器
- 與[「資料問答」](https://help.tableau.com/current/server/zh-tw/ask_data.htm)和[「資料詮釋」](https://help.tableau.com/current/server/zh-tw/explain_data_basics.htm)整合
- 與 TabPy 和 Rserve 整合
- 結果可用於組建儀表板或視覺效果。

## 必要條件

在可以使用資料表擴充功能之前，您必須完成以下清單。

- 設定分析擴充功能
    - 有關設定分析擴充功能連線的步驟，請參閱[使用分析擴充功能連線設定連線](https://help.tableau.com/current/server/zh-tw/config_r_tabpy.htm)。
- 發佈您的工作簿。

## 建立表計算

要建立新的資料表擴充功能，請完成以下步驟。

1. 開啟已發佈的工作簿。

**注意：**必須先發佈工作簿，然後才能新增資料表擴充功能。

3. 在**「試算表」**下，選擇**「新增資料表擴充功能」**。
    
    ![連線功能表](/tableau/current/zh-tw/server-linux/zh-tw/Img/new_table_extension.png)
4. （可選）將工作表拖曳到資料表擴充功能窗格中。
5. 在**「選擇連線」**下，選取分析擴充功能。
    
    ![分析擴充功能下拉式功能表](/tableau/current/zh-tw/server-linux/zh-tw/Img/choose_analytics_extension.png)
6. 在**「指令碼」**中，輸入指令碼。
7. 選取**「套用」**。
8. 選擇**「立即更新」**，結果將出現在**「輸出表」**索引標籤中。
    
    ![輸出結果表](/tableau/current/zh-tw/server-linux/zh-tw/Img/table_extension_output_table.png)
9. 在**「名稱」**欄位中，為新的資料表擴充功能輸入唯一的名稱。
10. 前往工作表索引標籤並發佈工作簿以儲存。

**注意：**如果編輯輸入表，必須再次按**「套用」**才能查看或使用更新的輸出表資料。

> [!TIP]
> 
> **疑難排解提示**：如果資料表擴充功能遇到錯誤，請嘗試使用**「儲存」**按鈕旁邊的圓形**「重新整理」****「資料」****「來源」**按鈕。

### **資料表擴充功能與分析擴充功能**

Tableau 有幾個不同的功能，名稱中帶有「擴充功能」。雖然其中一些產品不相關，但資料表擴充功能和分析擴充功能是相關的。資料表擴充功能功能依賴於與分析擴充功能的連線才能運作。讓我們分解每個功能。

#### 資料表擴充功能

資料表擴充功能功能允許您建立將資料和處理指令碼傳送到分析擴充功能的工作簿計算。傳回的結果在資料來源索引標籤上顯示為資料表，在工作簿中顯示為度量和維度。

#### Analytics 擴充

分析擴充功能功能允許您使用 Python、外部工具和外部平台等程式設計語言擴充 Tableau 動態計算。為分析擴充建立連線後，可透過計算欄位與外部伺服器溝通。有關詳情，請參閱[使用分析擴充功能設定連線](https://help.tableau.com/current/server/zh-tw/config_r_tabpy.htm)。