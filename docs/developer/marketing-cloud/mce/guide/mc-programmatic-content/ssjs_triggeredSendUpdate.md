---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ef33992e636e6408b6fac4d5eadf62287b1226c9fc5abc7fcb2e539ab995a2c
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_triggeredSendUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_triggeredSendUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72b26246af06ae0d929f9d27a02195c1e31d4c4320accda43ec449ff00dfdb8a
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the triggered send definition and returns a status

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                                              |
| ------- | ------ | ------------ | -------------------------------------------------------- |
| **1**   | string | **Required** | Attributes regarding triggered send definition to change |

## Example

This sample code initializes a triggered send definition and updates the name:

```
var tsd = TriggeredSend.Init("triggeredSend");
var status = tsd.Update({ "Name" : "Updated TSD Name" });
```
