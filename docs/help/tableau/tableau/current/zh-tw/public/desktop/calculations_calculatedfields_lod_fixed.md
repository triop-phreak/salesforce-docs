---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f503971de0661f1600391c67f214d64d7e328e5231c8daae4cc2e5468676e37e
title: FIXED 詳細資料層級運算式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ce56bc5cab53bbeaa5143a003281918bd95cdde0f03eb0511d419baf28f678f
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳至主要內容](#main-content)

# FIXED 詳細資料層級運算式

FIXED 詳細層級運算式使用指定的維度計算值，而不引用檢視中的維度。

可以使用\[範例 - 超級市場\]資料來源重新建立以下範例。

## 範例 1

以下檢視顯示客戶第一次購買日期與任何後續購買之間的間隔：

![顯示隨時間變化的平均銷售額的折線圖，其中一個文字方塊指向折線圖中的一個不同點，上面寫著：「最早的客戶往往會進行更大的初始購買，並繼續購買更多產品。 」](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_fixed_ex1_758x524.png)

### 分步操作：

此處介紹如何使用 Tableau Desktop 附帶的\[範例 - 超級市場\]資料來源組建上面的檢視。

1. 建立兩個計算欄位：一個 FIXED 詳細資料層級運算式，以及一個日期減法運算。
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>名稱</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>公式</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">First Purchase Date（第一次購買日期）</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [Customer Name] : MIN([Order Date])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Days Since First Purchase（自第一次購買後的天數）</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('day', [Order Date])-DATETRUNC('day', [First Purchase Date])</td></tr></tbody></table>
2. 將 \[Days Since First Purchase\] （第一次購買後的天數）從 \[資料\] 窗格的 \[度量\] 區域拖到 \[維度\] 區域。
    
    由於此計算欄位包含一個減法運算，因此結果是數字，並且 Tableau 會將其指派到度量類別。但您會將其用作維度。
3. 將 \[Days Since First Purchase\] （自第一次購買後的天數）拖到 \[欄\] 。
4. 在 \[欄\] 上按一下 \[Days Since First Purchase\] （自第一次購買後的天數），並選取 \[連續\] 。
5. 將 \[銷售額\] 拖到 \[列\]。
6. 將 \[列\] 上 \[Sales\] （銷售額）的彙總從 \[SUM\] 變更為 \[AVG\] 。
7. 為 \[列\] 上的 \[Sales\] （銷售額）新增快速表計算： \[匯總\] 。
8. 將 \[First Purchase Date\] （第一次購買日期）拖到 \[色彩\] 。
9. 在 \[色彩\] 上的 \[YEAR(First Purchase Date)\] 欄位中按一下 \[+\] ，新增資料分層結構中的下一層級： \[QUARTER(First Purchase Date)\] 。
    
    ![懸停在標記卡中的一個藥劑上，顯示一個工具提示，上面寫著：「首次購買年份」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_fixed_ex1b.png)
10. Tableau 不會自動將兩個欄位放在 \[色彩\] 上，但您可以透過按一下 \[QUARTER(First Purchase Date)\] 欄位左側的圖示並選取 \[色彩\] 來實現：
    
    ![標記卡中藥丸旁的下拉式功能表會展開，顯示多個選項，可以從中選取色彩。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_fixed_ex1c.png)
11. 將 \[色彩\] 圖例拖到檢視的左側，放在 \[標記\] 卡下方。
    
    您的檢視現在應如下所示：
    
    ![顯示 2013 年至 2016 年每季累計平均銷售額的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_fixed_ex1d.png)

視覺效果在您與之交互時將組建細節。選取左側色彩圖例中單獨的季度，看看在特定的幾個季度中獲得的客戶在後幾個季度中繼續花費的情況。請注意，在早期（2013 年）獲得的客戶的花費比率呈較高趨勢，即便考慮到他們有更多時間來花費這一事實，情況也是如此 — 因此，藍線（代表 2013 年）在 x 軸上的值要高於其他線條。假如您在 y 軸上使用標準日期值，檢視將會更容易建立，但各條線將根本不會以同一座標為起點，因此將會更難比較獲取率。

您也可以將 \[YEAR(First Purchase Date)\] 或 \[QUARTER(First Purchase Date)\] 拖出 \[色彩\] ，更清晰地檢視季節或年度趨勢。

## 範例 2

以下 FIXED 詳細層級運算式計算每個區域的銷售額總和：

`{FIXED [Region] : SUM([Sales])}`

此詳細資料層級運算式（名為 \[Sales by Region\]）隨後將放在 \[文字\] 上以顯示每個區域的總銷售額：

![顯示按地區組織的美國各州銷售總額的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_fixed_states.png)

檢視詳細資料層級為 \[**Region**\] 加 \[**State**\]，但由於 FIXED 詳細資料層級運算式不考慮檢視詳細資料層級，因此計算只使用 \[**Region**\] 維度，所以每個區域中各個市/縣的值相同。請參閱[詳細資料層級運算式和彙總](https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_lod_replication.htm)瞭解有關為何出現這種情況的說明。

如果詳細資料層級運算式中使用了 INCLUDE 關鍵字（而不是 FIXED），則每個市/縣的值將不同，原因是 Tableau 將隨檢視中的任何其他維度 (\[State\]) 一起新增運算式中的維度 (\[Region\]) 來確定運算式的值。結果將為：

![按地區顯示各州人口的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_fixed_states_include.png)