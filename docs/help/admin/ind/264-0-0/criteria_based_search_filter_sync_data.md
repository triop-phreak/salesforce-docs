---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52740cb1735d3da2dd43ef0cf51ddb22c8466f517c20a9a3d48e8d4d24ad7b22
title: Transform and Update Searchable Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_sync_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_sync_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20e8faa0d19042cd593400f768cd35a63dcf9767395eb0deb57ddae1ed708c5a
description: Keep the data in your searchable object updated so that users always get the most relevant search records. You can use different mechanisms to populate the data in the searchable object.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Transform and Update Searchable Records

Keep the data in your searchable object updated so that users always get the most relevant search records. You can use different mechanisms to populate the data in the searchable object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

Depending on where the searchable records are stored, use one of these methods.

- If your data is stored across multiple objects in Salesforce, use a Data Processing Engine (DPE) definition to transform the data and write back the results to the searchable object. To help you get started, some products provide a predefined DPE definition. When you create a searchable object configuration, select the searchable object. Use a scheduled flow or directly run the DPE definition from the builder to regularly synchronize the data in the searchable object.
- If your searchable data is stored in an external system, use an integration technique or standard Salesforce method, such as Bulk API or Data Loader, to transfer the data at regular intervals.
- If the searchable object is a standard or custom object that doesn’t depend on other objects to get the source data, you don’t need an update mechanism. Instead, create records for the object that forms the basis for search.