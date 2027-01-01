---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db0e65a8c8c7796cff16a025dc7f33fc74f49db28a15a376ac65d61cca9791a9
title: getItemObjects()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_modeler_listobject_getitem_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_modeler_listobject_getitem_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c5638adfded6b7ef39540bf9c723feff3739dd8332718dea0d30572005ff5a6
description: Returns an array of list items that match the currently applied filters. Call this method for UI-Binding only. Use getAllItems() if you want to get all existing items in the list.
products:
  - Consumer Goods
release: "264"
---
# getItemObjects()

Returns an array of list items that match the currently applied filters. Call this method for UI-Binding only. Use getAllItems() if you want to get all existing items in the list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Returns

Filtered items in the list.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
var orderMetas = this.getItemObjects();
var pKey = " ";
if (orderMetas.length >0) {
pKey = orderMetas[0].getPKey();
```