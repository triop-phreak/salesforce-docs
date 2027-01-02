---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdc9b48c485ea03cc5efcb7452af2e9c43a7a891947fdcac4a29340c20feb455
title: Get Picklist Values Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/actions-obj-get-picklist-values-action.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/actions-obj-get-picklist-values-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98d1e3a4d4b3c1e16ff68e9c9824900f35d032acfe6d966b0dcba51dbb6236dd
products:
  - Financial Services
---

# Get Picklist Values Action

Get picklist values for the specified fields of an object.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getPicklistValues`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`inputData`|string|Required. JSON structure that contains objects and field names for which the picklist values must be retrieved. You can also specify a record type ID.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`outputData`|string|Picklist values for the specified objects and fields.|

## Example

**POST**

This sample request is for the Get Picklist Values action.


```nolang
{
  "inputs": {
    "inputData": [
      {
        "objectName": "FinancialPlan",
        "recordTypeId": "",
        "fields": [
          "Status",
          "Type",
          "InvalidField",
          "CustomStatus__c"
        ]
      },
      {
        "objectName": "ApplicationTest__c",
        "recordTypeId": "012xx00000068A8AAI",
        "fields": [
          "status__c"
        ]
      },
      {
        "objectName": "ApplicationTest__c",
        "fields": [
          "status__c"
        ]
      }
    ]
  }
}
```

This sample response is for the Get Picklist Values action.


```nolang
{
  "actionName": "createIntegrationPlan",
  "isSuccess": true,
  "outputValues": {
    "outputData": [
      {
        "objectName": "FinancialPlan",
        "fieldMetadata": [
          {
            "fieldName": "Status",
            "picklistValues": [
              {
                "apiName": "Completed",
                "label": "Completed"
              },
              {
                "apiName": "InProgress",
                "label": "In Progress"
              },
              {
                "apiName": "NotStarted",
                "label": "Not Started"
              }
            ]
          },
          {
            "fieldName": "Type",
            "picklistValues": [
              {
                "apiName": "Education",
                "label": "Education"
              },
              {
                "apiName": "Other",
                "label": "Other"
              },
              {
                "apiName": "Retirement",
                "label": "Retirement"
              }
            ]
          },
          {
            "fieldName": "InvalidField",
            "errorMessage": "Unable to retrieve picklist values. Please verify object and field name are valid. Error ID: 1375398684-2405 (467112832)."
          },
          {
            "fieldName": "CustomStatus__c",
            "picklistValues": [
              {
                "apiName": "Inprogress",
                "label": "Inprogress"
              },
              {
                "apiName": "Pending",
                "label": "Pending"
              }
            ]
          }
        ]
      },
      {
        "objectName": "ApplicationTest__c",
        "fieldMetadata": [
          {
            "fieldName": "status__c",
            "picklistValues": [
              {
                "apiName": "completed",
                "label": "completed"
              },
              {
                "apiName": "Inprogress",
                "label": "Inprogress"
              },
              {
                "apiName": "processing",
                "label": "processing"
              }
            ]
          }
        ]
      },
      {
        "objectName": "ApplicationTest__c",
        "fieldMetadata": [
          {
            "fieldName": "status__c",
            "picklistValues": [
              {
                "apiName": "completed",
                "label": "completed"
              },
              {
                "apiName": "Inprogress",
                "label": "Inprogress"
              },
              {
                "apiName": "pending",
                "label": "pending"
              },
              {
                "apiName": "processing",
                "label": "processing"
              }
            ]
          }
        ]
      }
    ],
    "hasErrors": true
  },
  "version": 1
}
```

