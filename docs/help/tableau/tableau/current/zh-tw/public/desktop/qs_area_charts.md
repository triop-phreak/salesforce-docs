---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c49b08fa506f1efa849571a917d2fc7a9bd587bf24d3b03e743671131c92c65c
title: 快速開始：區域圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f91eb2b9b5d2cf71ff4c272c3a4e6b4f94a3697a7f36f04ef56de6952503c9a0
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 建立區域圖

區域圖是一種折線圖，其中線和軸之間的區域用色彩標記為陰影。這些圖表通常用於表示一段時間內的累計合計，是顯示堆疊線條的便攜方式。

區域圖的基本元件如下所示：

- **標記類型**：區域
- **欄架**：維度
- **列架**：度量
- **色彩**： 維度

可以建立具有離散或連續維度的區域圖。

- _連續_維度使用線性連續軸視覺化資料。這些圖表對於顯示趨勢和比例變化非常有用，尤其是在資料點間距不均勻的情況下。
- _離散_維度使用離散的分類標題視覺化資料。這些圖表有助於顯示累加式資料，例如會計期間。

若要詳細瞭解離散和連續資料類型，請參閱[維度和度量（藍色和綠色）。](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles.htm)

要建立區域圖，請按照以下步驟：

1. 連線到**範例 - 超級市場**資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 巡覽到新工作表。
3. 從**「資料」**窗格中，將「訂單日期」拖曳至「欄」資料架。
4. 在欄架上，以右鍵按一下 \[YEAR(Order Date)\] ，並選取 \[月\] 。
    
    ![選取並突出顯示「月份」選項的篩選器功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/area_charts1.2.png)
5. 從**「資料」**窗格中，將「數量」拖曳至「列」資料架。
6. 從**「資料」**窗格中，將「裝運模式」拖曳至「標記」卡上的「色彩」。
7. 在 \[標記\] 卡上，按一下 \[標記類型\] 下拉清單，並選取 \[區域\] 。
    
    ![「標記」選單中顯示的區域圖類型，並選取「區域」類型。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/area_charts2.png)

視覺效果將更新為如下：

![顯示一段時間內的訂單數量，並依運送方式進行細分的堆疊區域圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/area_charts1.png)

您可以向區域圖中新增格式設定。例如，您可以編輯色彩圖例以及開啟標記標籤和邊框。有關詳情，請參閱[在工作表層級設定格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_worksheet.htm)。

您也可以對區域圖使用反白顯示動作。例如，選取圖例中的某種色彩或開啟螢光筆時將會反白顯示整個區域，而不僅僅是線條。有關詳情，請參閱[反白顯示動作](https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight.htm)。