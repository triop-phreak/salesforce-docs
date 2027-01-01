---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2a1db0ceba249290d08a5d278172ca9718c9e2c2df2d5a8c6359e79190bc4c2
title: Change the Category of a Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_change_data_model_object_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_change_data_model_object_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3bfa75c057fbf92ad922e0634c42981879324f297ff42378eccb9f6c25020f4
description: In most cases, a data model object’s category can’t be changed after the object is created. The category can be changed only if it’s changing from Profile to Other or from Other to Profile on an object that isn’t used in segmentation or activation.
products:
  - Data 360
release: "264"
---
# Change the Category of a Data Model Object

In most cases, a data model object’s category can’t be changed after the object is created. The category can be changed only if it’s changing from Profile to Other or from Other to Profile on an object that isn’t used in segmentation or activation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with a Data Cloud license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note For Salesforce Customer Data Platform orgs, category selection affects how data lake objects (DLOs) that are mapped to data model objects (DMOs) are counted for profile billing purposes.

## Change Category from Profile to Other or from Other to Profile

1. On the Data Model tab, select an object.
2. From the Actions menu, select **Edit Category**.
3. Select the **Object Category**.

Alternatively, to change the category of a DMO, you can delete existing field mappings to the DMO. The DMO becomes inactive with the object category set to UNASSIGNED. Then remap the DMO to a DLO with a new category. The DMO inherits the category of the new DLO.

#### See Also

- [_Salesforce Help_: Category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&release=264.0.0&type=5 "When creating a data stream, select a category or type of data found in that data stream.")
- [_Salesforce Help_: Customer Data Platform Billable Usage Calculations](https://help.salesforce.com/s/articleView?id=data.c360_a_billing.htm&release=264.0.0&type=5 "Previously named Customer Data Platform orgs are billed based on contracted entitlements. Understanding which usage is included for billing helps you make data management decisions.")