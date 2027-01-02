---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34386f305b2e6d13a846f0b17ec093954eddc8a92a0fc8c992205330eab813b7
title: Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/reference/attributes-object.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/attributes-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3591d850ace19ab72c1e38ce1bbe9caae8bd9b6803e001759195e897a6f334b
products:
  - Salesforce Platform
---

# Attributes

The Attributes object is a JSON-formatted object that contains information about the object on which the canvas app appears.

|Field|Description|
|-----|-----------|
|`type`|The object that the canvas app is associated with. This value could be a standard object like `Account` or a custom object like `Warehouse__c`.  If the canvas app appears in the publisher, then the type is the name of the associated object. For example, `CollaborationGroup` or `Account`. If the canvas app appears in a user feed or the feed associated with an object, then the type is `FeedItem`.|
|`url`|The URL of the associated object. The format of the URL is the same as the REST API resource for the given record.|

The following code snippet shows an example of the Attributes object.

```nolang
"record":{
    "attributes":{
        "type":"Account",
        "url":"/services/data/v68.0/sobjects/Account/001xx000003DGWiAAO"
    },
    "Id":"001xx000003DGWiAAO"
}

```

**See Also**  


-   [Record](https://developer.salesforce.com/docs/platform/canvas-framework/guide/record-object.md)

