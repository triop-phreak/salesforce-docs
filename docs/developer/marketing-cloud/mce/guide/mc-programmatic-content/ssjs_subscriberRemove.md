---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 033c9e06d8acb3095dd65b40626adcb2caec2cf2e578bf06602d5d1d501c842e
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7b1ae335982887f00de84a179ce505b150dae83e4dd74a8ff9a9dffa4bf610b
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Deletes an initialized subscriber

### Syntax

Remove()

## Example

This code deletes the subscriber with the external key SubKey.

```
var subObj = Subscriber.Init("SubKey");
var status = subObj.Remove();
```
