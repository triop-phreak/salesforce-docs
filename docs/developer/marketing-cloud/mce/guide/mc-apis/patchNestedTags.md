---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8b0212c89c9124bde68e609aa058861d33f8fe00becd28d28b8d10f7c489692
title: PATCH /hub/v1/nestedtags/{tagId}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/patchNestedTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/patchNestedTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf5c4a010cad7b75e1bb98a0c7d9d105b06133dd58a9a9a3f3a2228a77131afd
products:
  - Marketing Cloud Engagement
---
# PATCH /hub/v1/nestedtags/{tagId}

Updates an existing tag. Provide only the tag fields to be changed.

## URL Parameters

| Name      | Type   | Description                       |
| --------- | ------ | --------------------------------- |
| **tagId** | number | Required. ID of the tag to patch. |

### JSON Parameters



| Name            | Type   | Description                                                                                                                                                                                                                     |
| --------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **id**          | number | Required. TagId of the tag to update.                                                                                                                                                                                           |
| **name**        | string | Name of the tag, up to 120 characters. The only special characters allowed are period (.) and apostrophe (').                                                                                                                   |
| **description** | string | Description of the tag, up to 256 characters. The only special characters allowed are period (.), apostrophe ('), comma (,), and forward slash (/). If you don’t provide a description, the existing description isn't changed. |
| **parentId**    | number | TagId that you want to be the parent of this tag. If you don’t provide a parentId, the parentId isn't changed.                                                                                                                  |
| **tags**        | object | A list of tags to create as nested tags. If you don’t provide a list of tags, the existing nested tags aren't changed.                                                                                                          |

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

This example patches a nested tag to update its description field.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
PATCH /hub/v1/nestedtags/18
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "id": 18,
    "description": "Platinum Membership Level - the highest level"
}
```

The response includes the updated information for the tag.

```js
HTTP/1.1 200 OK
{
  "id": 18,
  "name": "Platinum",
  "description": "Platinum Membership Level - the highest level",
  "modifiedDate": "2019-06-14T11:58:00",
  "parentId": 14
}
```

This example changes a nested tag into a root tag with no parent.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
PATCH /hub/v1/nestedtags/18
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN

{
    "id": 18,
    "parentId": 0
}
```

The response indicates the changed status of the tag.

```js
HTTP/1.1 200 OK
{
  "id": 18,
  "name": "Platinum",
  "description": "Platinum Membership Level - the highest level",
  "modifiedDate": "2019-06-14T11:58:00",
  "parentId": 0
}
```
