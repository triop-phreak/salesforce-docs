---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ab687e79fcd1a2ebfb8506b1bd0673d01b69ea7e19ded6ed09cf9dda96d45a5
title: Validate an Insight in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_validate_an_insight_in_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_validate_an_insight_in_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6e885a97c79edb2bb6233a1063fb02b4f16c27e132b00af072a5d9901699859
description: After creation, validate your calculated or streaming insight in Data Explorer to ensure that your data and formulas are accurate. You must validate an insight before you use it in a segment.
products:
  - Data 360
release: "264"
---
# Validate an Insight in Data 360

After creation, validate your calculated or streaming insight in Data Explorer to ensure that your data and formulas are accurate. You must validate an insight before you use it in a segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

1. In Data Cloud, go to the Data Explorer tab.
2. From the Data Space dropdown, select a data space.
3. From the Object dropdown, select **Calculated Insights**, and then select a calculated or streaming insight.
    
    ![Data Object Calculated Insight Selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_data_object_calculated_insight_selection.png)
4. Review the data and results of your selected insight.
    
    You can personalize your view by editing the columns and use filters to show only the most relevant data for your selected insight. You can sort the data in descending or ascending orders by clicking a data column.

For streaming insights, if there isn’t any new streaming data ingested, no data is displayed in any of the columns. To process a streaming insight, data must be ingested continuously during a specified time interval. You can check the status of a streaming data transform from the **Refresh History** of a data stream. For calculated insights, you must wait until your insight is processed to validate it in Data Explorer. You can check the status of a calculated insight on its record home page.

#### See Also

- [_Salesforce Help_: Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_data_explorer.htm&release=264.0.0&type=5 "With Data Explorer, you can validate data lake objects, data model objects, calculated insights, and data graphs to ensure that your data and formulas are accurate.")