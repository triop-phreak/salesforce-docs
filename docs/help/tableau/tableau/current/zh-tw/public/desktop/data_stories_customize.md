---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8aa05c37fc94b6875307c7f9eb8f376de98088e6ac74d5277c9e31cb0fa8a3b2
title: 自訂 Tableau 資料故事
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_stories_customize.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_stories_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac2715125b39c0598b06107c1f9c6d0982bdecffacefb71643a7032fad8bb428
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 自訂 Tableau 資料故事

**Tableau 資料故事的重要變化**

Tableau 資料故事將在 Tableau Desktop、Tableau Cloud， 和 Tableau Server 中於 2025 年 1 月 (2025.1) 淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau Pulse Tableau AI 重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-ai)

您可以使用為您的受眾量身定制的自訂語言，以針對業務的特定見解來補充您的 Tableau 資料故事。從資料故事中確定對您的受眾最重要的分析和資料，並使用您自己的語言建立最具影響力的故事。與整體 Tableau 資料故事一樣，自訂內容中使用的資料和變數是動態的，會隨著儀表板進行調整。  

## 新增自己的見解

1. 在資料故事中，按一下編輯，以開啟編輯對話方塊。
2. 找到要描述的區段，然後按一下新增自訂項目。  
      
    ![編輯故事對話方塊，允許使用者選擇哪些句子出現在故事中](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_custom_add.png)
3. 在出現的欄位中輸入自訂文字。
4. 按一下儲存。

## 新增頁首和頁尾

可以在資料故事的頂部和底部插入自訂文字。透過頁首和頁尾，可以將自己的質化分析新增到故事中，包括對資料趨勢的額外詮釋，或附加法律和隱私權免責聲明。  
  

1. 在資料故事中，按一下編輯，以開啟編輯對話方塊。
2. 按一下顯示註釋開關。
3. 輸入自訂註釋。  
      
    ![編輯故事對話方塊，「顯示註釋」開關處於開啟位置。自訂註釋顯示「這是我的自訂註釋」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_custom_note.png)
4. 按一下儲存。

您的註釋現在會顯示在資料故事的頂部或底部。  

## 新增函數

在資料故事中使用函數是自訂故事並找到對您和您的業務最重要的見解的好方法。

例如，若想知道一段時期內旅遊收入的平均總和，請選取 Average 作為您的函數，然後將度量指定為 SUM(Tourism Inbound)。這會傳回入境旅遊的平均總和。  
  

1. 在資料故事中，按一下編輯，以開啟編輯對話方塊。
2. 按一下方塊右側的功能表，然後選取新增函數。  
      
    ![編輯故事對話方塊，選取其中一個故事句子後，會開啟功能表。醒目提示「新增函數」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_custom_add_function.png)
3. 選取資料故事函數，並填寫必填欄位。  
      
    ![用於輸入函數的開放欄位，以及用於定義自訂函數、維度、度量和篩選器維度值的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_custom_add_function_complete.png)
4. 按一下新增到區段。
5. 按一下儲存。  
      
    ![頁尾中有自訂註釋的範例故事。醒目提示自訂註釋，故事的其餘部分處於陰影中。註釋顯示「每年平均總和為 4340.9 億」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_function_story.png)

自訂內容現在顯示在您的資料故事中。  
  

## 新增條件

對於撰寫的每個自訂句子，可以新增決定該句子是否在資料故事中呈現的條件。若滿足條件，自訂句子將出現在故事中。若不滿足條件，則不會出現自訂句子。  

可以對每個自訂句子套用多個條件，並且可以使用「新增條件」對話方塊中的任意或全部按鈕組合這些條件。

條件式陳述式最常用於數值比較，但該函數還支援使用等號 (=) 或不等號 (!=) 進行字串比對。  
  

1. 在資料故事中，按一下編輯，以開啟編輯對話方塊。
2. 輸入自訂句子。
3. 按一下方塊右側的功能表，然後選取新增條件。
4. 定義用於通知條件式邏輯的自訂函數。在此範例中，「我們已達到配額」這句話可表明入境旅遊總和是否大於 5 萬億。  
    ![可以在其中輸入條件的文字欄位。「新增條件」按鈕和定義何時滿足條件的兩個公式欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_custom_add_condition.png)
5. 按一下新增到區段。
6. 按一下儲存。

現在，僅當滿足條件時，自訂句子才會出現在資料故事中。  

## 複製自訂內容

您可以輕鬆地複製新增到資料故事中的自訂內容，從而更輕鬆地建置句子的不同變體。我們建議在套用臨界值、建置語言變體和建立不同的邏輯變體時複製完全建置的自訂句子。  
  

1. 在資料故事中，按一下編輯，以開啟編輯對話方塊。
2. 建立自訂句子，若需要，包括函數和條件。
3. 在完成的句子方塊中，按一下方塊右側的功能表，並選取複製。  
    ![編輯故事對話方塊，選取其中一個故事句子後，會開啟功能表。醒目提示「複製」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_custom_duplicate.png)
4. 按一下複製的句子，根據需要進行更新，然後按一下新增到區段。
5. 按一下儲存。

複製句子時，所有的函數和條件式陳述式也會複製過來。複製的項目符號會直接出現在同一區段中原始項目符號的下方。

**附註**：複製的項目符號只能新增到原始項目符號所在的區段。  

## 在向下鑽研區段中新增自訂內容

對於具有兩個維度的故事，第一個區段之後的每個區段都稱為向下鑽研區段。向下鑽研區段側重於單個主要維度實體（即以下範例中的美洲）。  

由於向下鑽研區段具有相同的內容結構，所以在第一個區段（即歐洲）中新增的自訂內容會套用於每個其他區段（即美洲）。只能在第一個向下鑽研區段中建立或編輯內容。  
  

1. 在資料故事中，按一下編輯，以開啟編輯對話方塊。
2. 在第一個向下鑽研區段中，按一下向每個實體新增自訂項目。
3. 輸入自訂內容。
4. 按一下儲存。  
      
    ![編輯故事對話方塊，其中有一個按鈕，上面寫著「向每個實體新增自訂項目」](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_stories_custom_drilldown_after.png)

向下鑽研區段中的自訂內容已經有一個稱為目前類別值（動態）的內容變數。這會建立一個稱為目前類別值（動態）的維度值選項，該選項始終顯示向下鑽研區段所涉及的區段。

> [!TIP]
> 
> **提示：**要建立僅出現在單個特定的向下鑽研區段中的內容，可以使用條件式邏輯來確保該內容只在適當的地方寫入。

## 此區段的其他文章