---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a467852676abede2b63e48a7d83eee78a721bd47543e540b6d7751e15e7acf63
title: Patient Communication Language Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-patient-communication-language.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-patient-communication-language.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b830f248b87408141123fc8e0a4f371b773081247b97ae9f05dd459cac87be1e
products:
  - Life Sciences
---

# Patient Communication Language Input

Input representation of the patient communication language.

The PatientCommunicationLanguage FHIR object maps to the [PersonLanguage](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_PersonLanguage.htm) object in Salesforce.

## JSON example


```nolang
"PatientCommunicationLanguage": [
    {
      "language": "High Elvish",
      "preferenceRank": 2
    }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Information`|[Custom Field Value Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-custom-field-value.md)[]|Adds additional information to any fields not mapped in this API.|Optional|53.0|
|`language`|String|The language used by the person.|Optional|53.0|
|`preferenceRank`|Integer|The ranked order of preference the person has for the language as a medium of communication.|Optional|53.0|

