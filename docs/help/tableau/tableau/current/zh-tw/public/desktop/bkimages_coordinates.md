---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6460e2f106c2d1ff5af270c8f998c38a5519d9cf61d1f44603041f9681a99b7a
title: 尋找背景影像座標
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/bkimages_coordinates.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/bkimages_coordinates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a4441a1275fc467d08accf3c581cd345b0fdf5056f6067864dbf9bfb745c9c2
description: Plot data points on a background image by creating an X/Y coordinate table and joining it to your data.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 尋找背景影像座標

在許多情況下，您可能希望將資料對應到背景影像（而不是 Tableau 地圖）上。本文介紹如何在背景影像上繪製資料點。

此過程有若干步驟：

1. 在資料來源中為 X 和 Y 座標建立一個表。
2. 在 Tableau Desktop 中連線到您的資料來源，並將座標表與其餘資料聯接。
3. 匯入背景影像並組建檢視。
4. 為背景影像上的點新增註解。
5. 向資料來源中的座標表中新增座標。
6. 在 Tableau 中刷新您的資料來源。

## 步驟 1：建立座標表

在資料來源中建立一個表，該表包含用於標識唯一標記的欄。此範例中有三欄：

- 第一欄容納每個標記的唯一識別碼。
- 其他兩欄表示 X 和 Y 座標。

建立欄之後，將新的座標表聯接到原始資料來源。聯接基於原始資料來源和座標表中都使用的唯一識別碼（表示單一標記的識別字）進行。

1. 選取一個適合於背景影像的標度。如果影像的寬度大於高度，請使用 X：0-100 和 Y：0-50。
2. 對於此範例，在 Excel 中開啟 Tableau 存放庫中的 \[Sample Superstore\] Excel 檔案，並選取一個新工作表標籤。
3. 在新標籤上的表中放置一列，該列包含其中一個唯一識別碼，以及您為兩個標度選取的 X 和 Y 端點。
    
    在本例中， **\[Product Sub-category\] （產品子類）**是 \[Sample Superstore\] 中的一欄，它的其中一個成員是 **\[Tables\] （表）**。**X** 端點為 **100**，**Y** 端點為 **50**，因為這是背景影像的標度。
    
    ![資料表顯示產品子類別的資訊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage1_1.png)
4. 將標籤名稱變更為 **\[Coords\]** 並儲存檔案。

## 步驟 2：連線到座標表

1. 在新 Tableau 工作簿中，選取 **\[連線到資料\]** 。
2. 在 **\[連線到資料\]** 對話方塊中，選取 **\[Microsoft Excel\]** ，然後按一下 **\[下一步\]** 。
3. 在資料來源頁面上，執行下列操作：

- 將 \[Orders\] （訂單）工作表拖到 \[聯接\] 區域。
- 將 \[Coords\] （座標）工作表拖到 \[聯接\] 區域。
- 按一下聯接圖示可修改現有聯接。
- 在開啟的 \[聯接\] 對話方塊中，選取 **\[左側\]** ，然後為 **\[Data Source\] （資料來源）**欄選取 **\[Product Sub-Category\] （產品子類）**，並為 **\[Coords\] （座標）**欄選取 **\[Product Name (Coords)\] （產品名稱 (座標)）** 。
    
    ![在產品子類別和產品名稱（座標）上具有左聯結的聯結表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage13_1.png)

5. 關閉 \[聯接\] 對話方塊，然後選取工作表標籤以轉到工作表。

## 步驟 3：匯入背景影像

1. 在新工作表中，選取 **\[地圖\]** \> **\[背景影像\]** 、**\[範例 - 超級市場\]**。這將開啟 \[背景影像\] 對話方塊。
2. 在 **\[背景影像\]** 對話方塊中，按一下 **\[新增影像\]**。
3. 在 **\[新增背景影像\]** 對話方塊中，瀏覽到檔案並將其選中。
4. 對於 **\[X 欄位\]** ，在清單中選取 **\[X\]** 。
    
    **附註：**如果在清單中未看到 X 欄位，則意味著您需要將 X 欄位變更為連續數字。  
      
    若要將欄位變更為數位，請在 \[資料\] 窗格中以右鍵按一下 **\[X\]** 欄位，並選取 **\[變更資料類型\]** \> **\[數位(整數)\]** 。若要將欄位變更為連續，請在 \[資料\] 窗格中以右鍵按一下 **\[X\]** 欄位，並選取 **\[轉換為連續\]** 。  
      
    為 **\[Y\]** 欄位重複這些步驟。
5. 在 **\[右側\]** 文字方塊中，鍵入 **\[100\]** （100 是您在座標表中使用的數位）。
6. 對於 **\[Y 欄位\]** ，在清單中選取 **\[Y\]** 。
7. 在 **\[頂端\]** 文字方塊中，鍵入 **\[50\]** （50 是您在座標表中使用的數位）。確保在正確的文字方塊中鍵入內容。
    
    ![新增背景影像對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage3_1.png)
8. 按一下 **\[確定\]** ，然後在 **\[背景影像\]** 對話方塊中按一下 **\[確定\]** 。（忽略 **\[背景影像\]** 對話方塊中的 **\[有效\]** 設定 **\[否\]** 。）

## 步驟 4：尋找座標

1. 從 \[資料\] 窗格中，將 **\[X\]** 拖到 **\[欄\]** 架，並將 **\[Y\]** 拖到 **\[列\]** 架。
2. 在 **\[欄\]** 架上，以右鍵按一下 **\[X\]** ，並選取 **\[維度\]** 。
3. 在 **\[列\]** 架上，以右鍵按一下 **\[Y\]** ，並選取 **\[維度\]** 。
    
    **附註：**只有在 \[X\] 和 \[Y\] 欄位是以度量的形式引入 Tableau 的情況下，才必須執行此步驟。
    
    背景影像將出現在檢視中。
    
    ![具有背景影像的儀表板。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage4_1.png)
4. 以右鍵按一下 X 軸，並選取 **\[編輯軸\]** 。
    
    ![下拉式功能表上的編輯軸選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage5_0_0.png)
5. 在 **\[編輯軸\]** 對話方塊中，選取 **\[固定\]**，然後在 **\[起始\]** 文字方塊中鍵入 **0**，並在 **\[結束\]** 文字方塊中鍵入 **100**。
6. 按一下 \[**OK**\] （確定）。
7. 以右鍵按一下 Y 軸，並選取 **\[編輯軸\]** 。
8. 在 **\[編輯軸\]** 對話方塊中，選取 **\[固定\]**，然後在 **\[起始\]** 文字方塊中鍵入 **0**，並在 **\[結束\]** 文字方塊中鍵入 **50**。
9. 按一下 \[**OK**\] （確定）。
    
    現在軸將以 0 為起點。
    
    ![平面圖的背景影像。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage7_1.png)
10. 以右鍵按一下要在其中尋找座標的影像上的任何位置，並選取 **\[新增註解\]** \> **\[點\]** 。
    
    有關為檢視中的標記或點新增註解的詳情，請參閱 Tableau 說明中的[新增註解](https://help.tableau.com/current/public/desktop/zh-tw/annotations_annotations_add.htm)主題。
    
    ![包含標註點或區域選項的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage8_1.png)
11. 在 **\[編輯註解\]** 對話方塊中，按一下 **\[確定\]** 。
12. 為要新增註解的每個點重複步驟 10 和 11。
    
    座標將以標注的形式顯示在背景影像上。您可以將標注移到顯示效果更好的位置；只需按一下並拖動標注即可。也可透過按一下大小控柄之一來調整標注的大小。可透過按一下並拖動箭頭將座標點移到新位置；標注中的座標將變更以反映新位置。
    
    ![紅色矩形醒目提示平面圖上的座標。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage10_1.png)
13. 將這些座標新增至\[範例 - 超級市場\]Excel 檔中的 \[Coords\] 工作表，並儲存變更。
    
    ![此表顯示產品子類別及其各自的 X 和 Y 值。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage11_1.png)
14. 在 Tableau 中，選取 **\[資料\]** \>**\[範例 - 超級市場\]**\> **\[刷新\]** 。
    
    刷新的檢視將在座標位置顯示標記。
    
    如果不想繼續顯示標注，您可以在背景影像上選取這些標注並將其移除。
    
    ![平面圖上有四個標記有座標的藍點。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/BackgroundImage12_1.png)

## 其他提議

嘗試將另一個度量放在 \[大小\] 架上，並將維度或度量放在 \[標記\] 卡的 \[色彩\] 上。新增您自己的自訂形狀。透過在此檢視和您的其他分析之間建立動作來開發功能強大而獨一無二的分析。

如果要隱藏 X 和 Y 標度，請在 \[欄\] 或 \[列\] 架上以右鍵按一下各自的欄位，並清除 **\[顯示標題\]** 。

## 另請參閱

- [在您的檢視中使用背景影像](https://help.tableau.com/current/public/desktop/zh-tw/bkimages.htm)
- [Tableau 中的地圖和地理位置資料分析](https://help.tableau.com/current/public/desktop/zh-tw/maps.htm)