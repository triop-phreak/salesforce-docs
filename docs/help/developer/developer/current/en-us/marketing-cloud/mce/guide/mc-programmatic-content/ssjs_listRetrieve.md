---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8f8053daa794f3648f0ff21f2f9c1f5a2cf2612fd70161add32b4237a14620a
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3193f733cca266a0679bcf142a9f92cfe6c5047a72900687863d745be34a768
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves a list based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                          |
| ------- | ------ | ------------ | ------------------------------------ |
| **1**   | string | **Required** | Criteria used to search for the list |

## Example

This sample code retrieves a list based on the specified filter criteria.

```
var lists = List.Retrieve({Property:"ListName",SimpleOperator:"equals",Value:"BirthdayList"});
```
