---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 258d6ce8e62d490de833a7903eaa4b7fe9820b7b8f11e00a32d3161ddcabb08e
title: Process Policy Limits (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-process-policy-limits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-process-policy-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6fb472e7ea95bb93aed8b21b7de6c9f45046705c5c3a7b35090bd1aa5444760
products:
  - Insurance
---

# Process Policy Limits (POST)

Process the policy limits for a loss item in a claim by using the current standings of the insurance policy limits.

This API uses the default Expression Set Executable Template to evaluate how a specific transaction affects the monetary and non-monetary policy limits. You can either extend the executable template to create a custom Expression Set or invoke an Integration Procedure for more complex calculations. This API uses coverage and transaction details as input and returns a detailed breakdown of how each applicable limit is consumed by the proposed amount.

## Resource

`{claimId}` and `{coverageId}` are placeholders.


```nolang
/connect/insurance/claims/{claimId}/coverages/{coverageId}/process-limits
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/0Zkxx000000001dEAA/coverages/0kPxx000000002fEAA/process-limits
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim to process the policy limits for.|Required|65.0|
|`coverageId`|String|ID of the claim coverage within the claim that the loss item belongs to.|Required|65.0|

## Request Body for POST


[Process Policy Limits Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-process-policy-limits-input.md)

## Response Body for POST

[Process Policy Limits Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-process-policy-limits.md)

