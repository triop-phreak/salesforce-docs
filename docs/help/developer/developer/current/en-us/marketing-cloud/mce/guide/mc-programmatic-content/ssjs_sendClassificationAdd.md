---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fa111297623e90d3abd7c5fc3150d1b058c8949bd537ae037e05f565a2b5e03
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendClassificationAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendClassificationAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe36ce3cc91c100663f094353ab46bbe68e48a1da04690800d9119fe90b275cf
products:
  - Marketing Cloud Engagement
---
# Add

Creates a send classification.

## Syntax

`Add(1)`

## Properties

| Ordinal | Type   | Description                                                           |
| ------- | ------ | --------------------------------------------------------------------- |
| **1**   | Object | Required. JSON object representing new send classification properties |

## Example

This code example adds a send classification to your account.

```js
<script runat="server">
  Platform.Load("core", "1");

  var newSC = {
    CustomerKey : "mySCKey",
    Name : "SSJS Test SC",
    Description : "Test SSJS description",
    SenderProfileKey : "mySPKey",
    DeliveryProfileKey : "myDPKey"
  };

  SendClassification.Add(newSC);
</script>
```
