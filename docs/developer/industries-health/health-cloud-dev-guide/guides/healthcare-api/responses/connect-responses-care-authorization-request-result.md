---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a62dc4d2217fe503911e5c17fd066e86f58c0b3d597b75db070b406a4d966693
title: Create or Update Care Authorization Request Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-care-authorization-request-result.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-authorization-request-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56e9a8ef0b5f7bf804ab593318d1142d3b846fd3f1f729b5a2a0044b04554402
products:
  - Life Sciences
---

# Create or Update Care Authorization Request Result

Response to create or update care services review request.

## JSON example


```nolang
{
  "code": "SUCCESS",
  "isSuccess": true,
  "result": [
    {
      "created": true,
      "id": "0Umxx0000004FA9CAM",
      "objectType": "CareRequest",
      "relatedRecords": [
        {
          "created": true,
          "id": "0VDxx0000004DwLGAU",
          "objectType": "CareRequestDrug"
        },
        {
          "created": true,
          "id": "0VKxx0000004DwMGAU",
          "objectType": "CareRequestItem"
        },
        {
          "created": true,
          "id": "0VKxx0000004DwNGAU",
          "objectType": "CareRequestItem"
        },
        {
          "created": true,
          "id": "0VCxx0000004DwMGAU",
          "objectType": "CareDiagnosis"
        },
        {
          "created": true,
          "id": "0VCxx0000004DwNGAU",
          "objectType": "CareDiagnosis"
        },
        {
          "created": true,
          "id": "06Hxx0000004DWbEAM",
          "objectType": "CareRequestReviewer"
        },
        {
          "created": true,
          "id": "06Hxx0000004DWcEAM",
          "objectType": "CareRequestReviewer"
        },
        {
          "created": true,
          "id": "06Hxx0000004DWdEAM",
          "objectType": "CareRequestReviewer"
        },
        {
          "created": true,
          "id": "06Hxx0000004DWeEAM",
          "objectType": "CareRequestReviewer"
        },
        {
          "created": true,
          "id": "06Hxx0000004DWfEAM",
          "objectType": "CareRequestReviewer"
        }
      ]
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Care Authorization returned code|Small, 46.0|46.0|
|`isSuccess`|Boolean|Flag to indicate if the request was successful.|Small, 46.0|46.0|
|`message`|String|If there is any error, this property contains the error message.|Small, 46.0|46.0|
|`outputResults`|[Care Authorization Request](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-authorization-request-output.md)[]|Care Authorization Request results output|Small, 46.0|46.0|
|`result`|[Care Authorization Request Result](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-care-authorization-request-resul.md)[]|Care Authorization Request result|Small, 46.0|46.0|

