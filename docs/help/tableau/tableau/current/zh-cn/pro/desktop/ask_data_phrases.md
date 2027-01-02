---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2009a8611c32310b840a82ce98b5f4703eb16fa6bb0a52a5c3106e19e45bdce
title: “数据问答”（Ask Data）功能支持的分析函数
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/ask_data_phrases.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_phrases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46fb47edd4bdbd819f341c7e434c9ec7a099847aeab56282e8bdc222a166385e
description: “数据问答”(Ask Data) 功能和指标的重要变化
products:
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# “数据问答”（Ask Data）功能支持的分析函数

**“数据问答”(Ask Data) 功能和指标的重要变化**

Tableau 的“数据问答”(Ask Data) 和指标功能在 Tableau Cloud 2024 年 2 月版和 Tableau Server 版本 2024.2 中已停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见 [Tableau AI 和 Tableau Pulse 如何重新构想数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-gpt)。

“数据问答”（Ask Data）支持 Tableau 的核心分析函数，其中包括聚合、分组、排序以及数值和分类筛选。

**注意：**“数据问答”（Ask Data）需要英语分析短语，但与非英语数据搭配使用的效果也很好。举例来说，如果您有有关一家杂货店水果订单的西班牙语数据，您提出的问题可以是“how many pedidos where fruta is manzanas”。

### 聚合

使用“数据问答”（Ask Data）时，示例聚合短语包括“Sum of Sales”（销售额总和）、“Average Profit”（平均利润）或“Count of Customers”（客户计数）。您也可以使用这些词的常见同义词，例如用“mean”表示平均值，或用“cnt”表示计数。

- Sum（总和）
- Average（平均值）
- Median（中值）
- Count（计数）
- Distinct count（非重复计数）
- Minimum（最小值）
- Maximum（最大值）

### 分组

分组短语包括单词“by”，例如“by Region”（按区域）和“by Sales”（按销售额）。

此表达式相当于在制作标准 Tableau 可视化项时将维度或未聚合度量放在“列”或“行”功能区上。

### 排序

排序短语的示例包括“sort Products in ascending order by sum of Profit”（按利润总和的升序对产品进行排序）”或“sort Customer Name in alphabetical order”（按字母顺序对客户名称进行排序）。您也可以使用同义词，比如用“from smallest”表示升序，用“from largest”表示降序。

- Ascending（升序）
- Descending（降序）
- Alphabetical（字母顺序）

### 数值筛选器

“数据问答”（Ask Data）允许您将数据筛选到您感兴趣的数值范围，然后[根据需要微调该范围](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data.htm#Customize_fields)。示例短语包括“sum of Sales at least $2,000”（至少为 2000 美元的销售额的总和）”或“prices between $10 and $20”（介于 10 美元和 20 美元之间的价格）。

- At least（至少）
- At most（至多）
- Between（介于）

### 数值限制（排名最前和排名最后值）

您可以使用像“top 10 cars sold last year”（去年销售额排名最前的 10 种汽车）或“bottom Region by average Profit”（按平均利润排名最后的区域）这样的短语快速查看某个字段排名最前和排名最后的值。

- Top（排名最前）
- Bottom（排名最后）

“数据问答”（Ask Data）还支持人们倾向于与其数据一起使用的常用词，比如“low”（低）、“high”（高）、“lowest”（最低）和“highest”（最高）。对于基于货币的字段，您可以使用这些词的同义词，比如用“cheap”（便宜）表示低，用“expensive”（昂贵）表示高（例如，“show me the cheapest houses near Ballard”（显示 Ballard 最便宜的房屋））。

### 用于文本值的分类筛选器

分类筛选器使您能将数据范围缩小到您感兴趣的特定文本值。各类筛选器的示例如下所示：

- Is（例如，State is “Ohio”（州为俄亥俄州））
- Is not（State is not “Ohio”（州不是俄亥俄州））
- Starts with（State starts with “O”（州以 O 开头））
- Ends with（State ends with “O”（州以 O 结尾））
- Contains（State contains “O”（州包含 O））
- Does not contain（State does not contain “hi”（州不包含“hi”））

### 时间筛选

“数据问答”（Ask Data）利用像“Sales in the last 10 years”（前 10 年的销售额）或“Profit between 2012 and 2014”（2012 年与 2014 年之间的利润）这样的短语来支持时间筛选。您也可以使用下面这些短语的同义词，比如使用“starts in”（开始于）替代“starting at”（开始时间）。

- In（后跟具体日期）
- Previous（前一个）
- Last（最后一个）
- Following（其后）
- Next（下一个）
- Between（介于）
- Starting at（开始时间）
- Ending at（结束时间）

**提示：**您也可以使用表计算[比较随时间发生的变化](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data.htm#Compare)。