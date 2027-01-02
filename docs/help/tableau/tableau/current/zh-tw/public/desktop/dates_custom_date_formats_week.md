---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 891525b8d290fcf2c179adc396705f697badbb51318b8e0e4a661288003af7b9
title: 在自訂日期格式中使用以週為基準的預留位置
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 800667f755bb47286a5da699c57bf365aa760a0ddd1873b3aeee19b9729e6002
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 使用 ISO-8601 週和年份設定日期格式

對於許多（下列）歐洲地區設定，Tableau 允許您使用 ISO-8601 週和年份設定日期格式。

展開可查看在 Tableau 中支援 ISO-8601 的歐洲地區設定

da-DK，丹麥語（丹麥）

se-SE，薩米語，北部（瑞典）

Rm-CH，羅曼什語（瑞士）

sms-FI，薩米語，斯科特（芬蘭）

is-IS，冰島語（冰島）

de-DE，德語（德國）

km-KH，高棉語（柬埔寨）

nl-NL，荷蘭語（荷蘭）

smj-SE，薩米語，律勒（瑞典）

fi-FI，芬蘭語（芬蘭）

nn-NO，挪威尼諾斯克語（挪威）

it-IT，義大利語（義大利）

it-CH，義大利語（瑞士）

nb-NO，挪威尼諾斯克語（挪威）

pl-PL，波蘭語（波蘭）

sv-SE，瑞典語（瑞典）

et-EE，愛沙尼亞語（愛沙尼亞）

lv-LV，拉脫維亞語（拉脫維亞）

hsb-DE，上索布語（德國）

kl-GL，格陵蘭語（格陵蘭島）

mk-MK，馬其頓語（北馬其頓）

fo-FO，法羅語（法羅群島）

se-NO，薩米語，北部（瑞典）

as-IN，阿薩姆語（印度）

Fy-NL，弗裡西亞語（荷蘭）

se-FI，薩米語，北部（芬蘭）

ps-AF，普什圖語（阿富汗）

prs-AF，達利語（阿富汗）

de-CH，德語（瑞士）

sv-FI，瑞典語（芬蘭）

dsb-DE，下索布語（德國）

de-LU，德語（盧森堡）

fr-CH，法語（瑞士）

smj-NO，薩米語，律勒（瑞典）

de-LI，德語（列支敦士登）

sma-NO，薩米語，南部（瑞典）

sma-SE，薩米語，南部（瑞典）

smn-FI，薩米語，伊納裡（芬蘭）

ISO-8601 日曆中的週和年份編號與標準西曆不同。以下是 2011 年 1 月 2 日的表示方式：

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>日曆系統</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>週數</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>年數</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">標準西曆</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

在設定日期格式時，請務必確保月份、週和年份數位均來自於同一日曆系統。否則，日期可能沒有意義。可透過兩種方式來達到此目的：

- 讓 Tableau 猜測您要為每個預留位置使用哪個日曆系統。舉例來說，如果您鍵入 `mm yyyy`（月份後跟年份），則 Tableau 將使用標準西曆。在這種情況下，使用包含月數的年份是有意義的。
- 在格式字串中每個週 (ww) 或年份 (yyyy) 預留位置的後面放置一個注釋，指明它應為哪種預留位置：
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>注釋</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>要使用的日曆</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>範例格式字串</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[Y]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ww[Y] yyyy[Y]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[y]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">標準西曆</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ww[y] yyyy[y]</td></tr></tbody></table>

  

重要資訊：為了獲取正確的 ISO-8601 週編號，您的電腦的位置必須設定為[上面的](#Expand)地區設定之一，並且必須將資料來源週開始日期設定為星期一。（有關如何執行此操作的資訊，請參閱[資料來源的日期屬性](https://help.tableau.com/current/public/desktop/zh-tw/date_properties.htm)。

否則，Tableau 將使用您的資料來源週開始日期設定來為週編號，這可能會導致建立部分位於年頭和年尾的週。

**附註：**如果使用不從一月開始的會計年度，ISO 週編號將不會出現，與您選取的地區設定無關。

## 日期 \[2013 年 12 月 31 日\] 的範例格式字串

以下是日期 \[2013 年 12 月 31 日\] 的範例格式字串，其中 m 代表月份或月份日期預留位置。時間預留位置（例如小時、分鐘和秒）對年份是否基於週或基於年份沒有影響。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>格式字串</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>設定化輸出</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12（格式不明確）</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">yyyy mm ww yyyy</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>