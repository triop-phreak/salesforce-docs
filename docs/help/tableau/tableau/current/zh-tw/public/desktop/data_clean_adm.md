---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5c9c1186eafb54e88c55989b16563186df72c2ec65f69a9e1f0ae074221fbd0
title: 瞭解欄位類型偵測和命名改進之處
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/data_clean_adm.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/data_clean_adm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77e3fdf344ef13d7a65c88c85f6b68ef31aef1eb6e1478ff9a2aa35b8fc8957a
description: Understand how Tableau detects field types and improves field names automatically.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 瞭解欄位類型偵測和命名改進之處

Tableau 使用一組常用的模式來檢測和轉換資料，以便您更輕鬆地與資料交互。例如，當您使用「資料」窗格中的欄位時，Tableau 將從資料來源獲取資料，檢測其類型，並將其分為維度和度量。

> [!TIP]
> 
> **附註：** Tableau 絕不會變更基礎資料。

Tableau 還能檢測應被視為維度的欄位，並透過使欄位名稱變得更易讀對欄位名稱進行了清理。只有在來自資料來源中的列標題的欄位名稱符合下述模式或條件時，您才會看到這些改進。

## 新增至基礎資料的新欄位

如果您在基礎資料中新增欄位，然後重新整理 Tableau 中的資料來源，新增的欄位會保留其原始資料庫名稱。如果您想要 Tableau 自動重新命名這些欄位，則需要建立到該同一資料來源的新連線。

如果您更希望保留基礎資料中的欄位類型和欄位名稱，請參閱本文末尾的[撤銷 Tableau 所做的變更](#Revert)部分。

## 被視為維度的欄位

包含某些關鍵字的欄位名稱將被視為維度，即使這些欄位的值是數值。

### 關鍵字 Code、Key 和 ID

包含以下關鍵字並且符合列出的條件的欄位名稱將被視為維度而不是度量。

**條件：**

- 包含關鍵字 Code、ID 或 Key。
- 透過非字母字元將關鍵字與欄位名稱中的其他文字分隔、關鍵字全大寫或者首字母在混合了大小寫的欄位名稱中為大寫。
- 關鍵字出現在欄位名稱的開頭或末尾，並且具有前導或尾隨的非字母字元。在中文、日文和韓文中，關鍵字必須位於欄位名稱的末尾。

| 語言 | 關鍵字 |
| --- | --- |
| 英文（英國和美國） | Code、Id、Key |
| 中文（簡體） | 代码, ID, 键 |
| 中文（繁體） | 程式碼、識別碼、金鑰 |
| 荷蘭文 | Code, ID, Sleutel |
| 法文（加拿大和法國） | Code, ID, Clé |
| 德文 | Code, ID, Schlüssel |
| 義大利文 | Codice, ID, Chiave |
| 日文 | コード, ID, キー |
| 韓文 | 코드, ID, 키 |
| 葡萄牙文 | Código, ID, Chave |
| 西班牙文 | Código, ID, Clave |
| 瑞典文 | Kod, ID, NPh eyckel |
| 泰文 | รหัส, ID, คีย์ |

### 關鍵字 Number、Num 和 Nbr

以 Number、Num 或 Nbr 結束的欄位名稱被視為維度而不是度量。例如，「Record Number」被視為維度，但「Number of Records」並非如此。此外，韓文的欄位名稱不能超過四個字元。

| 語言 | 關鍵字 |
| --- | --- |
| 英文（英國和美國） | Number、Num、Nbr |
| 中文（簡體） | 数字 |
| 中文（繁體） | 數字 |
| 荷蘭文 | Nummer, nr. |
| 法文（加拿大和法國） | Nombre |
| 德文 | Nr、Nummer |
| 義大利文 | Numero、N° |
| 日文 | 数値 |
| 韓文 | 숫자 |
| 葡萄牙文 | Número |
| 西班牙文 | Número |
| 瑞典文 | Nummer |
| 泰文 | ตัวเลข |

### 與日期相關的關鍵字

包含被識別為日期部分的關鍵字的欄位名稱將被視為維度。這些欄位名稱只有包含一個與日期無關的附加詞才能符合資格。例如，「Fiscal Year」被視為維度，但「Fiscal Year Information」並非如此。此外，中文的欄位名稱不能超過四個字元，並且不能包含數位。日文和韓文的欄位名稱不能超過四個字元。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">語言</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">關鍵字</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">英文（英國和美國）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Year、Yr、Day、Day of Week、Week、Wk、Month、Quarter、Qtr、FY</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">中文（簡體）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 周中某天, 周, 月, 季度, 会计年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">中文（繁體）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年、天、週中某天、週、月、季、會計年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">荷蘭文</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jaar, Jr, Dag, Dag Van De Week, Week, Wk, Maand, Kwartaal, Q,</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">法文（加拿大和法國）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Année, Jour, Jour de la Semaine, Semaine, Mois, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">德文</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jahr, Tag, Wochentag, Woche, Monat, Quartal, GJ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">義大利文</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anno, Giorno, Giorno della Settimana, Settimana, Sett, Mese, Trimestre, Trim, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">日文</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 日, 曜日, 週, 月, 四半期, 年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">韓文</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">년, 일, 요일, 주, 월, 분기, 회계 연도</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">葡萄牙文</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ano, Dia, Dia da Semana, Semana, Mês, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">西班牙文</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Año, Día, Día de la Semana, Semana, Mes, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">瑞典文</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">År, Dag, Veckodag, Vecka, Månad, Kvartal, Räkenskapsåret</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">泰文</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ปี, วัน, วันของสัปดาห์, สัปดาห์, เดือน, ไตรมาส, FY</td></tr></tbody></table>

## 欄位名稱的清理

包含特定字元或以某種方式大寫的欄位名稱將被重新命名。包含方括弧的欄位值會自動轉換成圓括弧。

### 具有底線、空格或定位字元的欄位名稱

欄位名稱中非前導和尾隨的底線 (\_) 字元將被轉換為空格 ( ) 字元。欄位名稱中的回車符或分行符號將被移除。但是，包含前導底線的欄位名稱會保持不變。此外，欄位名稱中的前導和尾隨空格會被移除。這種類型的欄位名稱清理僅適用於英文、法文、德文、葡萄牙文和西班牙文。

> **範例 1：**欄位名稱「Country\_Name」被轉換為「Country Name」。  
> **範例 2：**欄位名稱「\_Days\_On\_Market」被轉換為「\_Days On Market」。

在一列中含有多個底線的欄位名稱會保持不變。例如，「Country\_\_Name」保留為「Country\_\_Name」。

若欄位名稱包含多個定位字元，定位字元會轉換為底線。

### 欄位名稱和大寫

使用全大寫字母以及非字母字元的欄位名稱會被轉換為全小寫字母（緊跟在非字母字元後的字元除外）。

此外，使用全小寫字母的欄位名稱會被轉換，其首字母將大寫。

這種類型的欄位名稱清理僅適用於英文、法文、德文、葡萄牙文和西班牙文。

> **範例 1：**欄位名稱「PC1」被轉換為「Pc1」。欄位名稱「COUNTRY\_NAME」被轉換為「Country Name」。但是，「Budget COGS」保留為「Budget COGS」。  
> **範例 2：**欄位名稱「FDA」無變化。但是，欄位名稱「FDA\_Sales」被轉換為「Fda Sales」。  
> **範例 3：**欄位名稱「age」被轉換為「Age」。

空格字元將新增到包含混合大小寫以及非字母字元的欄位名稱的大小寫邊界。

**範例：**欄位名稱「ThisCase」會被轉換為「This Case」。

## 長度為兩到三個字母的欄位名稱

長度為兩到三個字母且作為多詞短語一部分的欄位名稱會被轉換，轉換後該詞中的每個字母均大寫（除非長度為兩到三個字母的該詞包含母音字母，即 a、e、i、o 或 u）。

> **範例：**欄位名稱「Unit Qty」會被轉換為「Unit QTY」。但是，欄位名稱「Sales Amt」會保留為「Sales Amt」。

多個三字母的縮寫將被轉換為全大寫。三字母縮寫的範例包括以下縮寫：

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIF</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FDA</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MPI</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DMA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MSA</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DOB</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FTE</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">SKU</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EIN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">KPI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">UPC</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ESP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">URL</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">USD</td></tr></tbody></table>

以下欄位名稱將被轉換為全小寫字母，除非名稱出現在欄位名稱的開頭：

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1st</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">as</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">down</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">of</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">th（數字後面的尾碼）</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2nd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">at</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">for</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">on</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">than</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3rd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">but</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">in</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">off（關閉）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">the</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">by</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">inclu.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">或</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">to</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">an</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">de</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">into</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">over</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">vs</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">和</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">da</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">la</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">per</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">with</td></tr></tbody></table>

**附註：** 長度為一個字母的欄位名稱的大小寫將保留不變。

## 撤銷 Tableau 所做的變更

如果您更希望保留基礎資料指定的欄位類型和欄位名稱，您可以在資料來源層級手動撤銷 Tableau 所做的變更，或在應用程式層級自動撤銷。

**手動撤銷變更**

1. 開啟工作簿並轉到「資料來源」頁面。
2. 按一下要復原變更的欄位下拉箭頭，然後選取重設名稱。

**如果希望變更多個欄位**

1. 開啟工作簿並轉到「資料來源」頁面。
2. 可選擇性地按一下中繼資料網格按鈕。
3. **Ctrl 並按一下** (Windows) 或按住 **Command 並按一下** (Mac) 以選取包含要復原變更的欄位。
4. 按一下任一個選取的欄位下拉箭頭並選取**「重設名稱」**。

若要在應用程式層級自動撤銷 Tableau 所做的變更，請按照[覆蓋自動欄位重新命名](http://kb.tableau.com/articles/howto/overriding-automatic-field-renaming?lang=zh-tw)一文中的過程進行操作。此方法影響您從 Tableau Desktop 中的存取的所有資料來源。