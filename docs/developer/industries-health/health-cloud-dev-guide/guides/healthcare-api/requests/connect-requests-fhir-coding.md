---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f50534cbbd59e2fb06b5659bff93491faa8df48bb24cbfea973511d9d415ff63
title: FHIR Coding Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-coding.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-coding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1cac63af0c14e5c1d64a287cdd286bc7fe2d2c322147375f4e7671135ee049b
products:
  - Life Sciences
---

# FHIR Coding Input

Input representation for the Coding FHIR object.

The Coding FHIR object maps to the [CodeSet](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-fhir/map-fhir-coding.md) object in Salesforce.

## Root XML tag

`<FhirCodingInput>`

## JSON example


```nolang

   "coding": [ {
      "display": "Burn of ear",
      "code": "1234567",
      "system": "http://sfdc.co",
      "version": "2.16.840.1.113883.6.96",
      "isActive": true,
      "isPrimary": true,
      "use": "Clinical",
      "userSelected": true
      "startDate": "1993-11-09T15:40:30.000Z",
      "endDate": "2021-08-24T17:00:00.000Z",
      "additionalInformation": [ {
      "fieldName": "IsCustomCode",
      "dataType": "boolean",
      "fieldValue": true
      } ]
   } ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Information`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`code`|String|The industry-defined code that represents a concept and is defined by its system version.|Optional|53.0|
|`display`|String|The human-readable text representation of the code.|Optional|53.0|
|`endDate`|String|The date until when the code is valid.|Optional|53.0|
|`hash`|String|The code set key associated with the code set record create for this coding. This field is a text field with a unique value to identify the code set record. You can either manually assign a code set key, or let the system generate one for you if you don’t specify it in your request.|Optional|53.0|
|`isActive`|Boolean|Indicates whether the code is active (`true`) or not (`false`).|Optional|53.0|
|`isCustomCode`|Boolean|Indicates whether the defined code is a custom code (`true`) or not (`false`).|Optional|54.0|
|`recordId`|String|The Salesforce record ID of the code.|Optional|53.0|
|`startDate`|String|The date from when the code is valid.|Optional|53.0|
|`system`|String|The terminology system that defines the code.|Optional|53.0|
|`use`|String|The code set type associated with the code set record, stored as a picklist value.|Optional|53.0|
|`userSelected`|Boolean|Indicates whether the code was selected directly by the user and is intended to be the primary code for the concept.|Optional|53.0|
|`version`|String|The version of the system that defines the code.|Optional|53.0|

