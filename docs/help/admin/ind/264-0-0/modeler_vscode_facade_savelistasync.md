---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6e2779a53fc84a08ef725fbcc3c604626e2deefbfbc44cdf80ad2eee8fc7842
title: saveListAsync(listObject)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_savelistasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savelistasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 178eea21d9ef7784b62e11d8946238cdcdd13e49112fb840d32b05d56b69eb0b
description: Fill the Facades SQL statement buffer with statements required to save the list items in the list. Depending on the object status, these statements are INSERT, UPDATE, or DELETE statements. Note that this method doesn't save anything directly.
products:
  - Consumer Goods
release: "264"
---
# saveListAsync(listObject)

Fill the Facades SQL statement buffer with statements required to save the list items in the list. Depending on the object status, these statements are INSERT, UPDATE, or DELETE statements. Note that this method doesn't save anything directly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

listObject

Type: List Object

The list to save.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
Facade.saveListAsync(this);
```