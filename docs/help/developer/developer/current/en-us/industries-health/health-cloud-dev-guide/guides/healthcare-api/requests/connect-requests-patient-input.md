---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f451f0c757307b067fb9ea37f907b1ff25ce0720c73c372375e1e05fcd587ea
title: Patient Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-patient-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-patient-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d034b5f91889bd7e6dcc893c2d27231a0c7197fb6ea5faa52bd8cdd1a3be0f8
products:
  - Life Sciences
---

# Patient Input

Input containing data for a single patient.

## Root XML tag

`<patientData>`

## JSON example


```javascript
{
      "patientId": "patient2",
      "careProgramProductData": [
        {
          "providerId": "provider3",
          "productId": "product4"
        }
      ]
    }
```

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`careProgramProductData`|[Enrollee Product Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-enrollee-product-input.md)[]|List of all objects that contain data related to the enrollee’s care program product.|No|46.0|
|`patientId`|String|ID of the patient as configured in the care system field mappings.|Yes|46.0|

