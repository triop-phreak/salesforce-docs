---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af7f18b4f7433479f752bcafa58211d12c0b88bc1eb9daf48c8e0d39175d54b4
title: loadObjectByParamsAsync(objectClass, jsonParams)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bofactory_loadobjectsbyparamsasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bofactory_loadobjectsbyparamsasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6a719d31758fb0a3abd79c09b02a7bc17ab390b7c796503c8ebb0be06c5aa0d
description: Load a given business object by the given parameters.
products:
  - Consumer Goods
release: "264"
---
# loadObjectByParamsAsync(objectClass, jsonParams)

Load a given business object by the given parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- objectClass: String. Type of the business object to be loaded.
- jsonParams: JSON Object. JSON object containing the query parameter and values.

## Returns

An instance of the given business object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
BoFactory.loadObjectByParamsAsync(BO_WORKFLOW,me.getQueryBy("pKey", me.getWfeWorkflowPKey()))
```