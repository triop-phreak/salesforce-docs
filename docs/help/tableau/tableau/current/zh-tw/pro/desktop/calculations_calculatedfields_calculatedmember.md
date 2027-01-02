---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de980ed424e91120de045182b1edf461c14a479ed60523b4fe5e72b37a0af4f5
title: 如何建立計算成員
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/calculations_calculatedfields_calculatedmember.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields_calculatedmember.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29fe791e2501b27295a251da18157d1d3b4ecc09fa2187f701dc05528ecbfebf
description: Create calculated members in multidimensional data sources using MDX formulas.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 如何建立計算成員

如果您正在使用多維資料來源，則可以使用 MDX 公式代替 Tableau 公式來建立計算成員。計算成員可以是計算度量，即資料來源中的新欄位，就像計算欄位一樣。也可以是計算維度成員，即現有階層內的新成員。也可以是計算維度成員，即現有分層結構內的新成員。例如，維度 \[產品\] 有三個成員（汽水、咖啡和餅乾），則可以定義一個對 \[汽水\] 和 \[咖啡\] 成員求和的新計算成員 \[飲料\] 。當您將 \[產品\] 維度放在 \[列\] 架上時，它將顯示四列：Soda、Coffee、Crackers 和 Beverages。

**附註：**在 Tableau 中，只支援 Windows 中的多維資料來源。

## 定義計算成員

透過從 \[資料\] 窗格功能表中選取 \[計算成員\] ，您可以定義計算維度成員。在開啟的 \[計算成員\] 對話方塊中，您可以建立、刪除和編輯計算成員。

![已選取計算成員的維度下拉式功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/calc_field10.png)

若要建立新計算成員，請執行以下操作：

1. 按一下 \[新建\] 在對話方塊頂端的計算成員清單中新增一個新列。
    
    ![計算成員對話方塊，其中醒目提示新建按鈕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/calc_member2.png)
2. 在對話方塊的 \[成員定義\] 區域鍵入新計算成員的名稱。
    
    ![計算成員定義對話方塊，其名稱設定為 South（南部），階層設定為 Market Segment（市場區段）。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/calc_member3.png)
3. 指定新計算成員的父成員。 \[所有成員\] 預設情況下處於選定狀態。但您可以選取 \[選定的成員\] 以瀏覽分層結構並選取特定父成員。
    
    **附註：**如果連線到 Oracle Essbase，則無法指定父成員。
4. 為新成員指定計算順序。
    
    有時資料來源中的單個儲存格可使用兩個不同的公式定義。計算順序定義為每個公式的計算先後順序。計算順序低的公式先進行計算。預設計算順序為零。
5. 如果連線到 Microsoft Analysis Services 資料來源，則計算編輯器包含 \[在 SSAS 之前執行\] 核取方塊。選取此選項以在任何 Microsoft Analysis Services 計算之前執行 Tableau 計算。有關連線到 Microsoft Analysis Services 資料來源的資訊，請參閱 [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/zh-tw/examples_msas.htm)。
6. 在白色大文字方塊中鍵入或粘貼一個 MDX 運算式。
7. 按一下 \[檢查公式\] 以檢查公式是否有效。
8. 完成後，按一下 \[確定\]。

新成員將顯示在 \[資料\] 窗格的 \[度量\] 區域中（如果選取 \[\[度量\]\] 作為父成員），或者顯示在指定父成員下的 \[維度\] 區域中。可以像檢視中的其他任何欄位那樣使用該新成員。