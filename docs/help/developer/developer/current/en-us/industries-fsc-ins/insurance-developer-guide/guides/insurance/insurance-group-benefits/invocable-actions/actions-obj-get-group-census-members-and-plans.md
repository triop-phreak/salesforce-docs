---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 265f9dec83104b706e0eb4a9c42528cee0d93f248552c6e5878c9edc2f87a07b
title: Get Group Census Members and Plans Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-get-group-census-members-and-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-get-group-census-members-and-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6605a236ddf158234b0190cfbfe0423b171b689162f626a7eeb3b7a682927f0d
products:
  - Insurance
---

# Get Group Census Members and Plans Action

Get the group census member records and associated plans from the content document in the specified asynchronous bulk request item record.

The action processes bulk member data that are uploaded through census management workflows. This action validates the data, identifies duplicates, and returns structured member records for further processing. This action returns all transformed records, along with detailed error information for any records that fail validation.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getGroupCensusMembersAndPlans`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`asyncBulkRequestItem`|sobject|Required. Asynchronous bulk request item record that contains the metadata about the CSV upload. This property must have the `AdditionalInformation` field with serialized JSON that contains these details. <ul><li>`contentDocumentId`—ID of content document</li><li>`contentDocumentVersion`—Version of content document</li><li>`csvColumnMapping`—Map of CSV column to field name</li><li>`duplicateDetectionFields`—List of fields for duplicate detection</li><li>`groupCensusId`—Parent Group Census ID</li><li>`csvHeader`—CSV header row</li><li>`startRowNumber`—Starting row to process</li><li>`endRowNumber`—Ending row to process</li><li>`duplicateRowNumbersList`—Pre-identified duplicate rows</li></ul>|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`duplicateDetectionKeysList`|string|Comma-separated list of group census member fields that can be used to identify unique group census member records. This property is returned if duplicate detection fields are configured in the request.|
|`errorsData`|Apex-defined|Error records that occurred during the retrieval of group census member and plan records.|
|`groupCensusId`|string|Salesforce ID of the GroupCensus record which these members belong to. This property is used to associate members with their parent census.|
|`groupCensusMembers`|sobject|Collection of transformed GroupCensusMember SObject records that are parsed from the CSV file. Each record includes field values that are mapped from the corresponding CSV columns. Records with errors include an error field containing the error message. The maximum limit size is 2000.|
|`groupCensusMemberPlans`|sobject|Collection of plan records for group census members.|
|`shouldExecuteConfigurationRule`|boolean|Indicates whether the product configuration rules must be executed for member plans in the enrollment census ( `true` ) or not ( `false` ).|

## Example

Sample Request


```nolang
{
  "AdditionalInformation": {
    "employeeBulkRequestInfo": {
      "groupCensusId": "0rfSG0000000vclYAA",
      "contentDocumentName": "Archit50Records With groupClass - Archit50Records With groupClass (1)",
      "contentDocumentId": "069SG000004lwPdYAI",
      "contentDocumentVersion": "068SG000004PIp3YAG",
      "duplicateDetectionFields": [
        "Gender",
        "FirstName",
        "Lastname",
        "AssociationWithPrimaryMbr",
        "GroupCensusId"
      ],
      "batchSize": null,
      "csvColumnMapping": {
        "First Name": "FirstName",
        "Last Name": "Lastname",
        "Gender": "Gender",
        "Birthdate": "Birthdate",
        "SmokerStatus": "SmokerStatus",
        "Relationship": "AssociationWithPrimaryMbr",
        "Group Class": "GroupClassName"
      },
      "executeRules": false
    },
    "startRowNumber": 1,
    "endRowNumber": 27,
    "startByteOffset": 83,
    "endByteOffset": 1717,
    "csvHeader": "First Name,Last Name,Gender,Birthdate,Relationship,SmokerStatus,Group Class,Errors",
    "duplicateRowNumbersList": [],
    "shouldExecuteConfigurationRule": false
  },
  "Id": "18cSG0000003DgfYAE"
}
```

Sample Response


```nolang
[
  {
    "actionName": "getGroupCensusMembersAndPlans",
    "errors": null,
    "isSuccess": true,
    "outputValues": [
      {
        "GroupClassName": "Test_MGR",
        "AssociationWithPrimaryMbr": "Self",
        "FirstName": "Employee1",
        "Lastname": "Salesforce1",
        "Gender": "Male",
        "Birthdate": "1987-12-04",
        "SmokerStatus": "Tobacco"
      },
      {
        "AssociationWithPrimaryMbr": "Spouse",
        "FirstName": "Employee2",
        "Lastname": "Salesforce2",
        "Gender": "Female",
        "Birthdate": "1982-11-30",
        "SmokerStatus": "Tobacco"
      },
      {
        "AssociationWithPrimaryMbr": "Child",
        "FirstName": "Employee3",
        "Lastname": "Salesforce3",
        "Gender": "Male",
        "Birthdate": "1988-11-18",
        "SmokerStatus": "NonTobacco"
      }
    ]
  }
]
```

