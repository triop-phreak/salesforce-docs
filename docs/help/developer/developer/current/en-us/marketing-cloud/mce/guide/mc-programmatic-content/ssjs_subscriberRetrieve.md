---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05c7bf7ac41d70ce47071e2f11175a4091cfb87e64b570ad55db1cb35d7dfe21
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12e29fdca50f3d897403956951dc96afbf3ea3dafaec13867a4e89f81d5f87f9
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves an array of subscribers based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description |
| ------- | ------ | ------------ | ----------- |
| **1**   | string | **Required** |             |

## Example

This sample code retrieves an array of subscribers based on the specified criteria:

```
var results = Subscriber.Retrieve({Property:"SubscriberKey",SimpleOperator:"equals",Value:"MySubscriberKey"});
```
