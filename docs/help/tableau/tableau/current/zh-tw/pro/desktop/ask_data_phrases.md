---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c880d4ed8b888cca7e0cee80ecea1152c647c883543d40c0690e0a08cc4358a
title: 受支援的「資料問答」(Ask Data) 分析功能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/ask_data_phrases.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_phrases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99fe977a28763ec46d3cb16193ea1b33f1a92c94305df709d3e77b643fa7ca7f
description: 「資料問答」與「指標」的重要變更
products:
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 受支援的「資料問答」(Ask Data) 分析功能

**「資料問答」與「指標」的重要變更**

Tableau 「資料問答」與「指標」功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau AI 和 Tableau Pulse 如何重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-gpt)

「資料問答」(Ask Data) 支援 Tableau 的核心分析功能，包括彙總、分組、排序及數值及類別篩選。

**附註：**「資料問答」(Ask Data) 需要英文分析片語，但也能完美配合非英文資料工作。例如，如果您有雜貨店水果訂單的西班牙文資料，您可以詢問「有多少訂單中的水果是蘋果」（可以夾雜英文和西班牙文）。

### 彙總

使用「資料問答」(Ask Data) 時，範例彙總片語包括「Sum of Sales」（銷售額總和）、「Average Profit」（平均利潤）或「Count of Customers」（客戶計數）。您也可以使用這些字詞的常見同義字，例如，「mean」（平均）與平均同義，「cnt」（計數）與計數同義。

- Sum（總計）
- Average（平均值）
- Median（中值）
- Count（計數）
- Distinct count（非重複計數）
- Minimum（最小值）
- Maximum（最大值）

### 分組

分組片語包括詞語「by」（按），例如，「by Region」（按地區）和「by Sales」（按銷售額）。

此運算式等於在製作標準 Tableau 視覺效果時，將維度或未彙總的量值置於欄架或列架上。

### 排序

排序片語範例包括「sort Products in ascending order by sum of Profit」（按利潤總和以遞增順序排序產品）或「sort Customer Name in alphabetical order」（按字母順序排序客戶名稱）。您也可以使用同義字，例如「rom smallest」（從最小開始）與遞增順序同義，「from largest」（從最大開始）與遞減順序同義。

- Ascending（遞增）
- Descending（遞減）
- Alphabetical（字母順序）

### 數值篩選條件

「資料問答」(Ask Data) 讓您向下篩選至您感興趣的數字範圍，然後[視需要微調該範圍](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm#Customize_fields)。範例片語包括「sum of Sales at least $2,000」（銷售總和至少 2,000 美元）或「prices between $10 and $20」（10 至 20 美元）的價格。

- At least（至少）
- At most（最多）
- Between（之間）

### 數值限制（上界值和下界值）

您可以透過「top 10 cars sold last year」（去年銷量前 10 的車輛）或「bottom Region by average Profit」（平均利潤最低的地區）等片語快速查看欄位的上界值和下界值。

- Top（上界值）
- Bottom（下界值）

「資料問答」(Ask Data) 也支持使用者傾向於用於資料的常見字詞，例如，「low」（低）、「high」（高）、「lowest」（最低）和「highest」（最高）。對於基於貨幣的欄位，您可以使用這些字詞的同義字，例如「cheap」（便宜）與低價同義，「expensive」（昂貴）與高價同義（例如，「show me the cheapest houses in Ballard」（顯示巴拉德最便宜的房子））。

### 文字值的類別篩選條件

類別篩選條件讓您將資料範圍縮小到您感興趣的具體文字值。每個類型的篩選條件如下：

- Is（是）：State is “Ohio”（例如，是「Ohio」的州）
- Is not（不是）：State is not “Ohio”（不是「Ohio」的州）
- Starts with（開始）：State starts with “O”（以「O」開始的州）
- Ends with（結束）：State ends with “O”（以「O」結束的州）
- Contains（包含）：State contains “O”（包含「O」的州）
- Does not contain（不包含）：State does not contain “hi”（不包含「hi」的州）

### 時間篩選

「資料問答」(Ask Data) 支援用片語進行時間篩選，例如「Sales in the last 10 years」（過去 10 年的銷售額）或「Profit between 2012 and 2014」（2012 年至 2014 年之間的利潤）。您也可以使用下列片語的同義字，例如「starts in」（開始於）與「starting at」（從...開始）同義。

- In（在...後接具體日期）
- Previous（前）
- Last（過去）
- Following（後）
- Next（之後）
- Between（之間）
- Starting at（開始於）
- Ending at（結束於）

**提示：**您還可以將[一段時間內的差異](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm#Compare)與表計算進行比較。