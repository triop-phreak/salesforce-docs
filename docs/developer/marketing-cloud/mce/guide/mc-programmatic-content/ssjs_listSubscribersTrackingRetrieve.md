---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b180d1044ce72ddacf0281919a9ffa2d0e566e36d8b603016bd9b630604f73a9
title: Subscribers.Tracking.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listSubscribersTrackingRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listSubscribersTrackingRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80fb040813dac7ddd0baecc1a5d6487e7289bd83cc9b5a233b5a6db91864d0e4
products:
  - Marketing Cloud Engagement
---
# Subscribers.Tracking.Retrieve

## Overview

Returns an array of tracking data related to any subscribers specified by the passed filter argument

### Syntax

Subscribers.Tracking.Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                  |
| ------- | ------ | ------------ | -------------------------------------------- |
| **1**   | string | **Required** | Criteria used to search for list subscribers |

## Example

This sample code returns an array of tracking data for any subscribers specified by the passed filter argument:

```
var myList = List.Init('MyList');
var results = myList.Subscribers.Tracking.Retrieve({Property:"SubscriberKey", SimpleOperator:"equals", Value:"MyKey"});
```
