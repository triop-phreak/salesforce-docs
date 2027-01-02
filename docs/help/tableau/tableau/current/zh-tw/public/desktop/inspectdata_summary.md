---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07d0f099147b2a81552e805cc26bfdeec36fdc4a90ae931b5f6a191fbf4d9327
title: 摘要卡
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/inspectdata_summary.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_summary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d8c2cd771d4e5649431eecfd0044c1bbd44ef0b1e5ddce9473a5abfe998588a
description: Use the Summary Card to see quick statistics about a selection or data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 摘要卡

\[顯示/隱藏卡\] 工具列功能表 ![「顯示/隱藏卡」圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/worksheet_windows.png) 上的 \[摘要卡\] 提供了一種快速檢視，其中包含有關選取的某一項或整個資料來源的資訊。

在選取檢視中的資料時， \[摘要卡\] 會更新以僅顯示與選定範圍的資料有關的資訊：

![顯示散點圖及其摘要，並選取五個標記。此散點圖的第二個版本僅顯示這 5 個標記的摘要。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/viewmarks_11.png)

預設情況下， \[摘要卡\] 顯示檢視中的資料的總和、平均值、最小值、最大值和中間值。摘要卡值將更新以顯示當前所選資料點的這些值。（平均值是透過對所有相關值進行求和，然後除以值的總個數得出的。中間值是透過將值按從最低到最高的順序進行排序然後選取中間值得出的。）卡頂端的計數值指示檢視或所選內容中的標記數。

可使用 \[摘要卡\] 的下拉式功能表來顯示其他統計資料：

- **標準差**
    
    分佈在平均值周圍的資料的一種度量，使用資料本身的單位進行測量。樣本標準差是總體標準差的一個無偏估計值，略微對其進行了修正。此標準差包含修正。
- **第一四分位**
    
    一種位置度量，通常用於其他四分位點以提供可靠的分佈度量。此處的可靠是指對離群點不像對標準差那麼敏感。第一四分位是第 25 個百分位，通常是箱線圖中以下的直線。
- **第三四分位**
    
    一種位置度量，通常用於其他四分位點以提供可靠的分佈度量。此處的可靠是指對離群點不像對標準差那麼敏感。第三四分位是第 75 個百分位，通常是箱線圖中上面的直線。
- **偏態**
    
    資料的一側具有極值的趨勢的度量。正的偏態值表示極值出現在右側，而負的偏態值表示極值出現在左側。
- **超出峰態**
    
    資料比正態分佈具有更多極值或無關值的趨勢的度量。正態分佈的峰值為 3，因此該值是峰值減 3。