---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ad4ae94a26de75f84cea23b86a59a5db00fe09bc36b3dc13565be373715a961
title: GET /hub/v1/nestedtags/{tagId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getNestedTagById.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/getNestedTagById.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a74a9ad9c90f7dd4300460029230a68799e5d8b2f6f2d807160cda5d4a4636d
products:
  - Marketing Cloud Engagement
---
# GET /hub/v1/nestedtags/{tagId}

## Overview

Returns the tag associated with the specified tagId.

### URL Parameters



| Name      | Type   |     | Description                                                       |
| --------- | ------ | --- | ----------------------------------------------------------------- |
| **depth** | number |     | The number of nesting levels to retrieve. The default depth is 0. |

### Responses

| Status  | Name        | Type    | Description                                                                                                                             |
| ------- | ----------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **200** | &nbsp;      | &nbsp;  | **Response includes the specified tag and all of its properties, including nested tags at the level specified by the depth parameter.** |
| &nbsp;  | id          | integer | TagId of the tag.                                                                                                                       |
| &nbsp;  | name        | string  | Name of the tag.                                                                                                                        |
| &nbsp;  | description | string  | Description of the tag.                                                                                                                 |
| &nbsp;  | parentId    | string  | TagId of the parent tag. This field is null or zero if no parent tag exists.                                                            |
| &nbsp;  | tags        | object  | A list of the tag’s nested tags. Add and modify nested tags using the Update Nested Tags or Patch Nested Tags requests.                 |

## Usage

### Example Request

This example gets a tag by ID.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /hub/v1/nestedtags/14
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Example Response

```js
HTTP/1.1 200 OK
{
    "id": 14,
    "name": "Membership Level",
    "description": "",
    "modifiedDate": "2019-06-14T11:07:00",
    "parentId": 0,
    "tags": []
}
```

### Example Request

This example gets a tag by ID and includes its nested tags one level deep.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /hub/v1/nestedtags/14?depth=1
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Example Response

```js
HTTP/1.1 200 OK
{
    "id": 14,
    "name": "Membership Level",
    "description": "",
    "modifiedDate": "2019-06-14T11:07:00",
    "parentId": 0,
    "tags": [
      {
        "id": 15,
        "name": "Bronze",
        "description": "Bronze Membership Level",
        "modifiedDate": "2019-06-14T11:07:00",
        "parentId": 14,
        "tags": []
      },
      {
        "id": 16,
        "name": "Gold",
        "description": "Gold Membership Level",
        "modifiedDate": "2019-06-14T11:07:00",
        "parentId": 14,
        "tags": []
      },
      {
        "id": 17,
        "name": "Silver",
        "description": "Silver Membership Level",
        "modifiedDate": "2019-06-14T11:07:00",
        "parentId": 14,
        "tags": []
      },
      {
        "id": 18,
        "name": "Platinum",
        "description": "Platinum Membership Level",
        "modifiedDate": "2019-06-14T11:58:00",
        "parentId": 14,
        "tags": []
      }
    ]
}
```
