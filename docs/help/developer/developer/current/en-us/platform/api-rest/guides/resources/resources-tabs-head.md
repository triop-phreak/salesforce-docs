---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55562a2a6e4b9e5166dfd9eb21ed9391ba289e4571d10441bd88a6354b44c362
title: Return Headers Using Tabs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-tabs-head.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-tabs-head.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cce0da271c74418728cd9b7254e7010297ad822a412b5ab71ac8e5f91e9eb2a4
products:
  - Salesforce Platform
---

# Return Headers Using Tabs

Returns only the headers that are returned by a GET request to Tabs resources. This gives you a chance to see header values before retrieving the content of the resource. This resource is available in REST API version 31.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/tabs/`

**Formats:** JSON, XML

**HTTP methods:** HEAD

**Authentication:** `Authorization: Bearer token`

**Request body:** None

**Request parameters:** None

## Example

**Return headers of request for all tabs**

```nolang
curl -X HEAD --head https://MyDomainName.my.salesforce.com/services/data/v68.0/tabs -H "Authorization: Bearer token"
```

