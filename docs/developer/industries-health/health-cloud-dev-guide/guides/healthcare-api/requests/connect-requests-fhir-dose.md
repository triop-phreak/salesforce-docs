---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c19d0dce8e9e72c3a2fdd77d06d832a3d44ae71fe523cc946c069e3e04c4925
title: FHIR Dose
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-dose.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-dose.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0005a89cf47899c490a82dacd3f2501f2be1de936f43142822a600d690f161c2
products:
  - Life Sciences
---

# FHIR Dose

Input representation for the dosage quantity.

## Root XML tag

`<FhirDoseInput>`

## JSON example


```nolang
{
   "dosageQuantityType":"Dose",
   "dosageQuantityNumerator":"10",
   "dosageQuantityDenominator":"20",
   "dosageUnit":{
   "unitOfMeasure":{
   "unitCode":"MGTttest",
   "description":"MG description",
   "type":"Custom"
   }
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`dosageQuantityDenominator`|Double|The denominator value for the quantity of medication per dose. This field can be used to record a simple quantity or a quantity range.|Optional|54.0|
|`dosageQuantityNumerator`|Double|The numerator value for the quantity of medication per dose. This field can be used to record a simple quantity or a quantity range.|Optional|54.0|
|`dosageQuantityType`|String|The type of dosage quantity recorded in `DosageQuantityNumerator` and `DosageQuantityDenominator`.<br/>Possible values are:<br/><ul><li>`Dose`</li><li>`Dose Range`</li></ul>|Optional|54.0|
|`dosageUnit`|[FHIR Unit Of Measure Or ID](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-unit-of-measure-or-i.md)|The unit of dosage quantity.|Optional|54.0|

