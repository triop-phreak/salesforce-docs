---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 685167b842b73c9c21e3535982dde81d2d9d8960c63dcadc83ec6fac28cb3449
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_senderProfileUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_senderProfileUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00513b2a793c51e503ef1032f5bb9f40dc61402ec5959694801753d844162da8
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the sender profile and returns a status

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                                   |
| ------- | ------ | ------------ | --------------------------------------------- |
| **1**   | string | **Required** | Attributes regarding sender profile to change |

## Example

This sample code updates the Name attribute of the sender profile to the specified value:

```
var myProfile = SenderProfile.Init('mySenderProfile');
var status = myProfile.Update({ "Name" : "SSJS Updated Sender Profile" });
```
