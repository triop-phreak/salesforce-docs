---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2f50efdb3a9552fe04a5e42731cbdd9938766037679357a4e715122f238f60b
title: Context Node Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-context-node-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-node-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eba81b34cba9020f56a3014ac194e5e208a5c5da037102cfd07b0235fe89604
products:
  - Revenue Cloud
---

# Context Node Input

Input representation of the details of the context nodes for ramp segments.

## JSON Example


```nolang
  "updatedNodes": [
     {
      "contextNodePath": [
        "4f23961a5c98806f89305e064c67b397e93f1bb8a2a7a3a80db506f1d4110ee9", // ContextId
        "0Q0xx0000004CPACA2", //Quote or OrderId
        "0QLxx0000004CfIGAU" // Quote Line ID or Order Line ID to update
      ],
      "contextNode": {
          "Discount": 10,
          "Quantity": 5
      }
    }, 
    {
      "contextNodePath": [
        "4f23961a5c98806f89305e064c67b397e93f1bb8a2a7a3a80db506f1d4110ee9",
        "0Q0xx0000004CPACA2",
        "2b6401d144904e10aa"
      ],
      "contextNode": {
          "Discount": 20,
          "Quantity": 15
      }
    }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`context​Node`|Map\<String, Object>|Details of the context node to be added, updated, or deleted.|Required|62.0|
|`contextNode​Path`|String[]|Path to the context node to be added, updated, or deleted.|Required|62.0|

