---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85e652b699a869f05a83dc4890ddfc1788c903234874eafc480fb7712d390e02
title: Return Headers of AppMenu Mobile Item Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-appmenu-mobile-head.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-appmenu-mobile-head.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6204f9891cf1ee66e61cfc104f9e5a980f900a2a1f455845a6bf037c1ff1cd80
products:
  - Salesforce Platform
---

# Return Headers of AppMenu Mobile Item Requests

Returns only the headers that are returned by a GET request to the Salesforce mobile app for Android and iOS and the mobile web navigation menu. Use this URI to see the header values before you retrieve the content of the resource. This resource is available in REST API version 29.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/appMenu/Salesforce1/`

**Formats:** JSON, XML

**HTTP methods:** HEAD

**Authentication:** `Authorization: Bearer token`

**Request body:** None

**Request parameters:** None required

## Example

**Example Request**

```nolang
curl -X HEAD --head https://MyDomainName.my.salesforce.com/services/data/v68.0/appMenu/Salesforce1 -H "Authorization: Bearer token"
```

