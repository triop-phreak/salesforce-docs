---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15ee3c56b644118be9c4a7f64732ab4d2b7b08694672f33e2e8210c20b152c01
title: Unarchive an Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-einstein/guide/mc-einstein-unarchive-asset.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-einstein/guide/mc-einstein-unarchive-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab3d3579c89d23cde4b8128e9129c83d612e2fe7c68d7fdb41e1fd6cea063c79
products:
  - Marketing Cloud Engagement
---
# Unarchive an Asset

Reinstate an archived asset in Einstein Content Selection asset pool. A subsequent update is required to set availability back to Y before the content can be selected.

## Method and Endpoint

```
DELETE "/ecs/ecs/external/api/v1/asset/<asset_uuid>/archive"
```

## Example Request

```
DELETE "/ecs/ecs/external/api/v1/asset/cf868607-9eec-4e2b-ae87-3d2ca7ed7911/archive"
```

## Example Response

```
{
    "key": "Einstein Content",
    "uuid": "cf868607-9eec-4e2b-ae87-3d2ca7ed7911",
    "type": "Other-Icons",
    "url": "https://www.example.com/einstein-content",
    "image_url": null,
    "custom": {
        "locale": "SE"
    },
    "created_at": "2021-08-02T22:20:52.861Z",
    "updated_at": "2021-08-02T22:38:28.804Z",
    "availability": "N",
    "fallback": "N",
    "file_ext": "png",
    "status": "ready",
    "image_updated_at": "2021-08-02T22:38:28.755Z",
    "image_processing_completed_at": "2021-08-02T22:38:28.802Z",
    "image_checksum": "16afe520c3489cc77f668cb2dcfa571c-1",
    "asset_class_id": "f0bc4b14-c19c-49a5-a72f-1736a2afa8f9",
    "content_builder_id": null,
    "archived": false,
    "ect_tags": null,
    "start_datetime": "2021-07-23T00:00:00.000Z",
    "end_datetime": null,
    "display_time_zone": "Helsinki",
    "image_link": "https://ecs-asset-images-qa.s3.us-west-2.amazonaws.com/3612/21575198/f/cf868607-9eec-4e2b-ae87-3d2ca7ed7911.png?v=16afe520c3489cc77f668cb2dcfa571c-1",
    "display_time_zone_name": "Europe/Helsinki",
    "display_start_datetime": "2021-07-23T03:00:00+03:00",
    "display_end_datetime": null
}
```
