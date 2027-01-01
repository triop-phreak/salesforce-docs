---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 497b25fc76abb34c22fe1b65c9896b6fa2f5d576534de6b147e8c090b7ddfb46
title: Instantiate(objectClass, data)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bofactory_instantiate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bofactory_instantiate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b84dbe47fc8361f0e02aeefe850cb05f820f2898d7a506d26139d099b84ccbd
description: Creates an instance of the given business object.
products:
  - Consumer Goods
release: "264"
---
# Instantiate(objectClass, data)

Creates an instance of the given business object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- objectClass: Object. Business object class type.
- data: JSON

## Returns

An instance of the given object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
var liBpaUsrCallSetting #ERROR!srCallSetting",{
"pKey":PKey.next(),
"customerPKey":me.getPKey(),
"validFrom":Utils.convertFullDate2Ansi(dateToday),
"clbMetaPKey":ConsumerGoods.getApplicationContext().get('user').getClbMetaPKey(),
managementType": " ",
"initialYear":initialYear
);
```