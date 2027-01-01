---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6e9d40e4646000ff1cd3ce4d6ec95e12a50d54d1a08c86efa2d36c982a9c9cc
title: Considerations for Life Sciences Deep Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_deep_linking_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_deep_linking_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0731e786b7a46834820bf9fb4627772bf4e2060291c6127c9d01eaa2e430a488
description: When you create deep links to open the Life Sciences Cloud mobile app from external and third-party apps, keep these considerations in mind.
products:
  - Life Sciences
release: "264"
---
# Considerations for Life Sciences Deep Links

When you create deep links to open the Life Sciences Cloud mobile app from external and third-party apps, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Best Practices for Deep Links

- Always pass the record type as a parameter for objects that have record types.
- Make sure that all fields that you include as parameters in a deep link are available on the object page layout.

## Limitations for Deep Links

- Deep links to create records support a single object and its related fields.
- If your Salesforce org uses [multi-object components](https://help.salesforce.com/s/articleView?id=ind.lsc_multi_object_components.htm&release=264.0.0&type=5 "The Life Sciences Cloud for Customer Engagement multi-object components consolidate fields from several related objects onto a single record page, making it easier for users to view and manage data. Showing fields from multiple objects together helps users avoid going to multiple pages and simplifies the workflows for accounts, inquiries, and visits.") to show fields from multiple objects on a single record page, deep links work only for the parent objects–account, inquiry, and visit.
- Deep links to initiate an action are available only for the account object.
- Deep links to open a window are available only for the visit object and for emails.