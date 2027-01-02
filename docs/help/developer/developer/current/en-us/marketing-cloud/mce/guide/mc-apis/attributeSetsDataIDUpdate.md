---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93c164480b08fea6f651396f75f077d9fe09e3c620ea4c0f65141f7b2c38630d
title: PATCH /contacts/v1/attributeSets/{id}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/attributeSetsDataIDUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/attributeSetsDataIDUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52e8b24527caf750844e2f14a012777394bc86f05b29789cd88889b38a944ce3
products:
  - Marketing Cloud Engagement
---
# PATCH /contacts/v1/attributeSets/{id}

Updates a collection of attribute value containers or the data rows of a specified attribute set by ID or name.

## URL Parameters

| Name   | Type   | Description                                                                                                      |
| ------ | ------ | ---------------------------------------------------------------------------------------------------------------- |
| `id`   | string | Required. The ID of the attribute set expressed in the form of a GUID (UUID). Required if not using key or name. |
| `name` | string | Required. The name of the attribute set. Prefix the value with `name:`. Required if not using ID.                |

## JSON Parameters

| Name           | Type  | Description                                                                    |
| -------------- | ----- | ------------------------------------------------------------------------------ |
| `items`        | array | Required. An array of values to insert into the attribute set.                 |
| `items.values` | array | Required. Name and value pairs of attributes to insert into the attribute set. |

## Usage

The call requires at least the ID, Key, or Name value in the request. If you provide more than one of these values, the call processes the first matching value in this order.

1.  ID
2.  Key
3.  Name

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
PATCH /contacts/v1/attributeSets/abe05aca-2c17-e311-bb14-00237d5401ce
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "items": [{
        "values": [
            {
                "name": "Customer Key",
                "value": "sgest@example.com",
            },
            {
                "name": "Order Number",
                "value": "123456"
            },
            {
                "name": "Order Total",
                "value": "177.99"
            }]
        }
    ]
}
```

The response contains information about the updated data.

```js
200 (OK)
Content-Type: application/json
{
    "operationStatus": "OK",
    "rowsAffetcted": 1,
    "rowResults": [
        {
        "dataOperationResult": "updated",
        "itemIndex": 0,
        "values": [{
            "id": "abe05acb-2c17-e311-bb14-00237d5401ce",
            "key": "Customer Key",
            "name": "Customer Key",
            "value": "sgest@example.com",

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
        }],
        "resultMessages": []
        }],
    "Id": "abe05aca-2c17-e311-bb14-00237d5401ce",
    "Key": "Retail Orders",
    "Name:""Retail Orders",
    "SchemaId": "36E001F0-6B8F-E311-A274-08EDB9DDEBF0",
    "links": {"attributeSet": {"href": "/attributeSets/{id}"}},
    "resultMessages": [],
    "requestServiceMessageID": "8b51b524-28c1-46fc-9a44-02fca5b0a08c",
    "serviceMessageID": "80676c59-ceb9-48aa-ad35-81e150094a17"
}
```
