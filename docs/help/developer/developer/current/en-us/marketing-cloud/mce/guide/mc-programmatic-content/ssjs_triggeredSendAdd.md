---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3edf49702710c24f6c9d8d528ad95c090f383ca6015933040127283774db854
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_triggeredSendAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_triggeredSendAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a545f308a8585c96651c1c49ef2067bec48894ae2fca43aaa4b62b40a64406eb
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a triggered send to your account and returns an initialized object if successful

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                          |
| ------- | ------ | ------------ | ------------------------------------ |
| **1**   | string | **Required** | Properties of the new triggered send |

## Example

This sample code adds a triggered send to your account:

```
var newTSD = {
   "Name" : "Test TSD",
   "CustomerKey" : "ssjs_tsd_key",
   "FromName" : "Test From Name",
   "FromAddress" : "me@example.com",
   "EmailID" : 12345,
   "SendClassificationID" : 54321
};
var tsd = TriggeredSend.Add(newTSD);
```
