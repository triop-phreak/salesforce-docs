---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7221e385388fcc1a6301b8930bf08b6549021d78e651c335572a81be2f6a0c1b
title: FHIR Unit Of Measure Or ID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-unit-of-measure-or-i.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-unit-of-measure-or-i.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 071eaafcad5db966ed012235ef2ff744386faffc3bfd07e336ccd8bfc443b3e0
products:
  - Life Sciences
---

# FHIR Unit Of Measure Or ID

Input representation for Unit of Measure Or Id.

## Root XML tag

`<FhirUnitOfMeasureOrIdInput>`

## JSON example


```nolang
{
   "unitOfMeasure":{
   "unitCode":"MGTeste2",
   "description":"MG description2",
   "type":"Custom"
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`salesforceId`|String|The Salesforce ID of the unit of measure record.|Required<br/>Note: Optional if `unitOfMeasure` is specified.|54.0|
|`unitOfMeasure`|[FHIR Unit Of Measure](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-unit-of-measur.md)|Represents the unit of measures for care metrics and care observations.|Optional<br/>Note: Optional if `salesforceId` is specified.|54.0|

