---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57d3e09282ae1b742461d64d85804c7481c75e524937076d42846f730cf5b18b
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_emailRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_emailRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee0bfdf68de94abdd2d679399288c30f673e822d8e70178222c27362ee20c001
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves an array of emails based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                       |
| ------- | ------ | ------------ | --------------------------------- |
| **1**   | string | **Required** | Criteria used to search for email |

## Example

This sample code retrieves an array of emails based on the specified criteria:

```
var results = Email.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"myEmail"});
```
