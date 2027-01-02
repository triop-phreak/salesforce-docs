---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6e67ed32a3677a0f3b290a0493ee0cf451d382770e8454e6041a40fabb8a49a
title: PUT /hub/v1/nestedtags/{tagId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updateNestedTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/updateNestedTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 765d91153e5c87618394be917a92ef56119de5703ef4987276aae61fc41f3d01
products:
  - Marketing Cloud Engagement
---
# PUT /hub/v1/nestedtags/{tagId}

## Overview

Updates an existing tag. You must provide the entire tag payload because this request modifies the entire tag. To provide only the fields to modify, use the [Patch Nested Tags](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/patchNestedTags.md) request instead.

### URL Parameters



| Name      | Type   |              | Description              |
| --------- | ------ | ------------ | ------------------------ |
| **tagId** | number | **Required** | ID of the tag to update. |

### JSON Parameters



| Name            | Type   |              | Description                                                                                                                                                                                                                 |
| --------------- | ------ | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **id**          | number | **Required** | TagId of the tag to update.                                                                                                                                                                                                 |
| **name**        | string | **Required** | Name of the tag, up to 120 characters. The only special characters allowed are period (.) and apostrophe (').                                                                                                               |
| **description** | string |              | Description of the tag, up to 256 characters. The only special characters allowed are period (.), apostrophe ('), comma (,), and forward slash (/). If you don’t provide a description, any existing description is erased. |
| **parentId**    | number |              | TagId that you want to be the parent of this tag. If you don’t provide a parentId, the parentId (if non-zero) is replaced by zero, meaning no parent tag.                                                                   |
| **tags**        | object |              | A list of tags to create as nested tags. If you don’t provide a list of tags, any existing tags are removed.                                                                                                                |

### Responses

| Status  | Name        | Type    | Description                                                                                                                           |
| ------- | ----------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **200** | &nbsp;      | &nbsp;  | **Response includes the updated tag and all of its properties, including nested tags at the level specified by the depth parameter.** |
| &nbsp;  | id          | integer | TagId of the tag.                                                                                                                     |
| &nbsp;  | name        | string  | Name of the tag.                                                                                                                      |
| &nbsp;  | description | string  | Description of the tag.                                                                                                               |
| &nbsp;  | parentId    | string  | TagId of the parent tag. This field is null or zero if no parent tag exists.                                                          |
| &nbsp;  | tags        | object  | A list of the tag’s nested tags.                                                                                                      |

## Usage

### Example Request

This example renames descriptions of all tags nested under a parent tag ID.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
PUT /hub/v1/nestedtags/14
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
  "id": 14,
  "name": "Membership Level",
  "description": "Corporate Membership Levels"
  "tags": [
    {
      "id": 15,
      "name": "Bronze",
      "description": "Bronze Membership Level - the lowest level",
      "parentId": 14
    },
    {
      "id": 16,
      "name": "Gold",
      "description": "Gold Membership Level - the second-highest level",
      "parentId": 14
    },
    {
      "id": 17,
      "name": "Silver",
      "description": "Silver Membership Level - the third-highest level",
      "parentId": 14
    },
    {
      "id": 18,
      "name": "Platinum",
      "description": "Platinum Membership Level - the highest level",
      "parentId": 14
    }
  ]
}
```

### Example Response

```js
HTTP/1.1 200 OK
{
  "id": 14,
  "name": "Membership Level",
  "description": "Corporate Membership Levels",
  "modifiedDate": "2019-06-14T11:07:00",
  "parentId": 0,
  "tags": [
    {
      "id": 15,
      "name": "Bronze",
      "description": "Bronze Membership Level - the lowest level",
      "modifiedDate": "2019-06-14T11:07:00",
      "parentId": 14,
      "tags": []
    },
    {
      "id": 16,
      "name": "Gold",
      "description": "Gold Membership Level - the second-highest level",
      "modifiedDate": "2019-06-14T11:07:00",
      "parentId": 14,
      "tags": []
    },
    {
      "id": 17,
      "name": "Silver",
      "description": "Silver Membership Level - the third-highest level",
      "modifiedDate": "2019-06-14T11:07:00",
      "parentId": 14,
      "tags": []
    },
    {
      "id": 18,
      "name": "Platinum",
      "description": "Platinum Membership Level - the highest level",
      "modifiedDate": "2019-06-14T11:58:00",
      "parentId": 14,
      "tags": []
    }
  ]
}
```
