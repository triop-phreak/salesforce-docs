---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 220c5ec056e3200bb145ce299bcda339bab315eda789f4befd0e230fd3e53b63
title: FHIR Contact Point Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-fhir-contact-point.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-fhir-contact-point.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2277d106724bdf1738ea9dc088f27c6da9b2220d586230fc2a6f1d34a3aa84d9
products:
  - Life Sciences
---

# FHIR Contact Point Input

Input representation for the ContactPoint FHIR object.

The ContactPoint FHIR object maps to the [ContactPoint](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/mappings-fhir/map-fhir-contactpoint.md) object in Salesforce.

## JSON example


```nolang
{
   "ContactPoint": [ {
      "system": "email",
      "value": "a@bc.com",
      "use": "office",
      "rank": "1",
      "periodStart": "1998-05-26T15:40:30.000Z",
      "periodEnd": "2021-08-09T15:40:30.000Z"
    } ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Information`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`periodEnd`|String|The date until when the contact detail is active.|Optional|53.0|
|`periodStart`|String|The date from when the contact detail is active.|Optional|53.0|
|`rank`|Integer|The preference rank of the contact detail among all the contact details associated with a person.|Optional|53.0|
|`system`|String|The system of the contact detail. For example, email and phone.|Optional|53.0|
|`use`|String|The usage type of the contact detail. For example, home and office.|Optional|53.0|
|`value`|String|The actual details of the patient’s contact point phone record stored in the `Contact​Point​Phone​.Telephone​Number`. `Contact​Point​Phone​.Area​Code`, `Contact​Point​Phone​.Extension​Number`, and `Contact.​Email` fields.|Optional|53.0|

