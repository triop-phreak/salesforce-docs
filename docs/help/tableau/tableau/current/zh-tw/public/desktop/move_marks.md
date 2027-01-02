---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8a0254e643f875ec069ef5e0702d444d4500a3ddf14bc2b8b1413725a182b10
title: 移動標記
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 473a276bd47f62567dd3c6d4e66b8fa320d2bd58f23e4831728476cbb9b5d648
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 移動標記

在包含許多標記的雙軸檢視中，某些標記可能會隱藏在其他標記後面，使得在檢視中檢視詳細資料變得很困難。Tableau 提供了 **\[移動標記\]** 選項，可將所選標記前移或後移，具體情況視您選取的軸而定。

若要將標記前移或後移，請以右鍵按一下其中一個軸，並選取以下選項之一：

- 將標記前移
- 將標記後移

### 範例 - 將標記前移

在此範例中，假定您有一個檢視，該檢視在雙軸上使用 \[圓\] 標記類型，並顯示每個類別的部門銷售額和利潤。

每個標記的形狀表示銷售額和利潤，則類別則編碼為色彩。右側的軸表示銷售額標記，左側的軸表示利潤標記。

由於利潤標記在前面，因此難以看到 \[Office Supplies\] （辦公耗材）類別中的銷售額標記。

若要將銷售額標記移到利潤標記的前面，請執行以下操作：

1. 以右鍵按一下銷售額軸。
2. 從上下文功能表中選取 \[將標記移至頂層\] 。
    
    ![含可將標記移至所選前面選項的軸內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/movemarks_front.png)
    
    透過將 \[Sales\] （銷售額）標記移至頂層，您現在可以看到 rubber bandsare below $100,000，而之前幾乎看不到它們。
    
    ![按產品和子產品線分類，顯示利潤和銷售數據的散點圖和氣泡圖。標註方塊提醒您注意辦公用品的具體數字。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/movemarks_front2.png)