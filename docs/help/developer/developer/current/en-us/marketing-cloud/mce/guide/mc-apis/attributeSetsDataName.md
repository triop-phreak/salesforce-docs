---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80fcc32579c1c47aee72c1c2f6bdff320801ed250c7f836aab918578413e6a48
title: GET /contacts/v1/attributeSets/name:{name}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/attributeSetsDataName.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/attributeSetsDataName.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f5d5f1e2584426047330dc7915c08873d2cc3fa1b77fb5e4f64057e201e8ee5
products:
  - Marketing Cloud Engagement
---
# GET /contacts/v1/attributeSets/name:{name}

Retrieves a collection of attribute value containers or the data rows of a specified attribute set by name.

## URL Parameters

| Name   | Type   | Description                                                              |
| ------ | ------ | ------------------------------------------------------------------------ |
| `name` | String | Required. The name of the attribute set. Precede the value with `name:`. |

## Usage

This call populates the ID, Key, and Name values for all items.

```
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /contacts/v1/attributeSets/name:Retail%20Orders
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The response contains information about the requested attribute containers.

```json
{
  "count": 200,
  "page": 10,
  "pageSize": 3,
  "Id": "abe05aca-2c17-e311-bb14-00237d5401ce",
  "Key": "Retail Orders",
  "Name": "Retail Orders",
  "SchemaId": "36E001F0-6B8F-E311-A274-08EDB9DDEBF0",
  "_links": {
    "self": { "href": "/attributeSets/{id}" },
    "next": { "href": "/attributeSets/{id}?$page=11&$pageSize=3" },
    "prev": { "href": "/attributeSets/{id}?$page=9&$pageSize=3" },
    "attributeSetDefinition": {}
  },
  "items": [
    {
      "values": [
        {
          "id": "abe05acb-2c17-e311-bb14-00237d5401ce",
          "key": "Customer Key",
          "name": "Customer Key",
          "value": "sgest@example.com"
        },
        {
          "id": "abe05acd-2c17-e311-bb14-00237d5401ce",
          "key": "Order Number",
          "name": "Order Number",
          "value": "123456"
        },
        {
          "id": "abe05ace-2c17-e311-bb14-00237d5401ce",
          "key": "Order Total",
          "name": "Order Total",
          "value": "177.99"
        }
      ]
    }
  ]
}
```
