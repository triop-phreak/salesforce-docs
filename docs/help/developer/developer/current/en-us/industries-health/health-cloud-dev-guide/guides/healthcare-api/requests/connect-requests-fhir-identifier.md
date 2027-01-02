---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85b906d985e8501db583fe879e01026fc6f8997776442fb4541f6078f802522d
title: FHIR Identifier Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-identifier.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-identifier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83dddb49420c361020215bdc9c7f0b072a952c74dfdf3f4dcfdf932e79721e6a
products:
  - Life Sciences
---

# FHIR Identifier Input

The input representation of the Identifier FHIR object.

The Identifier FHIR object maps to the [Identifier](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-fhir/map-fhir-identifier.md) object in Salesforce.

## Root XML tag

`<FhirIdentifierInput>`

## JSON example


```nolang
{
   "identifier": [ {
      "assigner": {
        "referenceResource": "Organization",
        "referenceId": "XYZId"
      },
      "type": {
        "text": "Passport number",
        "coding": [ {
            "display": "Passport number",
            "code": "PPN",
            "isActive": true,
            "use": "Identifier"
        } ]
      },
      "value": "ABCD5678",
      "use": "Official",
      "periodStart": "1998-05-26T15:40:30.000Z",
      "periodEnd": "2021-08-09T15:40:30.000Z",
      "sourceSystem": "http://sfdc.co",
      "sourceSystemId": "567890",
      "sourceSystemModified": "2012-07-26T15:40:30.000Z"
   } ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Information`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`assigner`|[FHIR Reference Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-reference.md)|The authorized body that issued the identifier, stored as a reference to the Account object.|Optional|53.0|
|`periodEnd`|String|The date and time until when the Identifier is active, recorded in DateTime format.|Optional|53.0|
|`periodStart`|String|The date and time from when the Identifier is active, recorded in DateTime format.|Optional|53.0|
|`sourceSystem`|String|The source system from which the identifier record was brought into Salesforce.|Optional|53.0|
|`sourceSystemId`|String|The identifier of the identifier record in its source system.|Optional|53.0|
|`sourceSystemModifiedDate`|String|The date and time when the identifier record was last modified in its source system.|Optional|53.0|
|`type`|[FHIR Codeable Concept Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-codeable-concept.md)|The system-defined code that represents the type of ID the identifier record is.|Optional|53.0|
|`use`|String|The usage type of the Identifier record.|Optional|53.0|
|`value`|String|The value associated with an Identifier record.|Optional|53.0|

