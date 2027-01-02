---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ba5abf84a59ddc46d6debb483dac8425651b24d428c22a8d927a121599804b5
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_eventsRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_eventsRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48ebc468215b6f9ab48e7791d2a1f61b902ecfb0217212a446652c1c50d70c62
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves information about events occurring related to a message send

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                       |
| ------- | ------ | ------------ | --------------------------------- |
| **1**   | string | **Required** | Criteria used to search for event |

The information can include these events:

- Click
- ForwardedEmail
- ForwardedEmailOptIn
- HardBounce
- NotSent
- Open
- OtherBounce
- Sent
- SoftBounce
- Survey
- Unsubscribe

## Example

The sample code retrieves the bounce events for a given send based on the criteria provided:

```
var sendID = 12345;
var filter = { Property:"SendID", SimpleOperator:"equals", Value:sendID };
var bounces = BounceEvent.Retrieve(filter);
```
