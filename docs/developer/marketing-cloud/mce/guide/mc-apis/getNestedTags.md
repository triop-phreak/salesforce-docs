---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5095646626ec621426444d3c47f0bbd29c4c3679bc23bb6179f82120f668dd3d
title: GET /hub/v1/nestedtags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/getNestedTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/getNestedTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c009ceefd3b59cfbee2eea5cabdf03f824dfb5592e3a1a154847f2b51b3db11b
products:
  - Marketing Cloud Engagement
---
# GET /hub/v1/nestedtags

## Overview

Returns an array of tags owned by the requesting client.

### URL Parameters



| Name      | Type   |     | Description                                                       |
| --------- | ------ | --- | ----------------------------------------------------------------- |
| **depth** | number |     | The number of nesting levels to retrieve. The default depth is 0. |

### Responses

| Status  | Name        | Type    | Description                                                                                                                                                |
| ------- | ----------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **200** | &nbsp;      | &nbsp;  | **Response includes an array of tags owned by the client, including each tag’s properties and nested tags at the level specified by the depth parameter.** |
| &nbsp;  | id          | integer | TagId of the tag.                                                                                                                                          |
| &nbsp;  | name        | string  | Name of the tag.                                                                                                                                           |
| &nbsp;  | description | string  | Description of the tag.                                                                                                                                    |
| &nbsp;  | parentId    | string  | TagId of the parent tag. This field is null or zero if no parent tag exists.                                                                               |
| &nbsp;  | tags        | object  | A list of the tag’s nested tags. Add and modify nested tags using the Update Nested Tags or Patch Nested Tags requests.                                    |

## Usage

### Example Request

This example gets a collection of all root tags but none of their nested tags.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /hub/v1/nestedtags
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Example Response

```js
HTTP/1.1 200 OK
[
  {
    "id": 14,
    "name": "Membership Level",
    "description": "",
    "modifiedDate": "2019-06-14T11:07:00",
    "parentId": 0,
    "tags": []
  },
  {
    "id": 19,
    "name": "Colors",
    "description": "",
    "modifiedDate": "2019-06-14T13:10:00",
    "parentId": 0,
    "tags": []
  }
]
```

### Example Request

This example gets a collection of all tags and includes their nested tags one level deep.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
GET /hub/v1/nestedtags?depth=1
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### Example Response

```js
HTTP/1.1 200 OK
[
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
  },
  {
    "id": 19,
    "name": "Colors",
    "description": "",
    "modifiedDate": "2019-06-14T13:10:00",
    "parentId": 0,
    "tags": [
      {
        "id": 20,
        "name": "Bronze",
        "description": "",
        "modifiedDate": "2019-06-14T13:10:00",
        "parentId": 19,
        "tags": []
      },
      {
        "id": 21,
        "name": "Gold",
        "description": "",
        "modifiedDate": "2019-06-14T13:10:00",
        "parentId": 19,
        "tags": []
      },
      {
        "id": 22,
        "name": "Silver",
        "description": "",
        "modifiedDate": "2019-06-14T13:10:00",
        "parentId": 19,
        "tags": []
      }
    ]
  }
]
```
