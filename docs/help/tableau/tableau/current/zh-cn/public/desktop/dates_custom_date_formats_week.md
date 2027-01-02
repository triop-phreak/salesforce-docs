---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4744d55d4c2ef14af50b681d73d4bd5b2fcfec1adbb366378c6f1851bca364af
title: 在自定义日期格式中使用基于周的占位符
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c954343f6dce903c82fa447f749d6a8165e71b61844a9e80389075146d14668c
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 使用 ISO-8601 周和年份设置日期格式

对于许多（下列）欧洲区域设置，Tableau 允许您使用 ISO-8601 周和年份设置日期格式。

展开可查看在 Tableau 中支持 ISO-8601 的欧洲区域设置

da-DK，丹麦语（丹麦）

se-SE，萨米语，北部（瑞典）

Rm-CH，罗曼什语（瑞士）

sms-FI，萨米语，斯科特（芬兰）

is-IS，冰岛语（冰岛）

de-DE，德语（德国）

km-KH，高棉语（柬埔寨）

nl-NL，荷兰语（荷兰）

smj-SE，萨米语，律勒（瑞典）

fi-FI，芬兰语（芬兰）

nn-NO，挪威尼诺斯克语（挪威）

it-IT，意大利语（意大利）

it-CH，意大利语（瑞士）

nb-NO，挪威尼诺斯克语（挪威）

pl-PL，波兰语（波兰）

sv-SE，瑞典语（瑞典）

et-EE，爱沙尼亚语（爱沙尼亚）

lv-LV，拉脱维亚语（拉脱维亚）

hsb-DE，上索布语（德国）

kl-GL，格陵兰语（格陵兰岛）

mk-MK，马其顿语（北马其顿）

fo-FO，法罗语（法罗群岛）

se-NO，萨米语，北部（瑞典）

as-IN，阿萨姆语（印度）

Fy-NL，弗里西亚语（荷兰）

se-FI，萨米语，北部（芬兰）

ps-AF，普什图语（阿富汗）

prs-AF，达利语（阿富汗）

de-CH，德语（瑞士）

sv-FI，瑞典语（芬兰）

dsb-DE，下索布语（德国）

de-LU，德语（卢森堡）

fr-CH，法语（瑞士）

smj-NO，萨米语，律勒（瑞典）

de-LI，德语（列支敦士登）

sma-NO，萨米语，南部（瑞典）

sma-SE，萨米语，南部（瑞典）

smn-FI，萨米语，伊纳里（芬兰）

ISO-8601 日历中的周和年份编号与标准公历不同。下面是 2011 年 1 月 2 日的表示方式：

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>日历系统</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>周数</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>年数</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">标准公历</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

在设置日期格式时，请务必确保月份、周和年份数字均来自于同一日历系统。否则，日期可能没有意义。可通过两种方式来达到此目的：

- 让 Tableau 猜测您要为每个占位符使用哪个日历系统。举例来说，如果您键入 `mm yyyy`（月份后跟年份），则 Tableau 将使用标准公历。在这种情况下，使用包含月数的年份是有意义的。
- 在格式字符串中每个周 (ww) 或年份 (yyyy) 占位符的后面放置一个注释，指明它应为哪种占位符：
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>注释</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>要使用的日历</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>示例格式字符串</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[Y]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ww[Y] yyyy[Y]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[y]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">标准公历</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ww[y] yyyy[y]</td></tr></tbody></table>

  

重要信息：为了获取正确的 ISO-8601 周编号，您的计算机的位置必须设置为[上面的](#Expand)区域设置之一，并且必须将数据源周开始日期设置为星期一。（有关如何执行此操作的信息，请参见[数据源的日期属性](https://help.tableau.com/current/public/desktop/zh-cn/date_properties.htm)。

否则，Tableau 将使用您的数据源周开始日期设置来为周编号，这可能会导致创建部分位于年头和年尾的周。

**注意**：如果使用不从一月开始的会计年度，ISO 周编号将不会出现，与您选择的区域设置无关。

## 日期“2013 年 12 月 31 日”的示例格式字符串

下面是日期“2013 年 12 月 31 日”的示例格式字符串，其中 m 代表月份或月份日期占位符。时间占位符（例如小时、分钟和秒）对年份是否基于周或基于年份没有影响。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>格式字符串</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>设置化输出</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12（格式不明确）</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">yyyy mm ww yyyy</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>