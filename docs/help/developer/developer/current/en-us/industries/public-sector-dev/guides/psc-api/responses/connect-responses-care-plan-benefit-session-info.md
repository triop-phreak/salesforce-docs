---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7b9b532f89b47d94d768cd5bee3d3b7ea16ef27052204d2fb5dbe0f1d02f3b1
title: Care Plan Benefit Session Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-care-plan-benefit-session-info.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-benefit-session-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 563c5c81ba36455b761d2d33caf8d256b63129068344ab32e507dce6695c1053
products:
  - Public Sector
---

# Care Plan Benefit Session Info

Output representation of the details of a benefit and its enrolled benefit sessions in a care plan.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`assignmentCount`|Integer|Number of participants enrolled to the benefit.|Small, 58.0|58.0|
|`benefitId`|String|ID of the benefit record.|Small, 58.0|58.0|
|`benefitName`|String|Name of the benefit.|Small, 58.0|58.0|
|`sessionEnrolleeInfo`|[Care Plan Session Enrollee Info List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-session-enrollee-info-list.md)|List of participants enrolled to benefit sessions of the specified benefit.|Small, 58.0|58.0|

