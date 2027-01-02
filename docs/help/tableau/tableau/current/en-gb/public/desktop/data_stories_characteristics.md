---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 699585f053f800a7723231bfcb6cdd49fa5f8cfaf639b0fa37c2e0b85c111de0
title: "Configure Tableau Data Story Settings: Characteristics"
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c59e23897b939a309d198bb9dfe7bbfc5030399c0363aa7c0e22ee25a7b367d9
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Configure Tableau Data Story Settings: Characteristics

**Important changes for Tableau Data Stories**

Tableau Data Stories were retired in Tableau Desktop, Tableau Cloud and Tableau Server in January of 2025 (2025.1). With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-ai).

Within your Tableau Data Story, you can configure the characteristics settings to give context to your data, so you get more insightful stories. For example, in your story, you can specify that in the context of sales, a higher number is good. But in the context of customer complaints, a higher number is bad.

## Use dimension and measure characteristics

Your story and number formatting adjust based on what the measure is. By default, your story writers all measure values as numbers, and your story won't perform any additional calculations or apply any special rendering rules.

1. [Add a Tableau Data Story to a Dashboard](https://help.tableau.com/current/public/desktop/en-gb/data_stories_create.htm).
2. From your dashboard, click on the Settings icon in the top-left corner of your Data Story object.
3. In the Data Story dialog box, click the Characteristics tab.
4. Configure your formatting, such as number type, decimal places and negative values.
5. Click Save.

## Learn more about measure characteristics

### Formatting

If values are formatted as Percentages, then the story writes about percentage point differences, rather than percentage changes as a story would for number values. When you format a number as a Percentage in the Characteristics tab, the Data Story multiplies the value of the number by 100 to create the percentage that appears in your story.

If values are formatted as Currency, then you can specify your preferred currency. You can also specify how you want large values (numbers greater than one million) formatted, for example $1.3 million instead of $1,300,000.00.

For both Numbers and Currency, you can specify how you want large values and negative values to be written about. If you choose to have negative values written about in brackets, you might see nested brackets in your story when the negative value is written about in a parenthetical phrase.

When you choose Number formatting, you can also specify whether you want numbers less than or equal to 10 to be spelled out (rather than using a numeral) in your story.

For decimal places, Dynamic is the default option. This means that the story rounds to different decimal places depending on how large or small the number is. If the percentage value is less than 10, then the number has two decimal places. If the percentage value is greater than 10, then the number rounds to the nearest whole number. You can also specify how many decimal places you want used, which is used consistently throughout your story.

### Content

You can assign meaning to larger values. For example, larger values for sales are good, but larger values for losses are bad.

In addition, you can choose how to aggregate values by sum or average. It’s a best practice to choose the same aggregation method that you’re using in the viz. For ratio measures, choose Average and then define the ratio by selecting the component measures of that ratio measure. Measures that are components of a ratio must be summable.

![Settings menu open to Characteristics tab with aggregate set to average, ratio turned on and a ratio created for profit and sales.](/tableau/current/en-gb/public/desktop/en-gb/Img/data_stories_ratio.png)

For cumulative measures (available for continuous stories only), choose **Sum** and then specify that the measure is already cumulative. Continuous stories write about the total of the measure across the series.

### Sorting

To sort dimension values, click the arrow up/down icon to sort based on the oldest or newest time values in your dimension.

**Note:** Sorting dimension values is available only for continuous stories.