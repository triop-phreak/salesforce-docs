---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 532d4d4bb7aab702fe18817c30631731fb13ba3b256d5c65f5b226aa16b234a9
title: Custom JSON for Free Items (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_customjson_freeitems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_customjson_freeitems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acca979485684bc2e8e1529a648ac29b167af19b269fb6013166928247af7f98
description: Custom JSON for Free Items controls the name and display behavior of the product fields on the Free Items page.
products:
  - Consumer Goods
release: "264"
---
# Custom JSON for Free Items (Enhanced Model)

Custom JSON for Free Items controls the name and display behavior of the product fields on the Free Items page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

    
| Attribute | Data Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| fieldApiName | String | Yes |   | API name of the field. |
| fieldLabel | String |   | Field label | Custom field label. |
| freeItems | List | Yes |   | Key attribute. |
| objectApiName | String | Yes |   | API name of the object. |