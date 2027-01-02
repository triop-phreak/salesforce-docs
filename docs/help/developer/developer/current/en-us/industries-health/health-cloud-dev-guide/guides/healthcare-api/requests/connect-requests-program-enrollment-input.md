---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c2c257ba7514c886c2a98f706edcd8520103e5c60884e876f0f6fb406a6c12c
title: Program Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-program-enrollment-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-program-enrollment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dbdf33cce5d80a4a15dc83e63b832134985a52beb5c7f56e62f2bd0c2967bce
products:
  - Life Sciences
---

# Program Enrollment Input

Request body for care program enrollment.

## Root XML tag

`<careProgramEnrollmentData>`

## JSON example


```javascript
{
  "programId": "programId1",
  "sourceSystem": "source-system-name",
  "patientData": [
    {
      "patientId": "patient1",
      "careProgramProductData": [
        {
          "providerId": "provider1",
          "productId": "product1"
        },
        {
          "providerId": "provider1",
          "productId": "product2"
        }
      ]
    },
    {
      "patientId": "patient2",
      "careProgramProductData": [
        {
          "providerId": "provider3",
          "productId": "product4"
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`patientData`|[Patient Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-patient-input.md)[]|List of all objects that contain patients data. You can have up to 200 items in this list.|Yes|46.0|
|`programId`|String|ID of the care program as configured in the care system field mappings.|Yes|46.0|
|`sourceSystem`|String|Name of the source system as configured in the care system field mappings.|Yes|46.0|

