---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a822a67035fe1f89606282765c71a11342445da5915643e6292635a1d7a67365
title: 快速開始：組合圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db07e9657bf393433a39d47a7e0a3f62a0255986e0c0782bdbe423bc78af8882
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建組合圖

組合圖是在同一視覺效果中使用多個標記類型的檢視。例如，您可以將利潤總和顯示為條形，穿過條形的線條顯示銷售額總和。您也可以使用組合圖在同一檢視中顯示多個詳細資料層級。例如，您可能有一個折線圖，其中的各個折線顯示每個客戶細分一段時間內的平均銷售額，則您可以有另一條折線，顯示所有客戶細分組合平均值。

若要建立組合圖，請執行以下步驟：

1. 連線到範例 - 超級市場資料來源（如有需要，可從 Tableau Public 範例資料頁面下載）。
2. 巡覽到新工作表。
3. 從**「資料」**窗格中，將「訂單日期」拖曳至「欄」資料架。
4. 在欄架上，以右鍵按一下 \[YEAR(Order Date)\] ，並選取 \[月\] 。
    
    ![選取並突出顯示「月份」選項的篩選器功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/area_charts1.2.png)
5. 從**「資料」**窗格中，將「銷售額」拖曳至「列」資料架。
6. 從**「資料」**窗格中，將「利潤」拖曳至「列」資料架，然後放在「SUM(Sales)」右側。
7. 在 \[列\] 架上，以右鍵按一下 \[SUM(Profit)\] ，並選取 \[雙軸\] 。
    
    ![展開內容功能表並選取雙軸選項的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combo_chart3.png)
    
    檢視會隨之更新。度量名稱將新增到 \[標記\] 卡上的 \[色彩\] 以區分各條線。
    
    ![按月顯示利潤和銷售額的折線圖視覺效果，其中利潤顯示為藍色，銷售額顯示為橙色。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combo_chart2.png)
    
    **附註：**某些標記可以隱藏在其他標記後面。要將標記前移或後移，請以右鍵按一下視覺效果中的一個軸，並選取將標記後移或將標記前移。
8. 在 \[SUM(Profit) 標記\] 卡上，按一下 \[標記類型\] 下拉清單，並選取 \[條\] 。
    
    ![選取利潤總和標記，並展開選取橫條圖選項的下拉式功能表的標記卡。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combo_chart4.png)
9. 在視覺效果中，以右鍵按一下 \[Profit\] （利潤）軸，並選取 \[同步軸\] 。
    
    ![展開內容功能表並選取同步軸選項的橫條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combo_chart5.png)
    
    檢視更新為如下所示：
    
    ![按月顯示利潤和銷售額的視覺效果，利潤以藍色橫條顯示，銷售額以橘色線顯示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combo_chart6.png)