---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b5aeaa2edfdba353e18f183d898cb1d846d35676e4fab27d44361aa20344759
title: Custom JSON for Order Page Header (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_customjson_orderpageheader.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_customjson_orderpageheader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 352ba9745611904d1ebed9b27806fd674e453a60d7cf203655642030cd255bc9
description: Custom JSON for Order Page Header controls the name and display behavior of the order fields on the order header.
products:
  - Consumer Goods
release: "264"
---
# Custom JSON for Order Page Header (Enhanced Model)

Custom JSON for Order Page Header controls the name and display behavior of the order fields on the order header.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

    
| Attribute | Data Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| fieldApiName | String | Yes |   | API name of the field. |
| fieldLabel | String |   | Field label | Custom label. |
| isCurrency | Boolean |   | FALSE | Defines if the field value is to be shown in bold. |
| objectApiName | String | Yes |   | API name of the object. |
| orderpageheader | List | Yes |   | Key attribute. |