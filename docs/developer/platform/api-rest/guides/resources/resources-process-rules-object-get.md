---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69312e9a54dd730a70a4374f258ff61e8e206f34ec5be599c51b22bc988b9e5b
title: Get Process Rules for an sObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-process-rules-object-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-process-rules-object-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2b36e55144e19fe41361d0053cbaca6eaef97292a1f7e59646c531ccb36dbdd
products:
  - Salesforce Platform
---

# Get Process Rules for an sObject

Gets all active workflow rules for an sObject. This resource is available in REST API version 30.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/process/rules/sObject`

**Formats:** JSON, XML

**HTTP methods:** GET

**Authentication:** `Authorization: Bearer token`

**Request parameters:** None required

**Request body:** None required

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/process/rules/Account -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang

{
  "rules" : {
    "Account" : [ {
      "actions" : [ {
        "id" : "01VD0000000D2w7",
        "name" : "ApprovalProcessTask",
        "type" : "Task"
      } ],
      "description" : null,
      "id" : "01QD0000000APli",
      "name" : "My Rule",
      "namespacePrefix" : null,
      "object" : "Account"
    } ]
  }
}
```

