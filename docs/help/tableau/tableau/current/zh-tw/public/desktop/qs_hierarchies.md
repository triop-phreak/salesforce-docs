---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5c2893b99813c4a467a314301571681a71de2924ee28e1a52bc90f865b38653
title: 建立階層
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2acc1868e6b66ba813010daf47ec285d0d8e446f94b10a55005e0dfb59ed4d5e
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 建立階層

當您連線到資料來源時，Tableau 會自動將資料欄位分隔為階層，以便您能夠輕鬆地細分視覺效果。您也可以建立自己的自訂階層。例如，如果您有一組名為 \[Region\] 、 \[State\] 和 \[County\] 的欄位，則可以依據這些欄位建立一個階層，以便能夠快速在視覺效果內各層之間向向下切入取。

## 建立階層

要建立階層，請執行以下操作：

1. 在 **\[資料\]** 窗格中，直接將欄位拖放到另一個欄位的頂端。  
    
    **附註：** 當您需要依據資料夾內的欄位建立階層時，請以右鍵按一下（在 Mac 上，Control + 按一下）該欄位，然後選取 **\[建立階層\]** 。
2. 出現提示時，請為該階層輸入名稱，並按一下 \[確定\] 。
3. 依需求將其他欄位拖曳至該階層中。還可以在階層中對欄位重新排序，方法是將它們拖到新位置。
    
    ![在資料窗格中建立階層。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/hierarchies1.gif)
    
    ## 在階層中上鑽或向下切入
    
    將階層中的欄位新增至視覺效果時，可以在階層中快速上鑽或向下切入以新增或減少更多詳細資料層級。
    
    若要在 Tableau Desktop 或 Web 製作的階層中向上或向下切入：
    
    - 在視覺效果中，按一下階層欄位上的 **+** 或 **\-** 圖示。
        
        ![在欄架中建立階層。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/hierarchy1.gif)
        
        當您在 Web 上編輯或檢視視覺效果時，可以選擇按一下欄位標籤旁邊的 **+** 或 **\-** 圖示。
        
        ![在視覺效果中建立階層。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/hierarchy2.gif)
    
    ## 移除階層
    
    要移除階層，請執行以下操作：
    
    - 在 **\[資料\]** 窗格中，以右鍵按一下（在 Mac 上按住 Control 鍵按一下）階層，並選取 \[移除階層\] 。
        
        階層中的欄位將從階層中刪除，階層將從 \[資料\] 窗格中消失。