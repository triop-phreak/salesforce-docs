---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98ea74bb438f5d4aee24b7fde886d73ce8f432cbfbe4fd419a92b828aa6e44ce
title: GetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesGetValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesGetValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5eece6d53e57cde87560fef14e855062ceda84f5adcffe74688fde7d87f9cecd
products:
  - Marketing Cloud Engagement
---
# GetValue

## Overview

Retrieves the value of the specified HTTP header

### Syntax

GetValue(1)

### Function Properties



| Ordinal | Type   |              | Description |
| ------- | ------ | ------------ | ----------- |
| **1**   | string | **Required** | Header name |

## Example

This sample code retrieves the From address from the HTTP header:

```
HTTPHeader.GetValue("From");
```
