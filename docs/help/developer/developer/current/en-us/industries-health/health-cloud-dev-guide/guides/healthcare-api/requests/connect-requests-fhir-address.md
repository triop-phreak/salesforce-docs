---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c663f181f9333e3f38eebb67994bab0f0281ca991f4876d0ef077b1592811bdf
title: FHIR Address Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-address.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80a4e92add116cee838804b3c74f03966e5cb08ecbace57923f932bf5e62b024
products:
  - Life Sciences
---

# FHIR Address Input

Input representation for the Address FHIR object.

The Address FHIR object maps to the [ContactPointAddress](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-fhir/map-fhir-address.md) object in Salesforce.

## JSON example


```nolang
{
   "address": [ {
      "use": "temp",
      "type": "postal",
      "city": "San Francisco",
      "state": "California",
      "country": "U.S",
      "postalCode": "12345",
      "line": "Salesforce",
      "periodStart": "1999-11-09T15:40:30.000Z",
      "periodEnd": "20202-01-02T15:40:30.000Z"
   } ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Information`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`city`|String|The city of the address.|Optional|53.0|
|`country`|String|The country of the address.|Optional|53.0|
|`line`|String|The street of the address.|Optional|53.0|
|`periodEnd`|String|The date until when the address is active.|Optional|53.0|
|`periodStart`|String|The date from when the address is active.|Optional|53.0|
|`postalCode`|String|The postal code for the address.|Optional|53.0|
|`state`|String|The state or province of the address.|Optional|53.0|
|`type`|String|The type of address. For example, postal and physical.|Optional|53.0|
|`use`|String|The usage type of the address.|Optional|53.0|

