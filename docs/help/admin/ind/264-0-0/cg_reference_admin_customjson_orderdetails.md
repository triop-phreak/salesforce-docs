---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb7ba6808851f75431fa725531fd2e1a87d4ec7bde15d66c7a9cb96c4c3eea6a
title: Custom JSON for Order Details (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_customjson_orderdetails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_customjson_orderdetails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c8fea74855d9351c43121c6c2d2fa6225d8ecec894913a48720e0f141eae464
description: Custom JSON for Order Details controls the name and display behavior of the order fields on the Order Details page.
products:
  - Consumer Goods
release: "264"
---
# Custom JSON for Order Details (Enhanced Model)

Custom JSON for Order Details controls the name and display behavior of the order fields on the Order Details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

    
| Attribute | Data Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| fieldApiName | String | Yes |   | API name of the field. |
| fieldLabel | String |   | Field label | Custom label. |
| isEditable | Boolean |   | FALSE | Defines if the field is editable when the order is in Edit mode. |
| isRequired | Boolean |   | FALSE | Defines if the required icon is to be shown. |
| objectApiName | String | Yes |   | API name of the object. |
| orderdetails | List | Yes |   | Key attribute. |