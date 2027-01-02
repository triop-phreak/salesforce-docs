---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72db8dd0550b16491e7eb00b45ae5f173d0586dd57a28803c3b5b2bb3b683182
title: Archive an Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-einstein/guide/mc-einstein-archive-asset.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-einstein/guide/mc-einstein-archive-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e78081e90054262f2ea091c8e82da4d0430371546f4b7338855b7caa708b9d85
products:
  - Marketing Cloud Engagement
---
# Archive an Asset

Remove an asset from the Einstein Content Selection asset pool. The asset is also marked as unavailable for selection.

## Method and Endpoint

```
POST "/ecs/ecs/external/api/v1/asset/<asset_uuid>/archive"
```

## Example Request

```
POST "/ecs/ecs/external/api/v1/asset/cf868607-9eec-4e2b-ae87-3d2ca7ed7911/archive"

BODY:
{}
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
    "archived": true,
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
