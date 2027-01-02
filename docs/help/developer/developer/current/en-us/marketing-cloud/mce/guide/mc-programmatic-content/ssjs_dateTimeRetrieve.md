---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5ac23e435ed1709ba805fc45ff217b72a800bd84ca6e00c0dff408153b2ceb7
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dateTimeRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dateTimeRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2530010501098876c7671a456081e00adf643f0a53f710a80b33902c0d02c291
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves an array of time zones based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                     |
| ------- | ------ | ------------ | ------------------------------- |
| **1**   | string | **Required** | Criteria to search for the list |

## Example

This sample code retrieves an array of time zones based on the specified filter criteria. If you include no filter, the function will return an array of all time zones.

```
var timezones = DateTime.TimeZone.Retrieve({Property:"ID", SimpleOperator:"equals", Value:1});
```
