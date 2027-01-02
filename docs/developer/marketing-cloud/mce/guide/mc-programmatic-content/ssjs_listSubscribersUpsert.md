---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 374b46f803370a2896f5c2b98c269763fe44ac90a1c12710a585b2a9405e8576
title: Subscribers.Upsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listSubscribersUpsert.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listSubscribersUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff1db97bddabfb79208f99ebd41ae75e401fa06d1ec500a9687be5fefec66251
products:
  - Marketing Cloud Engagement
---
# Subscribers.Upsert

## Overview

Adds any subscriber not on the specified list and updates any specified attributes

### Syntax

Subscribers.Upsert(1, 2)

### Function Properties



| Ordinal | Type   |              | Description                                                                                                                                   |
| ------- | ------ | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | **Required** | Attribute containing Email address of subscriber or a JSON object containing the EmailAddress and SubscriberKey values for the subscriber     |
| **2**   | string | **Required** | Any additional attributes regarding the subscriber. If the Status attribute exists in the passed attributes, it updates the subscriber status |

## Example

This sample code adds the specified values to the subscriber.

```
var myList = List.Init("myList");
var status = myList.Subscribers.Upsert("aruiz@example.com",{ZipCode:"46202"});
```
