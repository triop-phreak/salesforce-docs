---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0271641df71f4b5c4e61f51038ce4aeec995020be0d67fc9b0e08f7f785c3c4a
title: Individual Application Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-individual-application-object-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-individual-application-object-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a492fef39798bc9b9a776b8868f37f30e187d0764ca26ccd67e32d0cf90e951
products:
  - Energy and Utilities
---

# Individual Application Response

Inspect the detailed fields returned for each individual program application record.

## JSON Example


```nolang

{
  "accountId": "001xx000003GlBHAA0",
  "accountName": "Acme Utilities",
  "applicationName": "Home EV Charger Rebate",
  "applicationType": "Individual",
  "appliedDate": "2026-05-14",
  "approvedDate": "2026-05-28",
  "category": "Residential",
  "description": "Application submitted for residential charger incentive",
  "externalProject": "EV-2026-042",
  "id": "a3Qxx0000001XYZEA2",
  "isSubmittedByThirdParty": false,
  "locationId": "131xx0000004PqrAAE",
  "parentApplicationId": "a3Qxx0000000AbcEAI",
  "programId": "11Wxx0000004GkaEAE",
  "rejectionReason": "",
  "status": "Submitted"
}
            
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`accountId`|String|Account ID associated with the individual application.|Optional|60.0|
|`accountName`|String|Account name associated with the individual application.|Optional|60.0|
|`applicationName`|String|Name of the application.|Optional|60.0|
|`applicationType`|String|Type of the application.|Optional|60.0|
|`appliedDate`|Date|Date when the application was submitted.|Optional|60.0|
|`approvedDate`|Date|Date when the application was approved.|Optional|60.0|
|`category`|String|Category assigned to the application.|Optional|60.0|
|`description`|String|Description of the individual application.|Optional|60.0|
|`externalProject`|String|External project identifier linked to the application.|Optional|60.0|
|`id`|String|Unique ID of the individual application record.|Optional|60.0|
|`isSubmittedByThirdParty`|Boolean|Indicates whether the application was submitted by a third party.|Optional|60.0|
|`locationId`|String|Location ID associated with the application.|Optional|62.0|
|`parentApplicationId`|String|Parent application ID when this application is related to another record.|Optional|60.0|
|`programId`|String|Program ID for the applied program.|Optional|62.0|
|`rejectionReason`|String|Reason returned when an application is rejected.|Optional|60.0|
|`status`|String|Current status of the application.|Optional|60.0|

