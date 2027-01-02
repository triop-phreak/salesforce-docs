---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4d36319529001de4ce8a536b89353dfde6243b0be97e4c0e89e3a75025f7a21
title: Hold Setup Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-hold-setup-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-hold-setup-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7efb179e5512448d8d724a7a7eb5885245a777ac11c122a53c2815377e0fe01
products:
  - Education
---

# Hold Setup Input

Input representation of the request to create a hold.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`canResolve​Automatically`|Boolean|Indicates whether the restriction can be auto-resolved (`true`) or requires manual resolution (`false`).|Optional|64.0|
|`description`|String|Description of the hold.|Optional|64.0|
|`effectiveFrom`|String|Date from which the hold is effective.|Optional|64.0|
|`effectiveTo`|String|Date till which the hold is effective.|Optional|64.0|
|`name`|String|Name of the hold.|Optional|64.0|
|`reasons`|String[]|Reasons for the hold.|Optional|64.0|
|`regulatory​AuthorityId`|String|Unique ID of the regulatory authority.|Required|64.0|
|`resolution`|[Action Plan Template Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-action-plan-template-inpu.md)|Unique ID of the action plan template associated with the resolution of this hold.|Required|64.0|
|`subject`|String|Subject of the hold.|Optional|64.0|
|`type`|String|Type of the hold.|Optional|64.0|

