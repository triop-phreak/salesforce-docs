---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99037aa736514be3c4b5c2cf3ea0a52628c1b71724672d36632eb788f66d72fb
title: Hold Definition (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-hold-definitions.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-hold-definitions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97fe1baaf6cc9b0ff5e88b7c3dc6c80cb18e4af680f819e10c25a3c0021c67ec
products:
  - Education
---

# Hold Definition (POST)

Create a hold definition with hold reasons and a resolution plan.

## Resource


```nolang
/connect/education/holds
```

## Resource Example


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/education/holds
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "name": "RestrictionName",
  "subject": "string",
  "description": "Updated description for academic probation hold.",
  "regulatoryAuthorityId": "string",
  "reasons": [
    "0x6frr566",
    "0x5674432",
    "0x6frzz566"
  ],
  "resolution": {
    "actionPlanTemplateVersionId": "0x4467778"
  },
  "type": "Academic",
  "effectiveFrom": "2025-07-29",
  "effectiveTo": "2025-07-29",
  "canResolveAutomatically": true
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`canResolve​Automatically`|Boolean|Indicates whether the restriction can be auto-resolved (`true`) or requires manual resolution (`false`).|Optional|64.0|
|`description`|String|Description of the hold.|Optional|64.0|
|`effectiveFrom`|String|Date from which the hold is effective.|Optional|64.0|
|`effectiveTo`|String|Date till which the hold is effective.|Optional|64.0|
|`name`|String|Name of the hold.|Optional|64.0|
|`reasons`|String[]|Reasons for the hold.|Optional|64.0|
|`regulatory​AuthorityId`|String|Unique ID of the regulatory authority.|Required|64.0|
|`resolution`|[Action Plan Template Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/requests/connect-requests-action-plan-template-inpu.md)|Unique ID of the action plan template associated with the resolution of this hold.|Required|64.0|
|`subject`|String|Subject of the hold.|Optional|64.0|
|`type`|String|Type of the hold.|Optional|64.0|

## Response Body for POST

[Hold Setup](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-hold-setup-output.md)

