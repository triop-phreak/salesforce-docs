---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10691b1a28a45a3fe14bcad1fb787e3122f3baffe5cf01f8c3f1b2cbf9bc7a46
title: Use SQL to Create Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_calculated_insights_sql_function_legacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_calculated_insights_sql_function_legacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da6d0bbea2815896486111ccb42929afa853876ab76459d79a350ef6f99ceb78
description: Write SQL to define calculated and streaming insights in Data 360. Each query must follow a specific structure and use supported functions, operators, and data types.
products:
  - Data 360
release: "264"
---
# Use SQL to Create Insights

Write SQL to define calculated and streaming insights in Data 360. Each query must follow a specific structure and use supported functions, operators, and data types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

A calculated insight query follows this structure:

```sql
SELECT <attributes>, <aggregation(measures)>
FROM <data_model_object>
JOIN [INNER | LEFT | RIGHT | FULL] <data_model_object> -- optional
WHERE <row_filter>                                     -- optional
GROUP BY <dimensions>
```

Measure

A quantitative value produced by an aggregation function, such as a total amount or record count. Every query must include at least one measure.

Dimension

A qualitative field used to categorize and group measures, such as a product name, date, or profile ID. Any field in the `SELECT` clause that isn't inside an aggregation function is treated as a dimension and must also appear in the `GROUP BY` clause.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note To include a calculated insight in a segment, add the segmented table as a `JOIN` and include its primary key as a dimension in your query.

For the full list of supported syntax rules, functions, and operators, see the reference topics in this section.