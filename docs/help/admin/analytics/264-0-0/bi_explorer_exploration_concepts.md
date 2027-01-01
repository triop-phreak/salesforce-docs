---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1d057c4d1a7b7be3bed03a8d7244497fd58516e1a3396de179a9d61d9fdbd78
title: Data Exploration Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_exploration_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_exploration_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6576a374da4cfff67c92236df7ec890137c7ad5b2a1af45de8bed5c40ecfc0b5
description: As you learn how to explore and visualize your data, it’s helpful to review key concepts such as visualization, measure, and dimension.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Exploration Concepts

As you learn how to explore and visualize your data, it’s helpful to review key concepts such as visualization, measure, and dimension.

A _visualization_ is commonly a chart or graph, such as a bar chart, donut chart, timeline, or heat map. It can also be data in tabular form, such as a comparison table or pivot table. Every visualization has an underlying query, which is how CRM Analytics retrieves information from the source data.

A _measure_ is a quantitative value that contains numerical data like revenue and exchange rate. You can do math on measures, such as calculating the total revenue and minimum exchange rate. Measures have names (revenue) and values ($1,000,000). When you’re viewing a chart visualization in CRM Analytics, it’s important to remember:

- The chart either shows a slice of your data based on the number of or amount of something, or it shows tabular data.
- A measure is typically aggregated in some way, which means that it’s displayed with some math already applied to it. For example, when you first view a dataset, you often see a simple aggregation such as the count of the number of rows. You typically aggregate by a different method—sum, average, maximum, and so on—as you explore and change or add measures, but you always specify how you want to aggregate at the time when you select the measure.
- You can identify measures by their position (the far left items in the top left corner of a lens) and by the text that indicates the aggregation method (such as Sum of Revenue).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)

Warning If you perform a query that aggregates measures—like sum or group by—and the resulting value exceeds the maximum for a numeric field (576,460,752,303,423,488), the value overflows and CRM Analytics returns an incorrect result.

A _dimension_ is a qualitative value that usually contains categorical data, such as Product Category, Lead Status, and Case Subject. Dimensions are handy for grouping and filtering your data. Unlike measures, you can’t perform math on dimensions. Like measures, dimensions also have names (region) and values (northeast). Time is usually considered a dimension rather than a measure.