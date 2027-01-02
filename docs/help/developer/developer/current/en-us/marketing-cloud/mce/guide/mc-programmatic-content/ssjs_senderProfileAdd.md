---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed24da23d009d5d9948321e5da17f88760afe93869fc2e1cd51926c4bcadc565
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_senderProfileAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_senderProfileAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a9c1e1b23e5805aa374ca00ce5bacd38ca804bcd7622520aa6e6ba79f1280ab
products:
  - Marketing Cloud Engagement
---
# Add

Adds a sender profile to the account and returns the created object.

## Syntax

`Add(1)`

## Function Properties

| Ordinal | Type   | Description                                                                           |
| ------- | ------ | ------------------------------------------------------------------------------------- |
| **1**   | Object | Required. A JSON object that contains the properties of the sender profile to create. |

## Example

This sample code adds a sender profile to your account.

```js
<script runat="server">
  Platform.Load("core", "1");

  var newSP = {
    "Name" : "SSJS Added Send Profile",
    "CustomerKey" : "test_send_profile",
    "Description" : "An SSJS Added Profile",
    "FromName" : "Andrea Cruz",
    "FromAddress" : "acruz@example.com"
  };

  var newSenderProfile = SenderProfile.Add(newSP);
</script>
```
