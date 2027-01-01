---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a03c969df1f2bb2012029a2579bc283b1de0d83c398daddd003bbf3699233ec
title: resetFilter(fieldName)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_modeler_listobject_reset_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_modeler_listobject_reset_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0f78d00d118ac3570bcb9b8b094d6a207c78244b4972e643cbac1dc16657437
description: You can reset a filter applied on one property. Resets the filter on the given attribute name.
products:
  - Consumer Goods
release: "264"
---
# resetFilter(fieldName)

You can reset a filter applied on one property. Resets the filter on the given attribute name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

fieldName: String. The name of the field that is used as filter attribute.

## Returns

None

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
//Reset filters of image selector 
this.getLoItems().resetFilter("promoted");
this.getLoItems().resetFilter("newState");
this.getLoItems().resetFilter("history");
this.getLoItems().resetFilter("outOfStock");
this.getLoItems().resetFilter("quantity");
```