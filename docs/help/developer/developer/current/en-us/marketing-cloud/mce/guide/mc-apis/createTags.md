---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9184d365e937a9f8d448ca2ac40cd63364ccef7510c736611bb700d09ed746d
title: POST /hub/v1/objects/{objectTypeName}/tags/
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/createTags.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_objects/createTags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f02e0089282b67539f171c7a981f69198d1b400337b23f2c33bce5f0f5221d2
products:
  - Marketing Cloud Engagement
---
# POST /hub/v1/objects/{objectTypeName}/tags/

Add tags to objects to help identify and categorize them. An object can have multiple tags, and a tag can be associated with multiple objects. This resource creates an association for each tag-object pair. For example, if the payload includes 10 tags and 20 object IDs, the API call creates 200 associations.

## URL Parameters

| Name             | Type   | Description                                                                                                                                                                                                                                          |
| ---------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `objectTypeName` | string | Required. Designates the type of object to assign tags to. Possible values include:<ul><li>campaign - adds tags to a campaign</li><li>InteractionStudio.DefinitionInfo - adds tags to a journey</li><li>media - adds tags to a media asset</li></ul> |

## JSON Parameters

| Name        | Type   | Description                                                                                                                                                                                                              |
| ----------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ObjectIds` | string | Required. The ObjectIds are the unique IDs for the objects. Each ObjectId is associated with each tag specified in the payload. For Journey Builder, the ObjectIds are the are the OriginalDefinitionId of the journeys. |
| `TagNames`  | string | Required. Name of the tag to delete. If a tag name is specified that doesn't exist, the tag will be created. Tag names for journeys are limited to 128 characters.                                                       |

## Usage

This example adds tags to two objects.

```js
Host: https://YOUR_SUBDOMAIN.rest.marketingcloudapis.com
POST hub/v1/objects/InteractionStudio.DefinitionInfo/tags/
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
