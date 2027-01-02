---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3848f56f8455a97e88d08c4a0f89427a7d87b72f127960fddb8110c67612b2e2
title: HPI Score Sync Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-hpi-score-sync-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-hpi-score-sync-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3549d8a01721f8b4bfa2e01f3311bce0c9ed1536820d374d03904f6f84e54a53
products:
  - Health
---

# HPI Score Sync Input

Input representation of the score synchronization request.

## Root XML tag

`<HpiScoreSyncInput>`

## JSON example


```nolang
{
   "categoryName" : "HPI"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`categoryName`|String|The name of the score category for which the score synchronization is triggered.|Required|55.0|
|`debugMode`|Boolean|For internal use only.|Optional|55.0|
|`timestamp`|String|For internal use only.|Optional|55.0|

