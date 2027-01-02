---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 422fa8475ee0b0e7e1d4515904f5a0da89e50a050632ae92bb5467b74d37441d
title: Get AppMenu Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-appmenu-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-appmenu-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c087ad9d3b8d31aa55277dedd06d4868f5e062bf7681b81d22da0518c157eb2
products:
  - Salesforce Platform
---

# Get AppMenu Types

Gets a list of App Menu types in the Salesforce app dropdown menu. This resource is available in REST API version 29.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/appMenu/`

**Formats:** JSON, XML

**HTTP method:** GET

**Authentication:** `Authorization: Bearer token`

**Request body:** None

**Request parameters:** None required

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/appMenu/ -H "Authorization: Bearer token"
```

