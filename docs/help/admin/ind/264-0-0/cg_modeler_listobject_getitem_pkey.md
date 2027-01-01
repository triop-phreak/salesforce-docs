---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71d7d5fc3368812fb07c4f0a38b07051b8026751445126bf3ba5f940ce48c589
title: getItemByPKey(pKeyValue)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_modeler_listobject_getitem_pkey.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_modeler_listobject_getitem_pkey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d25f86fac18b2c8df66a37418feb73a1c75b7d03f0a52457fc602837714897e7
description: Searches for an item within the list for the given PKey and returns it. Returns null if no items or multiple items have been found.
products:
  - Consumer Goods
release: "264"
---
# getItemByPKey(pKeyValue)

Searches for an item within the list for the given PKey and returns it. Returns null if no items or multiple items have been found.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

pKey Value: Object

## Returns

Object: The list item corresponding to the given pkey value.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
Var list = SomeListObject
Var item = List.getItemByPKey("a16characterpkey")
```