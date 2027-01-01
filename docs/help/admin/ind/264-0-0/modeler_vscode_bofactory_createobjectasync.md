---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8424cf266be53e361fd1d0b94d4014a4e87868e0e8f39096067f4dc961bb1b56
title: createObjectAsync(objectClass, jsonParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bofactory_createobjectasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bofactory_createobjectasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6be918b6ea021faf3f274e0d562f1f6347e88fb185c37565771fb26cbae6d535
description: This method creates asynchronously an instance of the given business object using the given parameters.
products:
  - Consumer Goods
release: "264"
---
# createObjectAsync(objectClass, jsonParams)

This method creates asynchronously an instance of the given business object using the given parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- objectClass: String. Type of the business object to be loaded.
- jsonParams: JSON. JSON object containing the query parameter and values.

## Returns

An instance of the given business object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
returnBoFactory.createObjectAsync(BO_BPASALES, jQuery);
```