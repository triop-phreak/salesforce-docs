---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69a99236fbda6519cbf3fd1ec0e0bdbb06f2e50f9eff4b4edf05cc2ad7e93a1c
title: secureGetAsync(key, defaultValue)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_securegetasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_securegetasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b79aef4bef892d46183d4c8dd4a84ae0e1380f9f49317967176e161b60f66cf2
description: Get a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. secureGetAsync() gets the value of the key supplied; if no value is found, the default value is returned.
products:
  - Consumer Goods
release: "264"
---
# secureGetAsync(key, defaultValue)

Get a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. `secureGetAsync()` gets the value of the key supplied; if no value is found, the default value is returned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

key

The key for which a value has to be retrieved.

defaultValue

The value returned if no value is found.

## Return Value

A promise.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
Facade.secureGetAsync("sessionTokenForSyncWs", '').then(function (ret) {
console.log("value returned for key:-&gt;" + ret); // ret is the value retrieved
}, function (error) {
console.log("error:-&gt;" + error)
});
```