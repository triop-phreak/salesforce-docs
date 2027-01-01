---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aad4c627bd02d3702ccfafa9417a7cde9fb3f738f2a895e942cf45f12220186
title: resetNetworkCredentialsAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_resetnetworkcredentialsasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_resetnetworkcredentialsasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c60e69f2d23c876e0a6b64aeb4e16d06ec6bbfd8b4c784c3b2dde7e12c89092
description: Facade.resetNetworkCredentialsAsync() is one of the KeyChain API methods that provides a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. resetNetworkCredentialsAsync() resets the username and password from secure storage.
products:
  - Consumer Goods
release: "264"
---
# resetNetworkCredentialsAsync()

`Facade.resetNetworkCredentialsAsync()` is one of the KeyChain API methods that provides a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication. `resetNetworkCredentialsAsync()` resets the username and password from secure storage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Return Value

A promise.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

```
Facade.resetNetworkCredentialsAsync().then(function () {
        // Reset successful
        },
        function (err) {
        // err - error object or error string
        });
```