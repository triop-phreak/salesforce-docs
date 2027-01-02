---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c135962d295cf664e9fc6a64ac6ca79c746041a2541ef63599a35eeb6a8d430
title: Enrollments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/care-programs/hc-resource-enroll-pantients.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-resource-enroll-pantients.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62aec9c679e3b364c85e90db452a8be70000c8073bf82023871badbec607547a
products:
  - Life Sciences
---

# Enrollments

Enroll multiple patients into a care program.

## Resource



```nolang
/services/data/vXX.X/connect/health/care-programs/enrollments
```

## Available Version

46.0

## Authentication

Use OAuth to connect to Salesforce and get an access token. Pass the access token in your requests. For more information, see [Connect to Connect REST API Using OAuth](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/quickstart_connecting.htm).

## HTTP Methods

POST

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

| Name           | Type                                                                | Description                                                                                | Required | Available Version |
| -------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------- | ----------------- |
| `patientData`  | [Patient Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-patient-input.md)[] | List of all objects that contain patients data. You can have up to 200 items in this list. | Yes      | 46.0              |
| `programId`    | String                                                              | ID of the care program as configured in the care system field mappings.                    | Yes      | 46.0              |
| `sourceSystem` | String                                                              | Name of the source system as configured in the care system field mappings.                 | Yes      | 46.0              |

## Response Body

[Program Enrollment Result](https://developer.salesforce.com/docs/industries/responses/connect-responses-program-enrollment-result.md)

## Prerequisites

Ensure that you have configured the following care system field mapping configured in **Setup** | **Care System Field Mappings**:

| Name           | Role             | Target Object |
| -------------- | ---------------- | ------------- |
| `Care_Program` | Not Applicable   | `CareProgram` |
| `Patient`      | Patient          | `Account`     |
| `Product`      | Not Applicable   | `Product2`    |
| `Provider`     | Service Provider | `Account`     |

**note:** Ensure that you have configured appropriate external ID field and source system for each of these mappings.

For more information, see [CareSystemFieldMapping](https://developer.salesforce.com/docs/industries/sforce-api-objects-caresystemfieldmapping.md).

**See Also**

- [CareSystemFieldMapping](https://developer.salesforce.com/docs/industries/sforce-api-objects-caresystemfieldmapping.md)
- [Care Program Enrollments (POST)](https://developer.salesforce.com/docs/industries/hc-careprogram-enrollment-intro.md)
