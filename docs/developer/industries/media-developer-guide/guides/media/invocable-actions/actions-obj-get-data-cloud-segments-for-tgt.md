---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73b76e541348b0ea5f1df699022a8b0b95a19e26b225286e582f9bfdf21fb4bf
title: Get Data Cloud Segments for Targeting (Beta) Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/invocable-actions/actions-obj-get-data-cloud-segments-for-tgt.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/actions-obj-get-data-cloud-segments-for-tgt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6aaba335fff19fbc9784211778b1b58bf8b46624bb2628927bbd79653407de1
products:
  - Media
---

# Get Data Cloud Segments for Targeting (Beta) Action

Retrieve Data Cloud segments for audience targeting in media campaigns.

This action is available in API version 68.0 and later.

## Special Access Rules

To access this action, ensure that you have the Media Cloud Base user permission set enabled.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/GetDataCloudSegmentsForTgt`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`dataSpaceId`|string|Optional.<br/> The ID of the data space to filter segments by. If blank, the default data space is used.|
|`segmentStatus`|string|Optional.<br/> The segment status to filter by. For example, `ACTIVE` or `INACTIVE`. Defaults to `ACTIVE`.|
|`queryLimit`|int|Optional.<br/> The maximum number of segments to return.|
|`queryOffset`|int|Optional.<br/> The number of segments to skip for pagination. Defaults to 0.|
|`startDate`|date|Optional.<br/> The earliest last-modified date to include in results. Use ISO format YYYY-MM-DD.|
|`endDate`|date|Optional.<br/> The latest last-modified date to include in results. Use ISO format YYYY-MM-DD.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|boolean|Indicates whether the query was successful.|
|`upsertedSegmentList`|string array[]|The IDs of the ad target segment value records that were inserted or updated.|
|`upsertedSegmentCount`|int|The number of ad target segment value records that were inserted or updated.|
|`errorMessage`|string|A short summary of the error. For the full error, search server logs by the reference ID.|

## Example

- POST

    - : This sample request is for the Get Data Cloud Segments for Targeting (Beta) action.

      
      ```nolang
      {
        "inputs": [
          {
            "segmentStatus": "ACTIVE",
            "queryLimit": 50,
            "queryOffset": 0,
            "startDate": "2026-01-01",
            "endDate": "2026-08-31"
          }
        ]
      }
      ```

      This sample response is for the Get Data Cloud Segments for Targeting (Beta) action.

      
      ```nolang
      [
        {
          "actionName": "GetDataCloudSegmentsForTgt",
          "errors": null,
          "invocationId": null,
          "isSuccess": true,
          "outputValues": {
            "isSuccess": true,
            "upsertedSegmentList": ["a0xxx0000004CjrAAE"],
            "upsertedSegmentCount": 1,
            "errorMessage": null
          },
          "sortOrder": -1,
          "version": 1
        }
      ]
      ```

