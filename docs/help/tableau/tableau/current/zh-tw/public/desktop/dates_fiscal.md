---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0123d29a8725754525357f5e4d7ca2069da111ca07c194ebd635f80f0ac020f9
title: 會計日期
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01de40932be5a5b79c406cbb0aa8e4a83fcd64f9721ab5ee018e69f9b6174832
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 會計日期

有些情況下，需要根據組織的會計年度來表示日期欄位。日曆年從 1 月 1 日持續到 12 月 31 日，但組織的會計年度可能從不同的月份開始。例如，公司的會計年度可從 6 月 1 日持續到次年的 5 月 31 日。這種情況下，可以使用會計等效項（會計年度、會計季度和會計週數）而不是其日曆等效項在檢視中顯示某些日期值。

若要為資料來源設定會計年度開始月份，請按以下步驟進行操作：

1. 以右鍵按一下（在 Mac 上，Control + 按一下） \[資料\] 窗格中的資料來源以開啟 \[日期屬性\] 對話方塊。
2. 將 \[會計年度開始\] 欄位設定為適當的月份。

對於每個日期維度，請單獨設定會計年度起始月份。在 \[資料\] 窗格中，以右鍵按一下一個日期維度（在 Mac 上，Ctrl + 按一下），並選取 \[預設屬性\] \> \[會計年度開始\] 。

使用會計日曆是否會影響給定日期維度層級視具體情況而定。

<table class="table--plain"><thead><tr><th>日期層級</th><th>轉換為會計等效項時</th></tr></thead><tbody><tr><td>年</td><td>反映會計年度。例如，如果<span class="uicontrol"> [會計年度開始] </span>設定為 4 月，日期 [2004 年 6 月 1 日] 的年份將顯示為 FY 2005。</td></tr><tr><td>季度</td><td><p>[季度] 反映會計季度。例如，如果<span class="uicontrol"> [會計年度開始] </span>設定為 4 月，日期 [2004 年 6 月 1 日] 的季度將為 Q1。</p></td></tr><tr><td>月</td><td>行為沒有任何變更。日曆月與會計月相同。</td></tr><tr><td>天</td><td>行為沒有任何變更。日曆日與會計日相同。</td></tr><tr><td>小時</td><td>行為沒有任何變更。日曆小時與會計小時相同。</td></tr><tr><td>分鐘</td><td>行為沒有任何變更。日曆分鐘與會計分鐘相同。</td></tr><tr><td>秒</td><td>行為沒有任何變更。日曆秒與會計秒相同。</td></tr><tr><td>週數</td><td><p>[週數] 反映會計週數。例如，如果<span class="uicontrol"> [會計年度開始] </span>設定為 4 月，日期 [2004 年 4 月 1 日] 的週數將為 1。</p></td></tr><tr><td>平日</td><td>行為沒有任何變更。日曆平日與會計平日相同。</td></tr><tr><td>MM/YYYY</td><td>行為沒有任何變更。此日期格式始終顯示日曆日期，即使指定了會計年度也是如此。</td></tr><tr><td>M/D/Y</td><td>此日期格式始終顯示日曆日期，即使指定了會計年度也是如此。</td></tr></tbody></table>

只有 \[年份\] 和 \[季度\] 日期層級會明確指示使用了會計日曆。具體而言，將以 FY 為首碼來顯示會計年度和季度。但會計月數或週數並不是這樣，它們在顯示時不帶任何特殊會計標記。

為任何給定日期維度指定的會計年度將應用於 Tableau 工作簿中該欄位的所有執行個體。會計日期只能應用於關係資料來源中的維度。

會計年度格式應用於所有包括年份或年份和季度的日期格式。特別是，若您套用自訂日期格式，並且僅使用「y」和「q」預留位置，則每個年份前面都會附加 `FY` 。

## 日期層級

當某個日期維度使用會計日歷時，只有以下日期部分和檢視朱的截斷會反映會計日曆：

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>日期部分或截斷</b></td><td><b>使用會計日歷時</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>年份日期部分</td><td><span class="uicontrol">[會計年度開始] </span>設定為 4 月，日期 [2004 年 6 月 1 日] 的年份將顯示為 FY 2005。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>季度日期部分</td><td><span class="uicontrol">[會計年度開始] </span>設定為 4 月，日期 [2004 年 6 月 1 日] 的季度將為 Q1。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>週數日期部分</td><td><span class="uicontrol">[會計年度開始] </span>設定為 4 月，日期 [2004 年 4 月 1 日] 的週數將為 1。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>年份日期截斷</td><td><span class="uicontrol">[會計年度開始] </span>設定為 5 月，日期 [2004 年 6 月 1 日] 將變為 2004 年 5 月 1 日。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>季度日期截斷</td><td><span class="uicontrol">[會計年度開始] </span>設定為 7 月，日期 [2004 年 6 月 1 日] 將變為 2004 年 4 月 1 日。</td></tr></tbody></table>