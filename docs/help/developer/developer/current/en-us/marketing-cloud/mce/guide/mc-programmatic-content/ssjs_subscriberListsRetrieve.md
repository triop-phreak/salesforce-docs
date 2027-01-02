---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf790a2154bed57cc2bca725279cf2c292bf768a8d853b67ef4a04a1785600d0
title: Lists.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberListsRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberListsRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19e4bcff1ab21b05f981408cb88ecc7698dd2416bf8e0e97b840be19861be0e0
products:
  - Marketing Cloud Engagement
---
# Lists.Retrieve

## Overview

Returns an array of information about the lists of which the initialized subscriber is a member

### Syntax

Lists.Retrieve()

## Example

```
var subObj = Subscriber.Init("SubKey");
var listArray = subObj.Lists.Retrieve();
```
