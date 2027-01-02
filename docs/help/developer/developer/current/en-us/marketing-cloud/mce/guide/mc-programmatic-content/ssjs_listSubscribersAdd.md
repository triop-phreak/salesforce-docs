---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d89c52c6f83a784b430fa547af705f97a77fefcd60347fbe2a9945e0148cf33a
title: Subscribers.Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listSubscribersAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listSubscribersAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbafe48fbbe2e08ecd3bdb972cfeaed1f901c59a472c2e7e886bebb989d6e935
products:
  - Marketing Cloud Engagement
---
# Subscribers.Add

## Overview

Allows you to add a subscriber to a list

### Syntax

Subscribers.Add(1, 2)

### Function Properties



| Ordinal | Type   |              | Description                      |
| ------- | ------ | ------------ | -------------------------------- |
| **1**   | string | **Required** | Subscriber email address         |
| **2**   | string | **Required** | Additional subscriber attributes |

## Example

This sample code adds the subscriber and that subscriber's first and last names.

```
var myList = List.Init("myList");
var status = myList.Subscribers.Add("aruiz@example.com",{FirstName:"Angel",LastName:"Ruiz"});
```
