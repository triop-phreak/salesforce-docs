---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c88f6863d2acbb8374beb5a57e65392a3f4dc62226df74a25f90db9ecad7f31a
title: secureSetAsync(key, value)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_securesetasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_securesetasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfcc978e6d5af0a4d371fedb2602f3e75273d06dcb77920b112296661a695d0d
description: Provides a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. secureSetAsync() saves the value of the key in iOS (KeyChain) / Android (Shared Preferences). For Android, if (version >= API Level 18), the value is encrypted; if (version < API Level 18), the value isn't encrypted.
products:
  - Consumer Goods
release: "264"
---
# secureSetAsync(key, value)

Provides a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. `secureSetAsync()` saves the value of the key in iOS (KeyChain) / Android (Shared Preferences). For Android, if (version >= API Level 18), the value is encrypted; if (version < API Level 18), the value isn't encrypted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

key

The key for which value has to be saved.

value

The value to be stored.

## Return Value

A promise.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
Facade.secureSetAsync("sessionTokenForSyncWs", 'sdf7sd65fg5h4h4343s').then(function(ret) {
      console.log("Success:" + ret); // ret will be true or false depending on save succeeded/failed},
      function(error) { // this would be invoked in case of exceptions in the native side.
      console.log("error:" + error);
});
```