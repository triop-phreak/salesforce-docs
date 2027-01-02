---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7cc1b9ea4425df6bb598fe1c46739be487d734e327bba0973a41401b955acf4c
title: 變更日期層級
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fc1d2511fd8422233e3f7fe30c1254ade3307e6f4f433352c6261a7179af04c
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 變更日期層級

若要變更欄位的日期層級，請將欄位拖曳到 \[列\] 或 \[欄\]（或其他架），按一下其內容功能表，然後選取層級。

每個層級都有預覽，可以顯示設定的效果。

![選取資料層級。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/date_level_selection.gif)

**深入了解**：有關日期的相關概念，請前往 Tableau Visionary Josh Milligan 的 [VizPainter](https://vizpainter.com/) 部落格，參閱 [Dates in Tableau make me want to tear my hair out!（Tableau 中的日期真令人抓狂！）](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/)。如需日期部分和日期值如何運作的深入示範，請參閱免費的影片簡報 [Greatest of All Time Analytics: Conquering Date Calculations（史上最佳的分析：征服日期計算）](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations)（58 分鐘）。

在 Tableau Desktop 中，只支援 Windows 中的多維資料集（多維）資料來源。對於多維資料集（多維）日期，上下文功能表中可用的層級由在日期階層中定義的層級確定。

## 日期層級設定

日期層級設定是按照日期部分和日期值的區段加以組織的。

日期部分為您提供彙總到日期特定部分層級的資料。例如，任意一年的五月或任意一個月的第八天。

![突出顯示以下日期選項：年、季、月、日等的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/date_level_date_part.png)

_日期部分_

日期值可提供實際日期，並截斷至特定層級，如 2015年 5 月或 2015 年 5 月 8 日。

![突出顯示以下日期值：年、季、月、週數、日等的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/date_level_date_value.png)

日期值（亦稱為截斷的日期或「日期截斷」）

若要取得最精細的詳細資料層級（也稱為列層級或記錄層級資料），您可以選取 \[精確日期\]。

![突出顯示確切的日期選項的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/date_level_exact.png)

精確日期

在選取特定層級後，Tableau 會針對該日期欄位執行計算。假設資料來源中的某一列的日期輸入為「01/23/16」。年度為 2016，季度為 1（因為 1 月在第 1 季度中），週數為 4（因為 1 月 23 日在第 4 週中）。

日期層級的計算方式取決於為資料來源設定的「日期屬性」。有關詳情，請參閱[資料來源的日期屬性](https://help.tableau.com/current/public/desktop/zh-tw/date_properties.htm)。

**附註：**並非所有日期層級都始終相關。例如，若日期格式不包含小時、分鐘或秒等時間資訊，則這些選項不會向檢視新增任何資料。

## 在相同的視覺效果中使用多個日期層級

您可以在不同的詳細資料層級上同時使用日期。為此，請按一下檢視中日期欄位上的 ![加號。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/symbol_plusminus.png) 控制項。這稱為下鑽到日期。例如，若下鑽到離散日期 \[YEAR(訂單日期)\]，Tableau 會在初始日期的右側新增第二個欄位 \[QUARTER(訂單日期)\]。您可以繼續下鑽，直至達到該日期欄位的最精細粒度為止。

也可以將日期欄位多次拖動到 \[列\] 或 \[欄\] 架中，以進行巢狀處理，並在各個不同的詳細資料層級下鑽到這些日期欄位中。

例如，此檢視從年度層級下鑽，以便也顯示季度層級。

![顯示 2012 年至 2015 年各季度利潤及銷售額的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dates_3.png)

透過移除其中一個日期欄位，然後從剩餘日期欄位的內容功能表中選取 \[月份\] ，可以查看所有年份每個月的情況。

![按月顯示利潤和銷售額的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dates_4.png)

若要顯示更精細的粒度，請從欄位上下文功能表的下方連續部分中選取 \[月份\] 。

![含按月、季度、年等篩選資料選項的欄位內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dates_4point5.png)

然後 Tableau 會按逐月粒度層級顯示可用年份範圍內的日期。

![顯示利潤和銷售趨勢的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dates_5.png)