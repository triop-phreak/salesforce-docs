---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 545d9e09fbc29aa17ccbd329383eec54053d4cb6da5b216b6267344faf0b6958
title: 編輯軸
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/formatting_editaxes.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/formatting_editaxes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06eda6e232fa0461ac86ebab0acd0e4fb98a679c75b1364c6af0fb97a4dd9455
description: Edit axis range, scale, and appearance for continuous fields in a view.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 編輯軸

在向「欄」或「列」架新增連續欄位（背景為綠色的欄位）時，該欄位會向檢視新增一個軸。軸可顯示位於一個值範圍內的資料點。對於每個軸，您可以指定範圍、標度和刻度線屬性。

按兩下軸以開啟「**編輯軸**」對話方塊，並變更軸設定和格式設定。如果無法編輯軸，請參閱[為何我無法編輯軸？](#Why)

![設定軸的格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_editaxes_img_102.png)

_在本例中，「列」架上的「Profit」（利潤）欄位（一個連續量值）將建立垂直軸，「欄」架上的「Order Date」（訂單日期）欄位（一個連續日期維度）將建立水準軸。_

**附註：**有關設定標題和欄位標籤的格式的詳情，請參閱[在工作表層級設定格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_worksheet.htm)和[設定欄位和欄位標籤的格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_fields.htm)。有關連續和離散欄位的詳細資料，請參閱[維度和度量（藍色和綠色）](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles.htm)。

## 編輯軸範圍

若要編輯軸範圍，請按兩下要編輯的軸。

![折線圖說明一段時間內的利潤，其中內容功能表醒目提示「編輯軸」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axes5.png)

**附註：**在 Tableau Desktop 中，您也可以以右鍵按一下（在 Mac 上， Control + 按一下）軸，然後選取「編輯軸」。在 Web 製作過程中，您可以按一下軸上的箭頭按鈕，然後選取「編輯軸」。

當您選取軸時，與軸關聯的標記未被選定，因此您可以編輯軸和設定軸格式而不修改標記。

**若要選取與軸關聯的標記**，請以右鍵按一下軸並選取「**選取標記**」。您也可以單獨選取每個標記。有關詳情，請參閱[選取標記](https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_pan_zoom.htm#Select)。

## 為何我無法編輯軸？

如果您無法編輯軸，則它很有可能是標題，而不是軸。

- 「列」和「欄」架上的連續欄位（綠色背景）會在檢視中建立軸。當您以右鍵按一下軸時，您將看到此功能表：
    
    ![折線圖顯示三個關鍵細分市場（消費者、企業和家庭辦公室）隨時間推移的銷售額趨勢。內容功能表顯示顯示或隱藏標頭的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axes_headers_continuous.png)
- 「列」和「欄」架上的離散欄位（藍色背景）會建立標題，而不是軸。當您以右鍵按一下標題時，您將看到此功能表：
    
    ![折線圖顯示三個關鍵細分市場（消費者、企業和家庭辦公室）隨時間推移的銷售額趨勢。內容功能表顯示顯示或隱藏標頭的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axes_headers_discrete.png)

可透過以右鍵按一下標題並選取「設定格式」來編輯標題的格式設定。

有關設定標題和欄位標籤的格式的詳情，請參閱[在工作表層級設定格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_worksheet.htm)和[設定欄位和欄位標籤的格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_fields.htm)。有關連續和離散欄位的詳細資料，請參閱[維度和度量（藍色和綠色）](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles.htm)。

## 隱藏和重新顯示軸及標頭

如果您已隱藏檢視中的軸或標頭，您可以從檢視的相關欄位再次檢視該內容。

隱藏軸

在檢視中以右鍵按一下（在 Mac 上按住 Control 按一下）軸，並然後清除「顯示標題」選項旁邊的核取標記。

**顯示之前隱藏的軸**

右鍵按一下（在 Mac 上按住 Control 按一下）與您想要顯示的軸關聯的檢視中的連續欄位，按一下下拉式功能表，然後按一下「顯示標題」。

![隱藏和顯示標頭。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/hide_reshow_axis.gif)

有關詳情，請參閱[檢視的部件](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm)中的[軸](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm#Axes)。

**隱藏一個標題**

在檢視中以右鍵按一下（在 Mac 上按住 Control 按一下）標頭，並然後清除「顯示標題」選項旁邊的核取標記。

**顯示之前隱藏的標題**

右鍵按一下（在 Mac 上按住 Control 按一下）與您想要顯示的標題關聯的檢視中的離散欄位，按一下下拉式功能表，然後按一下「顯示標題」。

![隱藏和顯示標頭。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/hide_reshow_header.gif)

有關詳情，請參閱[檢視的部件](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm)中的[標題](https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm#Headers)。

有關連續和離散欄位的詳細資料，請參閱[維度和度量（藍色和綠色）](https://help.tableau.com/current/public/desktop/zh-tw/datafields_typesandroles.htm)。

## 變更軸範圍

您可對軸範圍進行限制，以便重點關注檢視中的某些資料點。

例如，假設您的檢視顯示過去四年的銷售額。自動軸可能會顯示從 0 到 750,000 美元的範圍。如果銷售額從不低於 470,000 美元，您可以將軸範圍調整為從 470,000 美元開始，並重點關注資料點實際所在的位置。

**變更軸範圍：**

1. 按兩下要編輯的軸。您也可以以右鍵按一下（在 Mac 上，Control + 按一下）軸，然後選取「編輯軸」。
2. 在「編輯軸」對話方塊中，選取以下選項之一：
    
    - 自動。根據檢視中使用的資料自動確定軸範圍。
    - 所有列或欄使用統一軸範圍。針對檢視中的所有窗格將軸範圍統一設定為最大資料範圍。
    - 每列或每欄使用獨立軸範圍。獨立設定軸範圍。檢視中每個窗格的軸範圍均不相同，具體情況取決於每個窗格中的資料範圍。
    - 固定。將軸的起點和/或終點設定為具體值。您可以同時固定軸的兩端，或只固定一端。如果同時固定軸的兩端，則軸範圍由您指定的值確定。如果只固定軸的一端，則必須將軸的另一端設定為自動、統一或獨立。
3. 您也可以指定是否包含零。如果清除了「包括零」核取方塊，則軸範圍將進行調整，以便僅顯示資料中的值範圍。
4. 按一下「OK」（確定）。
    
    ![包含範圍選項的編輯軸對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_editaxes_img_201.png)

## 將軸標度變更為倒序或對數

軸標度選項包括「倒序」和「對數」。

如果選取「對數」，您可以隨後指定「正值」或「對稱」。「對數」顯示在對數標度軸上包含正值、0 或負值的資料，最適合於在對數標度上呈現很大的負值以及很大的正值（或兩值）。若要瞭解相關詳細資料，請參閱[關於對稱對數軸轉換](#Transform)。

**變更軸的標度：**

1. 按兩下要編輯的軸。您也可以以右鍵按一下（在 Mac 上，Control + 按一下）軸，然後選取「編輯軸」。
2. 在「編輯軸」對話方塊中的「常規」索引標籤上，為軸標度選取「倒序」或「對數」。
    
    用於選取「對稱」或「正值」的選項僅在軸範圍超出閉區間「-10, 10」時才可用。
    
    **對數**：為對數標度選取「正值」或「對稱」。「對稱」選項顯示在對數標度軸上包含正值、0 和負值的資料。預設情況下，將以 10 的冪次來繪製刻度線，但您可以指定大於 1 的任何底數。
    
    ![散佈圖說明銷售額和利潤之間的關聯性，並附有「編輯軸」對話方塊，其中醒目提示「刻度」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/editaxis_symlog.png)
3. 按一下「刻度線」索引標籤，並選取以下選項之一：
    
    - 自動 — 用 10 的冪次繪製主要刻度線。
    - 固定 — 用指定指數繪製主要刻度線。在「冪次」文字方塊中鍵入數字。
    - 無 — 不顯示主要刻度線。
4. 完成後，按一下「確定」。

還可以透過在「編輯軸」對話方塊的「常規」索引標籤上的「標度」區域中選取「反向」將軸反向。

### 關於對稱對數軸轉換

對稱對數軸會對軸應用面積雙曲正弦轉換：

`asinh(x) = ln(x + √(x^2 +1))`

對於大值 (|x| >> 1)，

`asinh(x)~ln(x), x > 0`

`asinh(x)~-ln(x), x < 0`

因為為所有實數值（特別是負數）定義了 _asinh_，所以此轉換允許您在對數標度上呈現很大的負值以及正值（或兩者）。

但是，儘管對數軸可用於呈現非常小值的標度，但對稱對數軸不能用於呈現非常小值的標度。

對於小值 (|x| < 1)，

`asinh(x) ≈ x`

為小值使用對稱對數軸標度的效果類似於使用線性標度（即正常的定量軸）。

## 變更軸的外觀

每個軸都具有一個基於檢視中的欄位自動組建的標題。可以使用「編輯軸」對話方塊來指定自訂軸標題並新增副標題。您還可以指定軸的標度，例如，是否使用對數標度或者是否將軸反轉。

**變更軸的外觀：**

1. 以右鍵按一下（在 Mac 上，Control + 按一下）要編輯的軸，並選取「編輯軸」。
2. 在「編輯軸」對話方塊中，在「標題」文字方塊中鍵入一個新標題。
    
    ![編輯軸對話方塊，醒目提示編輯軸標題的設定。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axis_appearance1.png)
3. 若要新增自訂副標題，請清除「自動」核取方塊。
4. 若要變更軸的標度，請選取以下選項之一：
    
    - 倒序 - 選取此選項可將軸上值的順序反轉。
    - 對數 - 選取此選項可在軸上使用對數標度。
        
        ![編輯軸對話方塊，醒目提示編輯軸刻度（反向和對數）的設定。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axis_appearance3.png)
5. 按一下「OK」（確定）。

## 為刻度線設定格式

您可以指定沿軸顯示刻度線的頻率。Tableau 允許您同時修改主要刻度線和次要刻度線。主要刻度線附帶有單位標籤，而次要刻度線僅表示主要刻度線之間的較小增量。您可以選取使用自動或固定刻度線或都不使用。

**為刻度線設定格式：**

1. 以右鍵按一下（在 Mac 上，Control + 按一下）要編輯的軸，並選取「編輯軸」。
2. 在「編輯軸」對話方塊中，選取「刻度線」索引標籤。
3. 對於「主要刻度線」和「次要刻度線」，可選取以下選項之一：
    
    - 自動 — 選取此選項可基於檢視中的資料自動顯示刻度線。
    - 固定 — 選取此選項可指定顯示刻度線的頻率並指定開始值。
    - 無 — 選取此選項可完全隱藏刻度線。
4. 按一下「OK」（確定）。
    
    ![包含範圍選項的編輯軸對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/formatting_editaxes_img_301.png)

## 範例：使用不同軸範圍（統一、獨立、固定）

在此範例中，將使用相同資料構成三個檢視。但是，每個檢視將使用不同的軸範圍格式。這些檢視使用**「Sample - Superstore」**資料來源顯示四年中三個產品類別的彙總總銷售額。

[使用統一軸範圍組建檢視](#UniformAxis)

[使用獨立軸範圍組建檢視](#IndiependentAxis)

[使用固定軸範圍組建檢視](#FixedAxis)

### 使用統一軸範圍組建檢視

統一軸範圍意味著向檢視中的每列或每欄應用同一範圍。該範圍是基於基礎資料值自動組建的。

1. 將「Order Date」（訂單日期）維度放在「欄」架上，並將**「Category」（類別）**維度放在「列」架上。
2. 將「Sales」（銷售額）量值放在「列」架上。
    
    此時會將該量值自動彙總為總和，並向檢視中新增一個軸。預設情況下，檢視使用統一軸範圍。請注意，每個產品類別的軸範圍相同，均為 0 至 250,000。
    
    ![描繪軸沿著統一範圍的檢視的圖形。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_range1.png)

### 使用獨立軸範圍組建檢視

使用獨立軸範圍時，每列或每欄將具有自己的基於基礎資料值的軸範圍。

1. 在檢視中以右鍵按一下（在 Mac 上，Control + 按一下）「SUM(Sales)」軸，並選取「編輯軸」。
    
    ![標頭內容功能表，其中核取「顯示標頭」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_range5.png)
2. 在「編輯軸」對話方塊中，選取「每列或每欄使用獨立軸範圍」。
    
    ![編輯軸範圍選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_range6.png)
3. 按一下 X 關閉包含目前設定的對話方塊。
    
    現在，每個產品類別的軸範圍均相互獨立。「Technology」（技術） 和「Office Supplies」（辦公用品）類別的範圍仍為 0 到 250,000，但「Furniture」（傢俱）類別的範圍為 0 至 200,000 多一點。
    
    ![描繪軸沿著獨立範圍的檢視的圖形。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_range2.png)

### 使用固定軸範圍組建檢視

您可以固定軸的一端或兩端，以便自訂可在檢視中看到的資料量。

第一個範例顯示如何同時固定軸的兩端。第二個範例顯示如何只固定軸的一端，然後為檢視中的所有窗格定義軸範圍。

**固定軸的兩端：**

1. 在檢視中以右鍵按一下（在 Mac 上，Control + 按一下）「SUM(Sales)」軸，並選取「編輯軸」。
2. 在「編輯軸」對話方塊中，選取「固定」，然後透過在文字方塊中鍵入相應內容或彼此相對拖動滑塊來定義「開始」和「結束」值。對於此範例，請為「開始」鍵入 **0**，並為「結束」鍵入 **200,000**。
    
    ![描繪度量的「格式欄位」對話方塊的圖形。選取「軸範圍」索引標籤，以便您可以定義固定（自訂）軸範圍。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_range3.png)
3. 按一下 X 關閉包含目前設定的對話方塊。
    
    類別現在將僅顯示銷售額中最高 $200,000 的值。這些軸標有圖釘符號 ![軸鎖圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axes_lock.png) ，表示您已限制軸範圍，有些資料可能無法顯示。
    
    ![描繪軸沿著固定（自訂）軸範圍的檢視的圖形。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_range4.png)

**固定軸的一端**：

1. 在檢視中以右鍵按一下（在 Mac 上，Control + 按一下）「SUM(Sales)」軸，並選取「編輯軸」。
2. 在「編輯軸」對話方塊中，選取「固定」，按一下「固定結束日期」下拉式功能表，然後選取「獨立」。

![編輯軸範圍選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_range7.png)

4. 按一下 X 關閉包含目前設定的對話方塊。
    
    請注意，各個類別現在的軸範圍略有不同。例如，「Office Supplies」（辦公用品）的軸範圍為 0 到 250,000 美元，而「Furniture」（傢俱）的軸範圍僅為 0 到 200,000 美元。
    
    ![折線圖，按類別顯示隨時間推移的銷售額。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/format_range8.png)
    
    有關自動、統一和獨立軸範圍的不同之處的詳細資料，請參閱[編輯軸](#AxisRange)。