---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa6f0f2d448983f88c9221d19f26a8e4b1878eaca6bda121c5b2975d7e958e8b
title: createListAsync(objectClass, jsonParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bofactory_createlistasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bofactory_createlistasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fdb80589f6dae8f9414dd0caa2728a56c0c92c154afdb1b933122c421ba0858
description: This method creates asynchronously a list of instances of the given business object by using the given parameters.
products:
  - Consumer Goods
release: "264"
---
# createListAsync(objectClass, jsonParams)

This method creates asynchronously a list of instances of the given business object by using the given parameters.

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
BoFactory.createListAsync(LO_BPAADDRESS, { 'params': [] })
```