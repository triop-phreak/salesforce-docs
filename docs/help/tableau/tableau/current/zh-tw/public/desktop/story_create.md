---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c20d127f78677c56266f8c424e1bc81e879dcdbadd3f7886da35871b6aeb470
title: 建立故事
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/story_create.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/story_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 238f4f01a21fd847f2bfcc0fab2c30428c5dced6f2d279374a628411e97d3180
description: Create a story and add story points in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 建立故事

使用故事可揭示各種事實之間的關係以及示範決策與結果的關係，從而使您的案例更具吸引力。您可以隨後將故事發佈到 Web, 或將其呈現給受眾群體。

每個故事點可基於其他檢視或儀表板，或者整個故事可基於在不同階段顯示、具有不同篩選器和註解的同一視覺效果。

## 建立故事點

1. 按一下 \[新建故事\] 索引標籤。
    
    ![新增故事圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_new_story.png)
    
    Tableau 將開啟一個新故事作為切入點：
    
    ![新增故事畫面。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_new_screen.png)
2. 在螢幕的左上角，選取故事的大小。從預定義的大小中選取一個，或以圖元為單位設定自訂大小：
    
    ![設定固定的故事大小。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_size.png)
    
    **附註：** 選取故事在檢視時的大小，而不是在製作時的大小。
3. 預設情況下，故事將從其工作表名稱中獲取其標題。若要編輯它，請以右鍵按一下工作表標籤，然後選取 \[重新命名工作表\] 。
    
    如果您正在使用 Tableau Desktop，則還可以透過按兩下標題來重新命名故事。
4. 若要開始組建您的故事，請按兩下左側的工作表將其新增到您的故事點。
    
    在 Tableau Desktop 中，您也可以將工作表拖到故事點中。
    
    ![區域時間表正在被拖曳到故事畫布上。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_first_point.png)
    
    當您將工作表新增到故事點時，該工作表仍然保持與原始工作表連線。如果您修改原來的工作表，您所做的變更將會自動反映在使用此工作表的故事點上。
    
    如果您要使用 Tableau Cloud 在 Web 上進行製作，並且為原始工作表啟用了 \[暫停自動更新\] ，則故事工作表將變為空白，直至恢復自動更新為止。
5. 按一下 \[新增標題\] 以概觀故事點。
    
    在 Tableau Desktop 中，可以將文字物件拖到故事工作表並鍵入註解，從而反白顯示 Viewer（檢視者）的關鍵收穫。
6. 若要進一步強調此故事點的主要理念，您可以變更篩選器或對檢視中的欄位進行排序。然後，透過在巡覽框上方的故事工具列上按一下 \[更新\] 來儲存所做的變更。
    
    ![更新故事圖示](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_update_or_revert.png)
7. 透過執行以下操作之一新增另一個故事點：
    - 按一下 \[空白\] ，為下一個故事點使用新工作表。
        
        ![建立新故事點的流程。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_new_blank_point.png)
    - 開始自訂故事點，然後在巡覽器框上方的工具列上按一下 **\[另存新檔\]** 。
        
        ![儲存為新增故事圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_update_saveasnew.png)
    - 按一下 \[複製\] 以使用當前故事點作為新故事點的基礎。

## 瀏覽佈局選項

可使用 \[佈局\] 索引標籤上的選項細化故事的外觀。

1. 按一下 \[佈局\] 索引標籤。
2. 選取最適合於您的故事的巡覽器樣式，並顯示或隱藏上一個和下一個箭頭。
    
    ![Tableau 故事版面配置索引標籤。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_layout_navigation.png)

## 設定故事的格式

### 調整說明文字大小（僅限 Tableau Desktop）

有時一個或多個選項中的文字太長，無法放在巡覽器的高度範圍內。在這種情況下，您可以縱向和橫向調整說明大小。

1. 在巡覽器中，選取一個說明。
2. 拖動左邊框或右邊框以橫向調整說明大小，拖動下邊框以縱向調整大小，或者選取一個角並沿對角線方向拖動以同時調整說明的橫向和縱向大小。
    
    巡覽器中的所有說明將更新為新大小。

![調整故事點說明文字的大小。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_format4.png)

在調整說明大小時，您只能選取說明的左邊框、右邊框或下邊框。

### 使儀表板適合於故事

您可以使儀表板恰好適合於故事的大小。例如，如果故事恰好為 800 x 600 圖元，則您可以縮小或擴大儀表板以適合放在該空間內。

按一下 **\[大小\]** 下拉式功能表，並選取想要使儀表板適合於放在其中的故事。

![讓儀表板適合於故事。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_format9.png)

### 設定故事的陰影、標題和文字物件的格式（僅限 Tableau Desktop）

要開啟 **\[設定故事格式\]** 窗格，請選取 \[格式\] \> \[故事\] 。

![設定故事窗格格式。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_quick5.png)

### 清除所有設定格式（僅限 Tableau Desktop）

- 若要將故事重設為其預設格式設定，請按一下 **\[設定故事格式\]** 窗格底部的 \[清除\] 按鈕。
- 若要清除單一格式設定，請在 \[**設定故事格式**\] 窗格中以右鍵按一下 (Windows) 或按住 Control 按一下 (macOS) 要撤銷的格式設定。然後選取 \[清除\] 。
    
    舉例來說，如果要清除故事標題的對齊，請在 **\[標題\]** 部分以右鍵按一下（在 Mac 上，Control + 按一下） **\[對齊\]** ，然後選取 \[清除\] 。
    
    ![清除故事的所有格式設定。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_format5.png)

## 刪除故事點

在故事點說明上方的工具列中按一下 \[X\] ：

![刪除故事點的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_delete_storypoint.png)

## 呈現您的故事

1. 在 Tableau Desktop 中，按一下工具列上的 \[簡報模式\] 按鈕 ![簡報圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/story_present_icon.png)。或者，[將故事發佈](https://help.tableau.com/current/pro/desktop/zh-tw/publish_workbooks_share.htm)到 Tableau Cloud 或 Tableau Server，並按一下瀏覽器右上角的 \[全屏\] 按鈕。
2. 若要逐步瀏覽您的故事，請按一下故事點右側的箭頭。或者，在 Tableau Desktop 中，使用鍵盤上的方向鍵。
3. 若要結束示範或全屏模式，請按 **Esc**。