---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdefd6b64c95614a46206c978ba11a6791b2e5525d2194b01dd2ca155ef02e6e
title: loadListAsync(objectClass, jsonParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bofactory_loadlistasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bofactory_loadlistasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1e7473c64324906fb2f5c91543807ffa9c133f96e79164d62ee70831e709dc5
description: Load a list of given business objects asynchronously by using the given parameters.
products:
  - Consumer Goods
release: "264"
---
# loadListAsync(objectClass, jsonParams)

Load a list of given business objects asynchronously by using the given parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- objectClass: String. Type of the business object to be loaded.
- jsonParams: JSON. JSON object containing the query parameter and values.

## Returns

A list of instances of the given business object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
BoFactory.loadListAsync("LoCustomerPOSForValidate",jsonQuery)
```