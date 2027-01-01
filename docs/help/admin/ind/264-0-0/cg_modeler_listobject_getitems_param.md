---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e09e064426bc64b51555562d02c56d91f531283389c851daa110a7d5dd2a68d6
title: getItemsByParam(JSONParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_modeler_listobject_getitems_param.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_modeler_listobject_getitems_param.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34ee84a0b5ae51bdb5317d5e5a955797ed3c0d65beb76f31bbb268b832c348dc
description: Returns an array of items that match the parameters.
products:
  - Consumer Goods
release: "264"
---
# getItemsByParam(JSONParams)

Returns an array of items that match the parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The JSONParams is a JSON structure that contains the parameters and the filter values for each parameter. For example: `SimpleProperty1: Value1, SimpleProperty2:Value2, SimpleProperty3: Value3}`

## Parameters

Parameters: JSON

## Returns

A List of items that match the specified parameters.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
Var list = SomeListObject
Var item = List.getItemsByParams({"bpaMainPKey": "a16characterpkey", "status" : "1"})
```