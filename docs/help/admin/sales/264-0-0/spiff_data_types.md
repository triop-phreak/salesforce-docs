---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c514130f486301edad699bb8b7ba5c506fc988924bef4170fc429f5d4242edee
title: Data Types in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9b017aab6f8f999199a0abf7df2f233d50bff4f2dc0d9a860dbaa24c0a3f25a
description: Data that you import, connect, or create in Salesforce Spiff must match a supported data type.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Data Types in Salesforce Spiff

Data that you import, connect, or create in Salesforce Spiff must match a supported data type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important The data type that you select for each imported field must remain consistent when you import updated data later. Changing the data type for a field between imports can cause calculation errors. If you select an incorrect data type at first, reimport the data with the correct data type applied.

 
| Data Type | Description |
| --- | --- |
| String | Numbers, letters, and symbols. |
| Integer | A number with no decimal, such as 100. |
| Decimal | A number with allowed decimal places, such as 100.25. |
| Boolean | True or false |
| Currency | Any integer or decimal number that's a currency value, such as $17.50. |
| Date | A year, month, and day. |
| Date & Time | A date that includes a time stamp. |
| Enumeration | A list of items in a group of collection, such as values in a Salesforce picklist. |
| Normalized Percent | An integer representation of a percent value, such as 50 for 50%. |
| Percent | A decimal representation of a percent value, such as 0.5 for 50%. |
| Time | Not supported. Use Date & Time instead. |