---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24e44e86429c7f5c1d26cabf88ee157ea5bd4033d77a8843e8bd5410a6dbda79
title: Get AppMenu Items
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-appmenu-items-get.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-appmenu-items-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89e4efce470b301cd8167fb7477b37cb224bcabbf4ccde1bf14a0ea9b8972d56
products:
  - Salesforce Platform
---

# Get AppMenu Items

Gets a list of the App Menu items in the Salesforce Lightning dropdown menu. This resource is available in REST API version 29.0 and later.

## Syntax

**URI:** `/services/data/vXX.X/appMenu/AppSwitcher/`

**Formats:** JSON, XML

**HTTP methods:** GET

**Authentication:** `Authorization: Bearer token`

**Request body:** None

**Request parameters:** None required

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/appMenu/AppSwitcher -H
"Authorization: Bearer token"
```

