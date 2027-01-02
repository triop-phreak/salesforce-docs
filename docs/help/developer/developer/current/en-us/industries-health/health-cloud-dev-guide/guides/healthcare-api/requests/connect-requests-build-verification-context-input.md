---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58120b21af9dca7198c11ad6b75144c8c0efb305ab2a6704bb9a1e4e260f6749
title: Build Identity Verification Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-build-verification-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-build-verification-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14e8950851e4c5d0e64fb17c618989b9ad02647b2442c65f01845717335348ae
products:
  - Life Sciences
---

# Build Identity Verification Context Input

Input representation of the Build Identity Verification Context resource.

## Root XML tag

`<buildVerificationContextInput>`

## JSON example


```nolang
{
   "objectName":"Account",
   "selectedRecordId":"001xx000003GZeFAAW"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`objectName`|String|The API name of the caller’s object.|Optional|54.0|
|`selectedRecordId`|String|The record ID of the caller.|Optional|54.0|

