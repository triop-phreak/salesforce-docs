---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 543a8695a1419ca2b74683e77abdf4bac6c235421138f01c48e099aa41d3e73d
title: Subscribers.Unsubscribe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listSubscribersUnsubscribe.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listSubscribersUnsubscribe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3834bc443c28a8120ab167fa0a4a110dae4a7bbdfcbc8851e28f08f9e2070db5
products:
  - Marketing Cloud Engagement
---
# Subscribers.Unsubscribe

## Overview

Unsubscribes the specified subscriber from the list

### Syntax

Subscribers.Unsubscribe(1)

### Function Properties



| Ordinal | Type   |              | Description                                                                                                                               |
| ------- | ------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | **Required** | Attribute containing Email address of subscriber or a JSON object containing the EmailAddress and SubscriberKey values for the subscriber |

## Example

This sample code removes the specified subscriber from the list.

```
var myList = List.Init("myList");
var status = myList.Subscribers.Unsubscribe("aruiz@example.com");
```
