---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7634597f8cf2cdfc8a769bf448dab9e8c1409a79779c332c20ad4dbf475b336b
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3be9b28dd8895f254e1a771d3fbcf2ffac4a8afb7b18e7909a86e96a178acf26
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new subscriber to your list and returns a status

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                                   |
| ------- | ------ | ------------ | ------------------------------------------------------------- |
| **1**   | object | **Required** | JSON object representing the properties of the new subscriber |

## Example

This sample code adds a subscriber to the specified list:

```
var newSubscriber = {
    "EmailAddress": "test.008@example.com",
    "SubscriberKey": "20100730001",
    "EmailTypePreference": "Text",
    "Attributes":{"First Name": "test.008", "Last Name": "test.008" },
    "Lists": {"Status": "Active", "ID": 12345, "Action": "Create"}
};

var status = Subscriber.Add(newSubscriber);
```
