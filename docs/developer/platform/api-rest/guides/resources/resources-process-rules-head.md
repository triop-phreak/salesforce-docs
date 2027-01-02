---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0be095f1ecbcca730d74456ef70567cf6bbe93f44d365f1f89c067e6c869c8a6
title: Return HTTP Headers for Process Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-rules-head.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-head.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 483ec5529ea7b40f5c5b6093fd5ae67c1d20f2307a435c48d18dead91e25876f
products:
  - Salesforce Platform
---

# Return HTTP Headers for Process Rules

Returns only the headers that are returned by sending a GET request to the process rules resource. This gives you a chance to see returned header values of the GET request before retrieving the content. This resource is available in REST API version 30.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/process/rules/`

**Formats:** JSON, XML

**HTTP methods:** HEAD

**Authentication:** `Authorization: Bearer token`

**Request parameters:** None required

## Example

**Example Request**

```nolang
curl -X HEAD --head https://MyDomainName.my.salesforce.com/services/data/v68.0/process/rules/ -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
HTTP/1.1 200 OK 
Date: Mon, 21 Nov 2022 22:56:26 GMT 

```

