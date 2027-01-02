---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e2e7664a4c9d90e30c27c1b522b1ff538efce72518741329a3c9bbec6d364f3
title: Create Records Using Quick Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-quickactions-post.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-quickactions-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b4de1fdea03f97f8a2d110a4bb692808648fa3c568fbfcc8113a24ab321a9e1
products:
  - Salesforce Platform
---

# Create Records Using Quick Actions

Creates a record via a quick action. This resource is available in REST API version 28.0 and later.

Add all required fields to an object before you create a quick action for that object. If you add a required field after creating a quick action, the field doesn’t appear in the quick action’s describe results. Then, when the quick action runs, the field isn’t available and an error occurs for the missing field. If you don’t want the required field to appear in the quick action’s layout, set a default value for the field.

When working with actions, also refer to [sObject Quick Actions](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-quickactions.md).

## Syntax

**URI:** `/services/data/vXX.X/quickActions/`

**Formats:** JSON, XML

**HTTP Method:** POST

**Authentication:** `Authorization: Bearer token`

**Parameters:** None required

## Example

**Example Request**

```nolang
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v68.0/quickActions/CreateContact -H "Authorization: Bearer token" -H "Content-Type: application/json" -d @exampleRequestBody.json
```

**Example Request Body**

```nolang
{

   "record" : { "LastName" : "Smith" }

}
```

