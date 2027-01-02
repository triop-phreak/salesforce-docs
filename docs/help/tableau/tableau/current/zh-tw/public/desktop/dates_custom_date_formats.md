---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25d6ba42a6e79e7242294825a8cdd14d77acf5bd96c3dff720d4eead071035d0
title: 自訂日期格式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/dates_custom_date_formats.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/dates_custom_date_formats.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5f07bb3fb8189d0ad33a997fbc6ff816c819025be68b77fb0bdf4fc26f791be
description: Format date fields in a view using custom date format symbols, including Japanese era formats.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 自訂日期格式

本文論述如何使用自訂日期格式欄位來設定檢視中日期的格式。有關 Tableau 如何處理日期的概觀，請參閱[日期和時間](https://help.tableau.com/current/pro/desktop/zh-tw/dates.htm)或[變更日期層級](https://help.tableau.com/current/pro/desktop/zh-tw/dates_levels.htm)。有關為**資料來源**設定日期屬性的資訊，請參閱[資料來源的日期屬性](https://help.tableau.com/current/pro/desktop/zh-tw/date_properties.htm)。

## 如何尋找自訂日期格式欄位

### 在檢視中設定日期欄位格式 (Tableau Desktop)

若要設定 Tableau Desktop 檢視中日期欄位的格式，請以右鍵按一下（在 Mac 上，Control + 按一下）該欄位，並選取設定格式。

![檢視中的內容功能表，醒目提示格式選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/date_format_view.png)

這將開啟檢視左側的「格式」面板。選取 \[日期\] 欄位。

![標頭窗格，其中醒目提示日期格式設定下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/date_format_pane.png)

Tableau 會提供可用格式清單。若您使用的是離散日期部分，則會看到與該日期部分相關的選項（例如自動、兩位數和四位數作為 **YEAR(\[訂單日期\])** 的選項）。對於連續或精確日期離散日期，清單中的最後一項為自訂。您可以單獨使用或以組合方式使用「支援的日期格式符號」表中列出的格式符號來指定自訂日期。

### 設定檢視中日期欄位的格式（Tableau Cloud 和 Tableau Server）

若要在 Tableau Cloud 與 Tableau Server 的檢視中設定日期欄位的格式，請以右鍵按一下（在 Mac 上，Control + 按一下）該欄位，並選取「格式」date。  
  
![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/CustomDate_Cloud.png)  
  

### 在資料窗格中設定日期欄位格式（僅限 Tableau Desktop）

若要設定 \[資料\] 窗格中日期欄位的格式，請以右鍵按一下該欄位，並選取 \[預設屬性\] \> \[日期格式\] 。

![預設日期格式視窗，其中包含各種日期格式選項，並選取自訂選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/date_format_custom.png)

表中的日期格式在以下情況下受支援：工作簿連線到 Tableau 擷取或與也支援日期格式的資料來源具有即時連線。（請參閱資料來源的文件來驗證所需的日期格式是否受支援。）

Tableau 將從資料來源中檢索日期格式。Tableau Server 還可以從執行 Tableau Server 的伺服器上的執行身分使用者帳戶中檢索日期格式。

**附註：** 以下日期格式可能與用於[類型轉換](https://help.tableau.com/current/pro/desktop/zh-tw/functions_functions_typeconversion.htm)函數的日期格式不同。有關使用 DATEPARSE 函數的詳情，請參閱[將字串轉換為日期欄位](https://help.tableau.com/current/pro/desktop/zh-tw/data_dateparse.htm)。

## 支援的日期格式符號

使用以下符號來組建自訂日期格式。

<table cols="2" style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 87px;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>符號</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>描述</b></td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">(<b>:</b>)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">時間分隔符號。某些<span class="unresolvedLink">地區設定</span>中使用不同字元來表示時間分隔符號。在設定時間值的格式時，時間分隔符號用於分隔小時、分鐘和秒。格式化輸出中用作時間分隔符號的實際字元由您的系統設定確定。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">(<b>/</b>)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="unresolvedLink">日期分隔符號</span>。某些地區設定中使用不同字元來表示日期分隔符號。在設定日期值的格式時，日期分隔符號用於分隔日、月和年。格式化輸出中用作日期分隔符號的實際字元由您的系統設定確定。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">c</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">按該順序將日期顯示為 <code>ddddd</code>，並將時間顯示為<br><code>ttttt</code>。如果日期系列數位中沒有小數部分，則只顯示日期資訊；如果沒有整數部分，則只顯示時間資訊。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將天顯示為前置字元不為零的數字 (1-31)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將天顯示為前置字元為零的數字 (01-31)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將天顯示為縮寫形式 (Sun, Sat)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將天顯示為全名 (Sunday, Saturday)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ddddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將日期顯示為完整日期（包括日、月和年），格式依據系統的短日期格式設定來設定。預設短日期格式為 <code>m/d/yy</code>。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">dddddd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將日期系列數字顯示為完整日期（包括日、月和年），格式依據系統識別的長日期設定來設定。預設長日期格式為 <code>mmmm dd, yyyy</code>。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">aaaa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">與 dddd 相同，只不過它是字串的當地語系化版本。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">w</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將一週中的一天顯示為數位（1 表示星期日，直至 7 表示星期六）。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將一年中的第幾週顯示為數字 (1-54)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">M</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將月份顯示為不含前置字元為零的數字 (1 12)。如果 <code>m</code> 緊跟 <code>h</code> 或 <code>hh</code>，則會顯示分鐘而不是月份。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將月份顯示為前置字元為零的數字 (01-12)。如果 <code>m</code> 緊跟 <code>h</code> 或 <code>hh</code>，則會顯示分鐘而不是月份。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將月份顯示為縮寫形式 (Jan-Dec)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將月份顯示為完整的月份名稱 (January-December)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MMMMM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將月份顯示為單個字母縮寫 (J-D)</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">oooo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">與 mmmm 相同，但已當地語系化。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">q</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將一年中的第幾季度顯示為數字 (1- 4)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">y</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將一年中的第幾天顯示為數字 (1-366)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將年份顯示為 2 位數字 (00-99)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將年份顯示為 4 位數字 (100-9999)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">h</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將小時顯示為前置字元不為零的數字 (0-23)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hh</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將小時顯示為前置字元為零的數字 (00-23)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將分鐘顯示為不含前置字元為零的數字 (0 59)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nn</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將分鐘顯示為包含前置字元為零的數位 (00 59)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">S</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將秒顯示為不含前置字元為零的數字 (0 59)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ss</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將秒顯示為包含前置字元為零的數位 (00 59)。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">顯示毫秒。在指定毫秒之前使用句點字元作為分隔符號。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">t t t t t</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">將時間顯示為完整時間（包括小時、分鐘和秒），使用系統識別的時間格式所定義的時間分隔符號進行格式設定。如果選取了前置字元為零選項並且時間早於 10:00 A.M. 或 P.M，則顯示前置字元為零。預設時間格式為 <code>h:mm:ss</code>。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AM/PM</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">使用 12 小時制並為中午之前的任何小時顯示大寫 AM；為中午和 11:59 P.M 之間的任何小時顯示大寫 PM。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">am/pm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">使用 12 小時制並為中午之前的任何小時顯示小寫 AM；為中午和 11:59 P.M 之間的任何小時顯示小寫 PM。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A/P</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">使用 12 小時制並為中午之前的任何小時顯示大寫 A；為中午和 11:59 P.M 之間的任何小時顯示大寫 P。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a/p</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">使用 12 小時制並為中午之前的任何小時顯示小寫 A；為中午和 11:59 P.M 之間的任何小時顯示小寫 P。</td></tr><tr valign="top" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">AMPM</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">使用 12 小時制，並為中午之前的任何小時顯示您的系統定義的 AM <span class="unresolvedLink">字串文字</span>；為中午和 11:59 P.M 之間的任何小時顯示系統定義的 PM 字串文字。AMPM 可以為大寫或小寫，但顯示的字串的大小寫與系統設定定義的字串相符。預設格式為 AM/PM。</td></tr></tbody></table>

## 自訂日期格式範例

可以單獨使用或以組合方式使用上表中的任何日期格式符號。

如果指定自訂格式 yyyy-MM-dd HH:mm:ss.000，則會以 2015-05-10 11:22:16.543 格式組建日期。此類格式可能適合於科學資料。

如果指定自訂格式 DDDD DD，則會組建顯示工作日和天的日期，如下所示。

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/FormattingNumbersDates_CustomDateFinal.png)

指定自訂格式 `yy-mm-dd (dddd)` 會產生格式為 **18-01-04 (Thursday)** 的日期。

指定自訂格式 `"Q"1 YYYY` 會產生顯示 **Q1 2018** 的日期。

## 基於日本年號的日期格式的支援

Tableau 支援基於日本天皇年號的日期 (Wareki) 格式。下面介紹了如何將基於年號的日期格式應用於檢視中的欄位：

1. 將工作簿地區設定設為日文。
2. 以右鍵按一下檢視中想要為其設定日期格式的欄位。
3. 選取 \[設定格式\] 。
4. 在 \[格式\] 窗格中，從 \[日期\] 下拉清單中選取格式。

如果所需的格式未列出，您可以組建自己的日期格式。為此，請在 \[日期\] 框中選取 \[自訂格式\] ，然後鍵入使用 Tableau 日期預留位置的格式。提供了以下基於年號的年份預留位置：

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>符號</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>描述</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">g</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">短年號名稱（例如表示平成年號的 H）。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">gg</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年號名稱（例如平成）。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ggg</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">長年號名稱（在日文中，此名稱當前與常規年號名稱相同）。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">e</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">基於年號的年份，例如表示某個年號元年的 1。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ee</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">基於年號的年份，例如表示某個年號元年的 01。如果只有一位數，則會在基於年號的年份前面新增一個零。</td></tr></tbody></table>

如果工作簿地區設定不是日文，則可以建立自訂日期格式，然後在格式前面插入語言代碼 !ja\_JP!，以使看起來如下所示：

`!ja_JP! gg ee"年"mm"月"dd"日"`

該語言代碼會強制將日期作為日文日期處理。

Tableau Server 瀏覽器檢視不完全支援基於年號的日期。特別是，若發佈包含互動式篩選器的工作簿，則不會填入 e 和 g 預留位置：

![ ](/tableau/current/zh-tw/public/desktop/zh-tw/Img/japaneseEra.png)

為避免此問題，若將在瀏覽器中檢視工作簿，請不要在互動式篩選器中顯示基於年號的日期。

## 在日期格式中使用字面文字

您可能希望日期格式包括某些單詞或短語，例如 **Fiscal Quarter q of yyyy**。但是，如果您直接在 Tableau 格式框中鍵入該文字，則系統可能會像對待日期部分那樣對待這些字母：

![ ](/tableau/current/zh-tw/public/desktop/zh-tw/Img/dateFormatEscape.png)

為防止 Tableau 這樣做，請在不應被視為日期部分的字母和單字兩邊加上雙引號：`"Fiscal Quarter" q "of" yyyy`。

如果希望在已加引號的部分內部使用字面引號，請插入此程式碼：`"\""`。例如，格式 `"Fiscal "\"" Quarter"` 會被格式化為 **Fiscal " Quarter**。

## 擷取資料來源 DATEPARSE 函數的格式語法

若要在擷取中使用 DATEPARSE 函數，請使用萬國碼聯盟定義的語法。

下表列出了 DATEPARSE 函數支援的格式。

<table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">日期部分</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">符號</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">範例輸出</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">年</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026（用於基於「年中的週」的行事曆）</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">年中的季度</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>第二季</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">月</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>9 月</p><p>九月</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">年中的週</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">週中的天</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>一</p><p>週一</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">月中的天</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">年中的天 (1-365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>小時 (1-12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">小時 (0-23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>HH</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">分鐘</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">分中的秒</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">小數秒</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">天中的毫秒</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">期間（上午/下午標記）</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">時區</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>太平洋日光節約時間</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>

有關日期符號的更完整清單，請參閱國際統一碼部件頁面的上[日期和時間格式設定概觀](https://unicode-org.github.io/icu/userguide/format_parse/datetime/)。

**附註：** 並非所有資料庫和檔案類型都支援某些日期格式。

### 關於 .hyper 擷取中日期格式的說明

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;width: 80%;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">時間單位</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">說明</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-era" target="_blank">年代</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">不適用</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-year" target="_blank">年</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>在 .hyper 擷取中支援除「U」之外的所有符號。</p><p><b>附註：</b></p><ul><li><p>負值表示西元前 (BC) 年份。例如，<code>DATEPARSE('y','-10'</code>) 會傳回西元前 11 年的第一個 1 月，而 <code>DATEPARSE('y','-0')</code> 會傳回西元前 1 年的第一個 1 月。</p></li><li><p>使用日曆年「y」時，模式「yy」會請求年份的兩個低位數。對於小於 70 的數位，DATEPARSE 函數返回年份 2000+x。對於大於或等於 70 的數位，DATEPARSE 函數返回年份 1900+x。</p></li><li><p>如果使用基於 [ISO 週日期] 的日曆中的 [Y] ，年份過渡將在周邊界上進行，可能與日曆年過渡不同。[Y] 標示與 ISO 年-週日曆中的模式字元 [w] 結合使用。ISO 週日期系統實際上是 ISO 8601 日期和時間標準中規定的一種閏週日曆系統。與「y」類似，「Y」的負值表示西元前 (BC) 的年份。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-month" target="_blank">月</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>在 .hyper 擷取中支援除「I」之外的所有符號。</p><p><b>附註：</b>&nbsp;</p><ul><li><p>月標示與表示日數的「d」結合使用。</p></li><li><p>與 ICU 相反，.hyper 擷取允許值 1-12。其他值會造成錯誤。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-week" target="_blank">週</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>在 .hyper 擷取中支援除「W」之外的所有符號。</p><p><b>附註：</b></p><ul><li><p>與 ICU 相反，使用「w」時，.hyper 擷取僅允許有效的週數。一年有 52 或 53 週 (ISO 8601)。DATEPARSE 函數會驗證輸入。例如，2016 年的第 53 週會造成錯誤，原因是 2016 年不存在第 53 週。</p></li><li><p>使用「W」時，ICU 不支援此名稱，但它適用於 9 月的第 1 個週一等日期。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-day" target="_blank">天</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>附註：</b></p><ul><li><p>與 ICU 相反，使用「d」時，.hyper 擷取僅允許有效的天數。例如，2 月 31 日將發生錯誤。</p></li><li><p>與 ICU 相反，使用「D」時，.hyper 擷取僅允許有效的天數。例如，2017 年的第 336 日將發生錯誤。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-hour" target="_blank">小時</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>.Hyper 擷取中僅支援 [h] 和 [H] 符號。</p><p><b>附註：</b></p><ul><li><p>使用「h」時，.hyper 擷取不允許該欄位為負值。負值將導致錯誤。</p></li><li><p>使用「H」時，.hyper 擷取不允許該欄位為負值。負值將導致錯誤。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-minute" target="_blank">分鐘</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>附註：</b>與 ICU 相反，.hyper 擷取對於此欄位不允許負值。負值將導致錯誤。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-second" target="_blank">秒</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>附註：</b>&nbsp;</p><ul><li><p>與 ICU 相反，.hyper 擷取對於此欄位不允許負值。負值將導致錯誤。</p></li><li>使用「S」時，<code>DATEPARSE('ss.SSSS', '12.3456')</code> 會傳回 1990-01-01 00:00:12:3456 AD。</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-quarter" target="_blank">季度</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>附註：</b>與 ICU 相反，.hyper 擷取僅允許值 1-4。所有其他值會造成錯誤。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-weekday" target="_blank">平日</a></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>附註：</b>&nbsp;</p><ul><li><p>與 ICU 相反，使用「e」和「ee」時，.hyper 擷取僅允許值 1-7。所有其他值會造成錯誤。</p></li><li><p>與 ICU 相反，使用「c..cc」時，.hyper 擷取僅允許值 1-7。所有其他值會造成錯誤。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a href="http://unicode.org/reports/tr35/tr35-dates.html#dfst-period" target="_blank">期間</a></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">不適用</td></tr></tbody></table>

## 此區段的其他文章