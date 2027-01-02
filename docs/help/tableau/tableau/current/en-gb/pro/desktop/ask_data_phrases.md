---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12dbc683fc5be6f9cf0e58a88dc235938752ece4ae0822fbfae0f3c406f9de05
title: Supported Analytical Functions for Ask Data
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/ask_data_phrases.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/ask_data_phrases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe5729485fba4e98614f8cf48db59fa98dc12b48314a4c396eb3814ccfce77b3
description: Important changes for Ask Data and Metrics
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Supported Analytical Functions for Ask Data

**Important changes for Ask Data and Metrics**

Tableau's Ask Data and Metrics features were retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau AI and Tableau Pulse are reimagining the data experience.](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-gpt)

Ask Data supports the core analytical functions of Tableau, including aggregations, grouping, sorting, and numeric and categorical filtering.

**Note:** Ask Data requires English analytical phrases but works great with non-English data. For example, you could ask “how many pedidos where fruta is manzanas” if you have Spanish data about orders of fruit for a grocery.

### Aggregations

When using Ask Data, example aggregation phrases include “Sum of Sales”, “Average Profit” or “Count of Customers”. You can also use common synonyms for these terms, such as “mean” for average or “cnt” for count.

- Sum
- Average
- Median
- Count
- Distinct count
- Minimum
- Maximum

### Grouping

Grouping phrases include the word “by”, with examples like “by Region” and “by Sales”.

This expression is equivalent to placing a dimension or unaggregated measure on the Columns or Rows shelf while authoring a standard Tableau viz.

### Sorting

Examples of sorting phrases include “sort Products in ascending order by sum of Profit” or “sort Customer Name in alphabetical order”. You can also use synonyms like “from smallest” for ascending order and “from largest” for descending.

- Ascending
- Descending
- Alphabetical

### Numerical filters

Ask Data lets you filter data down to the numerical range you're interested in and then [fine-tune that range as needed](https://help.tableau.com/current/pro/desktop/en-gb/ask_data.htm#Customize_fields). Example phrasing includes “sum of Sales at least $2,000” or “prices between $10 and $20”.

- At least
- At most
- Between

### Numerical limits (top and bottom values)

You can quickly see the top and bottom values of a field with phrases like “top 10 cars sold last year” or “bottom Region by average Profit”.

- Top
- Bottom

Ask Data also supports common terms that people tend to use with their data, like “low”, “high”, “lowest” and “highest”. With currency-based fields, you can use synonyms for these terms, like “cheap” for low and “expensive” for high (for example, “show me the cheapest houses in Ballard”).

### Categorical filters for text values

Categorical filters let you narrow data down to the specific text values you're interested in. Examples for each type of filter appear below:

- Is (for example, State is “Ohio”)
- Is not (State is not “Ohio”)
- Starts with (State starts with “O”)
- Ends with (State ends with “O”)
- Contains (State contains “O”)
- Does not contain (State does not contain “hi”)

### Time filtering

Ask Data supports time filtering with phrases like “Sales in the last 10 years” or “Profit between 2012 and 2014”. You can also use synonyms of phrases below, like “starts in” instead of “starting at”.

- In (followed by specific date)
- Previous
- Last
- Following
- Next
- Between
- Starting at
- Ending at

**Tip:** You can also [compare differences over time](https://help.tableau.com/current/pro/desktop/en-gb/ask_data.htm#Compare) with table calculations.