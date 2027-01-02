---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6096ac25ecf3c310a13f335f39565d610c834166f1d36c6747ef8437855a303
title: Previous Assessment Responses Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-previous-assessment-responses-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-previous-assessment-responses-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28fdbdbf814a6bc6afb0902272cb5b3c511a23f5aad87c17cabd424bff5f687f
products:
  - Health
---

# Previous Assessment Responses Input

The request representation to fetch past assessment responses for both Discovery Framework and MCG assessments.

## Properties

|Property Name|Type|Description|Required|Available Version|
|-------------|----|-----------|--------|-----------------|
|`assessment​Statuses`|String[]|The list of assessment statuses used to filter assessments, such as In Progress or Completed.|Yes|66.0|
|`assessment​Type`|String|The type of assessment to retrieve. Valid values are `DiscoveryFramework` and `MCG`.|Yes|66.0|
|`contextId`|String|The ID of the Account, Case, or Clinical Service Request context record associated with the assessment.|Yes|66.0|
|`question​Identifiers`|String[]|The list of assessment question identifiers to retrieve. Use question developer names for internal assessments and question names for MCG assessments.|Yes|66.0|

