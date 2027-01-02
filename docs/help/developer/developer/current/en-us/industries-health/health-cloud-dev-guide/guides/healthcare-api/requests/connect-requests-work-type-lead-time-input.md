---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddee36f9556d237e4f23b9ce7873eac11038fc8afe8306f85b4c3f5343994fcf
title: Work Type Lead Time Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-work-type-lead-time-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-work-type-lead-time-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16c0e94e0e1287ff464b67a2983724cdd13237e8713c93b0f314c36dc844e18d
products:
  - Life Sciences
---

# Work Type Lead Time Input

Input representation of the request to get a list of work types and their associated lead times.

## JSON example


```nolang
{
   "contextId":"0Wwxx0000000DWjCAM",
   "workProcedureId":"0zjSG00000000PpYAI",
   "priority":5
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of a program enrollee, an account, or opportunity.|Optional|60.0|
|`priority`|Integer|Number between one and ten indicating the priority associated with a country or service territory. This field is useful when you want to override the lead time based on a country or service territory.|Optional|60.0|
|`workProcedureId`|String|Advanced therapy ID.|Required|60.0|

