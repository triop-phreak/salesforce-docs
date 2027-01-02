---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc01279c5fcd92d1611c88f0405d4bbf63ac3fa451c3d03d62d9f460d134fee7
title: POST /hub/v1/objects/{objectTypeName}/tags/delete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/deleteTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/deleteTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3feb79d495d76951da4de14ac0d02bef011b8c9e1b2a42514b55f82d6a6e0de8
products:
  - Marketing Cloud Engagement
---
# POST /hub/v1/objects/{objectTypeName}/tags/delete

Use this resource to delete multiple tag associations at one time.

## URL Parameters

| Name             | Type   | Description                                                                                                                                                                                                                                                         |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `objectTypeName` | String | Required. Designates the type of object to delete tags from. Possible values:<ul><li>`campaign` - deletes tags from a campaign</li><li>`InteractionStudio.DefinitionInfo` - deletes tags from a journey</li><li>`media` - deletes tags from a media asset</li></ul> |

## JSON Parameters

| Name        | Type   | Description                                                                                                                                                                                                          |
| ----------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ObjectIds` | String | Required. The ObjectIds are the unique IDs for the objects. Each tag is deleted from the ObjectId specified in the payload. For Journey Builder, the ObjectIds are the are the OriginalDefinitionId of the journeys. |
| `TagNames`  | String | Required. Name of the tag to delete. For each tag/object pair, the association is deleted only if the association exists. If a tag name is specified that doesn't exist, it is ignored.                              |

## Usage

This example demonstrates how to delete a set of tags from multiple journey objects using the API.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST hub/v1/objects/InteractionStudio.DefinitionInfo/tags/delete
Content-Type: application/json
Authorization: Bearer YOUR_ACCESS_TOKEN
{
    "objectIds": [
        "B8A7B1AB-71E0-4B45-BC0E-96FBE41BB0A4",
        "58A39C56-2FF4-4091-B84E-FA926A1098D5"
    ],
    "tagNames": [
        "Fun Run",
        "5K"
    ]
}
```

## Related Items

- [Tag your Journeys](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/journey-tags.md)
