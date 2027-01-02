---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d61b89427240cf9a718cbc195953d8ab983adb9029feb09420b7bb21c1e60727
title: Return HTTP Headers for Process Approvals
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-approvals-head.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-approvals-head.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30964d48376ed8c3d70cfe1e4fb1e873a1218be455b97c1ceaaacb9b39a8c1f9
products:
  - Salesforce Platform
---

# Return HTTP Headers for Process Approvals

Returns only the headers that are returned by sending a GET request to the process approvals resource. This gives you a chance to see returned header values of the GET request before retrieving the content. This resource is available in REST API version 30.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/process/approvals/`

**Formats:** JSON, XML

**HTTP methods:** HEAD

**Authentication:** `Authorization: Bearer token`

**Request parameters:** None required

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/process/approvals/ -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
HTTP/1.1 200 OK 
Date: Mon, 21 Nov 2022 22:56:26 GMT 

```

