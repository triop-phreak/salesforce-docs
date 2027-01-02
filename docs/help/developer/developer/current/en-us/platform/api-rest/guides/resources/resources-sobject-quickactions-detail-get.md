---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e69956ccd4f8ee859f4f6305d3f11ae13cd69c4883af23bba4e2a195bdb6fb6
title: Get sObject Quick Action Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-quickactions-detail-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-quickactions-detail-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04eeb70c995f3e3130fb8507c88635d8aeea216f03bc079eb0991238617cc151
products:
  - Salesforce Platform
---

# Get sObject Quick Action Details

Returns a specific action’s descriptive detail. This resource is available in REST API version 28.0 and later.

When working with actions, also refer to [Quick Actions](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-quickactions.md).

## Syntax

**URI:** `/services/data/vXX.X/sobjects/sObject/quickActions/actionName/describe/`

**Formats:** JSON, XML

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters:** None required

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Account/quickActions/CreateContact/describe/ -H "Authorization: Bearer token"
```

