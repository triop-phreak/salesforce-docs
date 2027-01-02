---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17ae96b99aef5d8b91374eb63f664e629f4b2b8e1f1f23d5576065626166b8ed
title: Get a List of Composite Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-composite-composite-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-composite-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07b9c4a78ce3e1c40f8509e342bfee15ed539733e5cf9cd4e28d76b48b26363a
products:
  - Salesforce Platform
---

# Get a List of Composite Resources

Gets a list of URIs for other composite resources.

## Syntax

**URI:** `/services/data/vXX.X/composite`

**Formats:** JSON

**HTTP method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters:** None required

**Request body:** None required

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/composite/ -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
{
    "tree": "/services/data/v54.0/composite/tree",
    "batch": "/services/data/v54.0/composite/batch",
    "sobjects": "/services/data/v54.0/composite/sobjects",
    "graph": "/services/data/v54.0/composite/graph"
}
```

**See Also**  


-   [https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_composite_resources.htm](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_composite_resources.htm)

