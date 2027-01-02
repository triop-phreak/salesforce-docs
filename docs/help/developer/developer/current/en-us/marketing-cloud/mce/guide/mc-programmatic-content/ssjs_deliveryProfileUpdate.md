---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 160a18321a72a98b5405991ab31dff5c554f61b560ca9398c7ce7375de213b2e
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_deliveryProfileUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_deliveryProfileUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 250b4c9627ee5a3fcee32969e0b3ef7071611819e4a05fd1fff63cc3a57f5612
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the delivery profile and returns a status

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                              |
| ------- | ------ | ------------ | ---------------------------------------- |
| **1**   | string | **Required** | Attributes of delivery profile to change |

## Examples

This sample code updates the Name attribute of the delivery profile to the specified value:

```
var myProfile = DeliveryProfile.Init('myDeliveryProfile');
var status = myProfile.Update({ "Name" : "SSJS Updated Delivery Profile" });
```
