---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0736ff2c6c2301954a2e70738f5f08623ce95b0e9f57dba8387aa14a0438f13
title: Service Process Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/connect-resources-service-process.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-service-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f54127655165b26efb60a00979ea40f199ed402faaabb05270781d870994e68e
products:
  - Industry Solutions
---

# Service Process Update

Retrieve or update a service process.

## Resource



```nolang
/connect/service-excellence/service-catalog-request/{svcCatalogRequestId}
```

The {svcCatalogRequestId} parameter is the ID of the service catalog request.

## Available Version

57.0

## Requires Chatter

No

## HTTP Methods

GET PATCH

## Response Body for GET

[Service Process Record](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-process-record.md)

## Request Body for PATCH

### JSON Example



```nolang
{
  "attributes": {
    "data": {
      "IncidentDate": {
        "value": "2023-03-10"
      },
      "ProductType": {
        "value": "ATM / debit card"
      },
      "CaseParticipantInfo": {
        "value": [
          {
            "Participant": "003xx000004WhGKAA0",
            "Status": "Active",
            "age_of_participant": 30
          },
          {
            "Participant": "003xx000004WhGdAAK",
            "Status": "Active",
            "age_of_participant": 20
          }
        ]
      },
      "accountInfo": {
        "value": [
          {
            "accountId": "001B000001UZDhOIAX",
            "accountName": "Rachael Adams"
          },
          {
            "accountId": "001B000001Ua331IAB",
            "accountName": "Robert Williams"
          }
        ]
      },
      "case_status": {
        "value": "Active"
      },
      "case_description": {
        "value": "Sample test"
      },
      "base_field": {
        "value": "Value on base field"
      },
      "cities": {
        "value": [
          "Delhi",
          "Hyderabad"
        ]
      }
    }
  },
  "documentInfo": {
    "data": [
      {
        "id": "069xx0000004C92AAE",
        "name": "Addhar",
        "typeId": "2F0dexx0000000001"
      }
    ]
  },
  "svcCatalogItemDefApiName": "fsc_complaint_management"
}
```

### Properties

| Name                        | Type                                                                             | Description                                                                                                                                                                                                          | Required or Optional | Available Version |
| --------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `attributes`                | Map\<String, [Generic Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-generic-object.md)>               | Field name-value pairs, object names and field name-value pairs, or both. The attributes property populates the base and extended attributes defined in Service Process Studio and must match their structure.       | Required             | 57.0              |
| `caseInfo`                  | Map\<String, [Generic Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-generic-object.md)>               | Field name-value pairs for the Case object.                                                                                                                                                                          | Optional             | 57.0              |
| `documentInfo`              | [Document Info Attributes](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-service-process-doc-info-input.md)[] | List of documents.                                                                                                                                                                                                   | Optional             | 57.0              |
| `svcCatalogItem​DefApiName` | String                                                                           | API Name of the related Service Catalog Item Definition. See [SvcCatalogItemDef](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogitemdef.htm). | Required             | 57.0              |

## Request Parameters for PATCH

| Parameter Name              | Type   | Description                               | Required or Optional | Available Version |
| --------------------------- | ------ | ----------------------------------------- | -------------------- | ----------------- |
| `serviceProcessRequestData` | Object | Top-level parameter for the request body. | Required             | 58.0              |

## Response Body for PATCH

[Service Process Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-service-process2.md)
