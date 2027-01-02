---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cce202f776564f0855ae40abff77e9f9be3bfd3e9376a1d2a75476916d24f65
title: Referral Assignment Rule Status Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-status-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d6fcbce278a8cb5ff2ddfed89cdde08a8ea3a63895410bb0086c8ca243ac5f8
products:
  - Financial Services
---

# Referral Assignment Rule Status Update

The response representation returned after activating or deactivating a referral assignment rule.

## JSON Example


```nolang
{
  "isSuccess": true,
  "httpStatusCode": 200,
  "ruleApiName": "Assign_big_home_loans_to_UserB_1779624043348",
  "status": "Active"
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|Big, 67.0|67.0|
|`httpStatusCode`|Integer|HTTP status code that indicates the result of the API operation.|Big, 67.0|67.0|
|`ruleApiName`|String|API name of the rule.|Big, 67.0|67.0|
|`status`|String|Status of the rule that’s changed.|Big, 67.0|67.0|

