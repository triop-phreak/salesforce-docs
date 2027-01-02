---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3a0e6381956221f30a831e75e1c2be5bc14c37bcc03e362e6ea3a8bf5455217
title: FHIR Human Name Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-human-name.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-human-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff23d575dbb93f5cf3ae449b022589e528e5526f5ca557c669dfb40c8704b88d
products:
  - Life Sciences
---

# FHIR Human Name Input

The input representation for the name of a person and all its associated metadata.

The Human​Name FHIR object maps to the [Human​Name](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-fhir/map-fhir-humanname.md) object in Salesforce​.

## JSON example


```nolang
"humanName": [
    {
      "use": "Official",
      "text": "Charles Green",
      "family": "Green",
      "given": "Charles",
      "prefix": "Mr.",
      "suffix": "Jr.",
      "periodStart": "1998-05-26T15:40:30.000Z",
      "periodEnd": "2021-08-09T15:40:30.000Z",
      "sourceSystem": "http://sfdc.co",
      "sourceSystemId": "567890",
      "sourceSystemModified": "2012-07-26T15:40:30.000Z"
    }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`family`|String|The last name of the patient. This field stores a combination of the patient’s middle and last name.|Optional|53.0|
|`given`|String|The first name of the patient.|Optional|53.0|
|`periodEnd`|String|The date until when the name is active.|Optional|53.0|
|`periodStart`|String|The date from when the name is active.|Optional|53.0|
|`prefix`|String|The prefix of the name.|Optional|53.0|
|`sourceSystem`|String|The source system from where the humanName is brought into Salesforce.|Optional|53.0|
|`sourceSystemId`|String|The identifier of the humanName record in its source system.|Optional|53.0|
|`sourceSystem​ModifiedDate`|String|The date and time when the humanName record was last modified in its source system.|Optional|53.0|
|`suffix`|String|The suffix of the name.|Optional|53.0|
|`text`|String|The full name of the person.|Optional|53.0|
|`use`|String|The usage type of the name.|Optional|53.0|

