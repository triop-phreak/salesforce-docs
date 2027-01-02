---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 160eef20c0257f6e501216975b0690e86ba8d3668820c23541e296fb3a10dff8
title: FHIR Unit Of Measure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-unit-of-measur.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-unit-of-measur.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9924da25186234b720e7111949d0afe55749f709120fddf1b10e802183b88a45
products:
  - Life Sciences
---

# FHIR Unit Of Measure

Input representation for Unit of Measure.

## Root XML tag

`<FhirUnitOfMeasureInput>`

## JSON example


```nolang
{
   "unitCode":"MGTeste2",
   "description":"MG description2",
   "type":"Custom"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|The description of this unit of measure.|Optional|54.0|
|`type`|String|The type of the unit of measure. For example, weight, distance, and period.|Required|54.0|
|`unitCode`|String|The code for this unit of measure. For example, mm[Hg], mcg/mL., kgs, and lbs.|Required|54.0|

