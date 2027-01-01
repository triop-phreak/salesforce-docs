---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70472827aa69df01c8eec8e1d63bb01f09211c2e05418c6cb32e4a0359dfa45c
title: Compare Subgroups with the Global Average
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_insight_compare_value_global.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_compare_value_global.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b48784e171c273e9c2bc675668e2c881995c7457b576e679283ba0501dd2f548
description: Explore how a subgroup (category or bucket) relates to a variable’s global average. Isolating a subgroup helps you better understand how it relates to the model’s goal.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Compare Subgroups with the Global Average

Explore how a subgroup (category or bucket) relates to a variable’s global average. Isolating a subgroup helps you better understand how it relates to the model’s goal.

To compare a subgroup with the global average:

1. [Open a Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_open.htm&release=264.0.0&type=5 "Open a model to explore relationships in your data.").
2. In the Variables panel, select a variable you want to investigate.
3. In the Filter Selector, choose the value you want to compare with the global average.
    
    ![Filter selector, showing the options month-to-month, one year, and two year](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_insight_compare_value_global.png)
    
    Einstein shows a summary of the comparison between the selected value and the global average.
    
    ![Example showing that the selected two-year value does better than the global average](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_insight_compare_value_global_summary.png)
    
    The insights list shows related insights you can explore.
4. To dig deeper, click **Why does this do better?** or **Why does this do worse?** as appropriate. To learn more, see [Explore Why a Value Does Better or Worse Than Average](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_insight_why_average.htm&release=264.0.0&type=5 "Learn why a category or bucket does better or worse than the global average.").