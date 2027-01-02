---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49d9f6085a8236ef852e51d00b825e2fc666d4941bf75574b55a501def95d27e
title: DeliveryProfile.Add()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_deliveryProfileAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_deliveryProfileAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b13911d8ace77d7fa0a0a223cc0d32a3f2af94c7570f080c17625c2147c29d33
products:
  - Marketing Cloud Engagement
---
# DeliveryProfile.Add()

Adds a delivery profile to the account and returns the created object.

## Syntax

`Add(1)`

## Function Properties

| Ordinal | Type   | Description                                                                       |
| ------- | ------ | --------------------------------------------------------------------------------- |
| **1**   | object | Required. JSON object that represents the properties of the new delivery profile. |

## Example

This code example adds a delivery profile for promotional email sends.

```js
<script runat="server">
  Platform.Load("core", "1");

  var newProfile = DeliveryProfile.Add({
    "Name": "Spring Promotions Email Profile",
    "CustomerKey": "spring_promotions_email_profile",
    "Description": "Delivery profile for spring promotional email campaigns",
    "SourceAddressType": "DefaultPrivateIPAddress"
  });
</script>
```
