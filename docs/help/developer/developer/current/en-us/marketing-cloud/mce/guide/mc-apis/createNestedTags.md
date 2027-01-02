---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5688a82559e1ebf451f1ac54de50af7829a01688c11581f2b54252feab204aa4
title: POST /hub/v1/nestedtags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/createNestedTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/createNestedTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e820c3dcef7a40f0e4604d0db2c7192a6854197066cf2a691696edf4c073c97
products:
  - Marketing Cloud Engagement
---
# POST /hub/v1/nestedtags

Creates a tag that can be associated with any object that accepts tagging. The tag must contain a unique name. The tag can contain a description and a list of one or more nested tags.

## JSON Parameters

| Name          | Type   | Description                                                                                                                                                                                                                      |
| ------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | string | Required. Name of the tag, up to 120 characters. The only special characters allowed are period (.) and apostrophe (').                                                                                                          |
| `description` | string | Description of the tag, up to 256 characters. The only special characters allowed are period (.), apostrophe ('), comma (,), and forward slash (/).                                                                              |
| `parentId`    | string | TagId that you want to be the parent of this tag. If you don’t provide a parentId, or if you specify zero as the parentId, the tag is created as a root tag with no parent.                                                      |
| `tags`        | string | A list of tags to create as nested tags. To include no nested tags, omit this field. You can add and modify nested tags using the [Update Nested Tags](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/updateNestedTags.md) or [Patch Nested Tags](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/patchNestedTags.md) requests. |

## Responses

| Status  | Name        | Type    | Description                                                                                                                                 |
| ------- | ----------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **201** | &nbsp;      | &nbsp;  | **Response includes the newly created tag and all of its properties, including nested tags at the level specified by the depth parameter.** |
| &nbsp;  | id          | integer | TagId of the tag.                                                                                                                           |
| &nbsp;  | name        | string  | Name of the tag.                                                                                                                            |
| &nbsp;  | description | string  | Description of the tag.                                                                                                                     |
| &nbsp;  | parentId    | string  | TagId of the parent tag. This field is null or zero if no parent tag exists.                                                                |
| &nbsp;  | tags        | object  | A list of the tag’s nested tags. Add and modify nested tags using the Update Nested Tags or Patch Nested Tags requests.                     |

## Usage

This example creates a tag using only a name.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com

POST /hub/v1/nestedtags
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "name": "Membership Level"
}
```

The response includes information about the tag.

```js
HTTP/1.1 202 Accepted
{
  "id": 14,
  "name": "Membership Level",
  "description": "",
  "modifiedDate": "2019-06-14T11:07:00",
  "parentId": 0,
  "tags": []
}
```

This example creates a parent tag with nested tags.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /hub/v1/nestedTags
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "name": "Membership Level",
    "tags": [
        {
            "name": "Gold",
            "description": "Gold Membership Level"
        },
        {
            "name": "Silver",
            "description": "Silver Membership Level"
        },
        {
            "name": "Bronze",
            "description": "Bronze Membership Level"
        }
    ]
}
```

The response includes information about the primary tag and the nested tags.

```js
HTTP/1.1 202 Accepted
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
    }
  ]
}
```

This example adds a new nested tag under an existing tag.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST /hub/v1/nestedtags
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "name": "Platinum",
    "description": "Platinum Membership Level",
    “parentId”: 14
}
```

The response includes information about the nested tag.

```js
HTTP/1.1 200 Accepted
{
  "id": 18,
  "name": "Platinum",
  "description": "Platinum Membership Level",
  "modifiedDate": "2019-06-14T11:58:00",
  "parentId": 14
}
```
