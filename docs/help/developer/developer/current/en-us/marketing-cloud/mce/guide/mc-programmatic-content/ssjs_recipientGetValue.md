---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06bd2132860366c63d904d90243bd02d5467130d78b2e0a647e52f69027d6aca
title: GetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_recipientGetValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_recipientGetValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af7494fa989cc64903d95ade5bf14b156d77dc0c476fa045669f485462518954
products:
  - Marketing Cloud Engagement
---
# GetValue

## Overview

Return the value of the specified attribute for the recipient

### Syntax

GetValue(1)

### Function Properties



| Ordinal | Type   |              | Description           |
| ------- | ------ | ------------ | --------------------- |
| **1**   | string | **Required** | Name of the attribute |

## Example

This sample code returns the phone number of a recipient.

```
Attribute.GetValue("phoneNumber");
```
