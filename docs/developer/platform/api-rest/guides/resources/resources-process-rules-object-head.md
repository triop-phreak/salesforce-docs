---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7bb00edd840f0027f4d539e6420d1536f6c731a21c4f48736b34fcaa44d561c
title: Return HTTP Headers for Process Rules of an sObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-rules-object-head.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-object-head.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c257a8d46142d082f80abbd8565a3781fbc472db30248027f68c54dd467c79d9
products:
  - Salesforce Platform
---

# Return HTTP Headers for Process Rules of an sObject

Returns only the headers that are returned by sending a GET request to the process rules resource for all process rules of an sObject. This gives you a chance to see returned header values of the GET request before retrieving the content. This resource is available in REST API version 30.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/process/rules/sObject`

**Formats:** JSON, XML

**HTTP methods:** HEAD

**Authentication:** `Authorization: Bearer token`

**Request parameters:** None required

**Request body:** None required

## Example

**Example Request**

```nolang
curl -X HEAD --head https://MyDomainName.my.salesforce.com/services/data/v68.0/process/rules/Account/ -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
HTTP/1.1 200 OK 
Date: Mon, 21 Nov 2022 22:56:26 GMT 

```

