---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5176646676bce84744447b35144077b524fa100b3862773f7f5d22230ca2646
title: Parameters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/reference/parameters-object.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/parameters-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f75d936ba23f828d6abb9b431e03aabd409d6f2e0f9a8e6b810a4f1efc1df3f6
products:
  - Salesforce Platform
---

# Parameters

The Parameters object is a JSON-formatted object containing context information specified by the developer. The Parameters object is specified in a Visualforce page by using the `parameters` tag in the `apex:canvasApp` component, or in a Chatter canvas feed item by using the `parameters` variable when creating the feed item.

The following code snippet shows an example of the Parameters object.

```nolang
"parameters":
{
    "inventoryStatus":"Picked",
    "stockPrice":"12.99",
    "count":2, 
    "address":{"street":"1 Market", "city":"San Francisco", "state":"CA"}
}

```

**See Also**  


-   [Environment](https://developer.salesforce.com/docs/platform/canvas-framework/guide/environment-object.md)
-   [apex:canvasApp Component](https://developer.salesforce.com/docs/platform/canvas-framework/using/canvas-app-vf-component-ref.md)

