---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f68401d07480cdd0c0458354824813a85da2b5e347bff386af6c2ed66e2475c
title: FHIR Rate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-rate.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-rate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc55be03747ddf80d3461a107871fff9e92b4d9930de8e4850cd83c86c4285f0
products:
  - Life Sciences
---

# FHIR Rate

Input representation for dosage rate.

## Root XML tag

`<FhirRateInput>`

## JSON example


```nolang
{
   "dosageRateType":"Frequency Ratio",
   "dosageRateNumerator":"2",
   "dosageRateDenominator":"3",
   "dosageRateUnit":{
   "unitOfMeasure":{
   "unitCode":"MGTeste2",
   "description":"MG description2",
   "type":"Custom"
   }
   }
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`dosageRateDenominator`|Double|The denominator value for the rate of medication in the dosage. That is, amount of medication per unit of time. This field can be used to record a simple rate, a rate ratio, or a rate range|Optional|54.0|
|`dosageRateNumerator`|Double|The numerator value for the rate of medication in the dosage. That is, amount of medication per unit of time. This field can be used to record a simple rate, a rate ratio, or a rate range.|Optional|54.0|
|`dosageRateType`|String|The type of dosage rate recorded in `DosageRateNumerator` and `DosageRateDenominator`.<br/>Possibale values are:<br/><ul><li>`Frequency`</li><li>`Frequency Range`</li><li>`Frequency Ratio`</li></ul>|Optional|54.0|
|`dosageRateUnit`|[FHIR Unit Of Measure Or ID](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-unit-of-measure-or-i.md)|The unit of dosage rate.|Optional|54.0|

