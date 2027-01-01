---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b5fd5fa8ce25f90115d483801a43dbcc2a0c6937274b56af279b742d0e07213
title: Actionable Segmentation Limits and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1d21757cd5f648187185653caa9f0a4f0d0ccc3a8e7ad8d5e530b8e1b2acef1
description: While creating actionable list definitions and actionable lists, keep the limits and limitations in mind.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Actionable Segmentation Limits and Considerations

While creating actionable list definitions and actionable lists, keep the limits and limitations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

## Limits

When creating actionable lists, stay within these Salesforce org limits.

- An actionable list can have up to 10 columns.
- When creating an actionable list, you can select up to 10,000 records at a time using the bulk select option in the list builder.
- If an existing actionable list already contains 2000 or more members, you can’t add more members to the list.
- By default, a Salesforce org can have up to 10,000 actionable lists. You can request a limit increase for lists created from list definitions by contacting your Salesforce account executive. However, this increase doesn't apply to lists created from Data 360 segments.
- When creating an actionable list, you can manually select up to 200 records at a time in the list builder.
- When creating filters on the List builder page, if the filter input format is multi-select picklist, these limits apply:
    - List creators can select up to five distinct values in a filter condition.
    - The multi-select picklist format can list up to 1000 distinct values. If the count of distinct values exceeds 1000, the filter input format resets to text.
    - The multi-select picklist format leverages API calls enabled by the Query for Datapipelines User permission set, which has a monthly API call limit per Salesforce org. Exercise caution when using the multi-select picklist format.

## Considerations

When creating or updating actionable lists, review these considerations.

- To create an actionable list, your product license must contain the Query for Datapipelines User permission set. This permission retrieves records from the dataset through API calls. However, the permission has a monthly limit of 2,500 API calls per Salesforce org.
- List creators must run the List Member Count API to get the latest count of list members if these members are added to the list through APEX code or Connect API.
- Every action that retrieves or refreshes data fro your CRM Analytics dataset consumes API calls. This includes opening the list builder, applying filters, an searching for records.
- If your usage requires more than 2,500 API calls per month, you can increase your limits by purchasing the Data Pipelines Add-on.
- The names of the fields you see in the actionable list definition search filters and columns are determined by the API names configured in your Data Processing Engine (DPE) writeback. To change the display name of a field, you must modify the corresponding writeback field in your DPE.

#### See Also

- [Data Processing Engine Limits](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&type=5&language=en_US)