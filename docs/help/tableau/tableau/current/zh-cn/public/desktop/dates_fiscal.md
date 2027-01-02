---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d1016facbbe99c3af55619e4dbc541f88a5e803d71aec826c4e01ed7a41bc92
title: 会计日期
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d41847a1b92bd84f34a4b7ef784f36c27d26ab25ac4909f95a8f45308146672
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 会计日期

有些情况下，需要根据组织的会计年度来表示日期字段。日历年从 1 月 1 日持续到 12 月 31 日，但组织的会计年度可能从不同的月份开始。例如，公司的会计年度可从 6 月 1 日持续到次年的 5 月 31 日。这种情况下，可以使用会计等效项（会计年度、会计季度和会计周数）而不是其日历等效项在视图中显示某些日期值。

若要为数据源设置会计年度开始月份，请按以下步骤进行操作：

1. 右键单击（在 Mac 上按住 Control 单击）“数据”窗格中的数据源以打开“日期属性”对话框。
2. 将“会计年度开始”字段设置为适当的月份。

对于每个日期维度，请单独设置会计年度起始月份。在“数据”窗格中，右键单击一个日期维度（在 Mac 上按住 Ctrl 单击），并选择“默认属性”\>“会计年度开始”。

使用会计日历是否会影响给定日期维度级别视具体情况而定。

<table class="table--plain"><thead><tr><th>日期级别</th><th>转换为会计等效项时</th></tr></thead><tbody><tr><td>年</td><td>反映会计年度。例如，如果<span class="uicontrol">“会计年度开始”</span>设置为 4 月，日期“2004 年 6 月 1 日”的年份将显示为 FY 2005。</td></tr><tr><td>季度</td><td><p>“季度”反映会计季度。例如，如果<span class="uicontrol">“会计年度开始”</span>设置为 4 月，日期“2004 年 6 月 1 日”的季度将为 Q1。</p></td></tr><tr><td>月</td><td>行为没有任何更改。日历月与会计月相同。</td></tr><tr><td>日</td><td>行为没有任何更改。日历日与会计日相同。</td></tr><tr><td>小时</td><td>行为没有任何更改。日历小时与会计小时相同。</td></tr><tr><td>分钟</td><td>行为没有任何更改。日历分钟与会计分钟相同。</td></tr><tr><td>秒</td><td>行为没有任何更改。日历秒与会计秒相同。</td></tr><tr><td>周数</td><td><p>“周数”反映会计周数。例如，如果<span class="uicontrol">“会计年度开始”</span>设置为 4 月，日期“2004 年 4 月 1 日”的周数将为 1。</p></td></tr><tr><td>平日</td><td>行为没有任何更改。日历平日与会计平日相同。</td></tr><tr><td>MM/YYYY</td><td>行为没有任何更改。此日期格式始终显示日历日期，即使指定了会计年度也是如此。</td></tr><tr><td>M/D/Y</td><td>此日期格式始终显示日历日期，即使指定了会计年度也是如此。</td></tr></tbody></table>

只有“年份”和“季度”日期级别会明确指示使用了会计日历。具体而言，将以 FY 为前缀来显示会计年度和季度。但会计月数或周数并不是这样，它们在显示时不带任何特殊会计标记。

为任何给定日期维度指定的会计年度将应用于 Tableau 工作簿中该字段的所有实例。会计日期只能应用于关系数据源中的维度。

会计年度格式应用于所有包括年份或年份和季度的日期格式。具体而言，如果您应用自定义日期格式，并且只使用“y”和“q”占位符，则 `FY` 将附加到每个年份中。

## 日期级别

当某个日期维度使用会计日历时，只有视图中的以下日期部分和截断会反映会计日历：

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>日期部分或截断</b></td><td><b>使用会计日历时</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>年份日期部分</td><td><span class="uicontrol">“会计年度开始”</span>设置为 4 月，日期“2004 年 6 月 1 日”的年份将显示为 FY 2005。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>季度日期部分</td><td><span class="uicontrol">“会计年度开始”</span>设置为 4 月，日期“2004 年 6 月 1 日”的季度将为 Q1。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>周数日期部分</td><td><span class="uicontrol">“会计年度开始”</span>设置为 4 月，日期“2004 年 4 月 1 日”的周数将为 1。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>年份日期截断</td><td><span class="uicontrol">“会计年度开始”</span>设置为 5 月，日期“2004 年 6 月 1 日”将变为 2004 年 5 月 1 日。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>季度日期截断</td><td><span class="uicontrol">“会计年度开始”</span>设置为 7 月，日期“2004 年 6 月 1 日”将变为 2004 年 4 月 1 日。</td></tr></tbody></table>