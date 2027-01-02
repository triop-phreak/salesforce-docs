---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88fb36ef308dac210543b25495b1ab277b9562b3b8ee887c1c4d4045b1d1cf59
title: Subscribers.Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listSubscribersUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listSubscribersUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0252bd7327fd0ff97a581155416e1f88de26aa23adc6e94d9280b844267676a4
products:
  - Marketing Cloud Engagement
---
# Subscribers.Update

## Overview

Updates the status of the specified subscriber on the initialized list. Initialize the list using the list's external key value

### Syntax

Subscribers.Update(1, 2)

### Function Properties



| Ordinal | Type   |              | Description                                                                                                                               |
| ------- | ------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | **Required** | Attribute containing Email address of subscriber or a JSON object containing the EmailAddress and SubscriberKey values for the subscriber |
| **2**   | string | **Required** | New status of subscriber on initialized list                                                                                              |

## Example

This sample code sets the status of the subscriber to active.

```
var myList = List.Init("myList");
var status = myList.Subscribers.Update("aruiz@example.com","Active");
```
