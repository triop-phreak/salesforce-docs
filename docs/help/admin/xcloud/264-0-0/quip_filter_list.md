---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6490a9498f7920bd7240c9d6dac8b66b79c5ae48c86d6519d2e5aa9fd33b357
title: Filter a List View in Quip
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_filter_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_filter_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 039e47595ec913de1e54e06a80f474800f0a7c7cb3168fe62674420aefc3ebf4
description: To see only the data that’s relevant to you, add filters to your list views in Quip.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Filter a List View in Quip

To see only the data that’s relevant to you, add filters to your list views in Quip.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

Filters added in Quip aren’t saved in Salesforce.

Supported filter types:

- Picklist values
- String values
- Numbered range values

String value filters use “includes” filter logic. Picklist value filters use “exact match” filter logic.

String values are case insensitive.

1. In a document, enter @Salesforce List, and select a Salesforce list view.
2. To filter a list view field, hover over the column name, and click **![filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/dashboard_filter_icon.png).**
    
    ![Filter icon highlighted on a list column](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_filter_list.png)
3. For a picklist field, select one or more picklist values, and click **Apply**.
    
    ![Apply a picklist value filter to the Partner Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_picklist_filter_list.png)
    
    Multi-picklist field filter values surface all results that include at least one selected filter value.
4. For a string field, like Account Name, Date, or Currency, enter one or more values, and click **Apply**.
    
    ![Apply a string value filter to the Account Name](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_string_filter_list.png)
5. For a numbered range field, like Amount, enter a minimum and maximum value, or enter a single value, and click **Apply**.
    
    ![Apply a range value filter to the Amount](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/anywhere_app/images/quip_range_filter_list.png)