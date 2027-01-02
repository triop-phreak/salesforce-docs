---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56a0194dd38afe4e7e2e9fcf49a0a8785686970e9585aa19b80edd74714e592f
title: FHIR Dose And Rate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-dose-and-rate.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-dose-and-rate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5188739572c172d051315b1aaf384e39f29cc07fa83da970cb83e3c89a7c0b25
products:
  - Life Sciences
---

# FHIR Dose And Rate

Input representation of the specified dose and rate.

## Root XML tag

`<FhirDoseAndRateInput>`

## JSON example


```nolang
{
   "type":"Ordered",
   "dose":{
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
   },
   "rate":{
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
|`dose`|[FHIR Dose Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-dose.md)|Represents the dosage quantity.|Optional|54.0|
|`rate`|[FHIR Rate Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-rate.md)|Represents the dosage rate.|Optional|54.0|
|`type`|String|The type of the specified dose.|Optional|54.0|

