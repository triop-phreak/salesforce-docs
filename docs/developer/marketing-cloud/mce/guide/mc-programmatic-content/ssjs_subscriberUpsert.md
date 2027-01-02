---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e098be46de08a22e9a4dc64b1251d55e36597c87d6aaad233fb6d03c298c047
title: Upsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberUpsert.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a31302edade37b69bbab9c6c382ffcbe2c2cab80897341d4f2fa2a1033885104
products:
  - Marketing Cloud Engagement
---
# Upsert

## Overview

Updates a subscriber if one currently exists. If the subscriber doesn't exist, this function will add it.

### Syntax

Upsert(1)

### Function Properties



| Ordinal | Type   |              | Description |
| ------- | ------ | ------------ | ----------- |
| **1**   | string | **Required** |             |

## Example

This sample code updates the specified values for an existing subscriber or creates a new subscriber if necessary.

```
var newSubscriber = {
    "EmailAddress": "test.008@example.com",
    "SubscriberKey": "20100730001",
    "EmailTypePreference": "Text",
    "Attributes":{"First Name": "test.008", "Last Name": "test.008" },
    "Lists": {"Status": "Active", "ID": 12345, "Action": "Upsert"}
};

var subObj = Subscriber.Init("SubKey");
var status = subObj.Upsert(newSubscriber);
```
