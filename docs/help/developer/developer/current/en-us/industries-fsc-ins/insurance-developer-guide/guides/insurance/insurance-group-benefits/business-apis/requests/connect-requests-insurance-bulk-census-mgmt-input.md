---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49664fc599125046ff418fbc4f2abad4b0212558dd0597d84b6f5b5466ec09f8
title: Bulk Group Census Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-bulk-census-mgmt-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-bulk-census-mgmt-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 970287b22f8c4333141f9e105cf910b613d8c1eafa82cd816a158e05591e0f0e
products:
  - Insurance
---

# Bulk Group Census Management Input

Input representation to bulk-process group census data from a CSV file.

## JSON Example


```nolang
{
  "batchSize": 200,
  "contentDocumentId": "069SG000003gLazYAE",
  "contentDocumentVersionId": "0688d0000025fA3AAI",
  "duplicateDetectionFields": {
    "values": [
      "FirstName",
      "Lastname"
    ]
  },
  "csvColumnMapping": {
    "data": {
      "First Name": "FirstName",
      "Last Name": "Lastname",
      "Email": "Email",
      "Birthdate": "Birthdate",
      "Gender": "Gender",
      "Relationship to Primary Member": "AssociationWithPrimaryMbr",
      "Medical": "ContractGroupPlan",
      "Dental": "ContractGroupPlan",
      "Group Class": "GroupClassName"
    }
  },
  "shouldExecuteConfigurationRule": false
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`batchSize`|Integer|Number of CSV records to process in each batch.<br/>The default size for Quote Census is 2000.<br/>The default size for Enrollment Census is 25.|Optional|65.0|
|`content​DocumentId`|String|ID of the content document (CSV file) to process.|Required|65.0|
|`contentDocument​VersionId`|String|ID of the specific version of the content document.|Optional|65.0|
|`csvColumnMapping`|Map\<String, String>|Map where the key is the CSV column header and the value is the API name of the corresponding field in the GroupCensusMember object.|Required|65.0|
|`duplicate​Detection​Fields`|String[]|List of field API names that are used to generate a unique key for identifying duplicate members along with the default values.<br/>The default fields that are used to detect duplication are `FirstName`, `LastName`, `groupCensusId`, and `AssociationWithPrimaryMbr`.|Optional|65.0|
|`shouldExecute​Configuration​Rule`|Boolean|Indicates whether to execute the configuration rules after processing the data (`true`) or not (`false`).<br/>The default value is `false`.|Optional|65.0|

