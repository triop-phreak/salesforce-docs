---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 451dbbbb261d2aeb77a1883b2fe9962063bdb96c9546f491503e8d03190e6e09
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee1d50845c5edd55e88f62dd2062c69ba5340465cc30a569e9321f82739a06b9
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the subscriber and returns a status

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description |
| ------- | ------ | ------------ | ----------- |
| **1**   | string | **Required** |             |

## Example

This sample code updates a currently existing subscriber.

```
var subscriber = {
    "EmailTypePreference": "HTML",
    "Attributes":{"First Name": "Test", "Last Name": "User"}
};

var subObj = Subscriber.Init("SubKey");
var status = subObj.Update(subscriber);
```
