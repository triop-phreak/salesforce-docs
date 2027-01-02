---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7a74e23b1248ae307f56dd216fee382ccc5d7c304e672aa06fbe341384263fb
title: Get Metadata for an Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-sobject-basic-info.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-sobject-basic-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f2c8122291fa69c02478967592d1e8a335d86c34bcb4595eb058230924ffa65
products:
  - Salesforce Platform
---

# Get Metadata for an Object

Use the sObject Basic Information resource to get metadata for an object.

To get a complete description of an object, including field names and their metadata, see [Get a List of Objects](https://developer.salesforce.com/docs/platform/api-rest/guide/dome-describeglobal.md).

## Example for getting Account metadata

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/sobjects/Account/ -H "Authorization: Bearer token"
```

## Example request body for getting Account metadata

none required

## Example response body for getting Account metadata

```nolang
{
  "objectDescribe" :
  {
    "name" : "Account",
    "updateable" : true,
    "label" : "Account",
    "keyPrefix" : "001",

    ...

    "replicateable" : true,
    "retrieveable" : true,
    "undeletable" : true,
    "triggerable" : true
  },
  "recentItems" :
  [
    {
      "attributes" :
      {
        "type" : "Account",
        "url" : "/services/data/v68.0/sobjects/Account/001D000000INjVeIAL"
      },
      "Id" : "001D000000INjVeIAL",
      "Name" : "asdasdasd"
    },

    ...

  ]
}
```

