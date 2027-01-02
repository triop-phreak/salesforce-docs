---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99a3b62d60630b62ce491a1ce4b3c5054188428c534c067066299df715108039
title: Referral Assignment Rules Context Definition Save
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-context-definition-save.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-context-definition-save.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16e3491974578d81ab2d8416c96c7780101fbb1f14400e3689148394356aa5ba
products:
  - Financial Services
---

# Referral Assignment Rules Context Definition Save

Output representation that's returned after validating and saving the context definition for referral assignment rules.

## JSON Example


```nolang
{
  "errorMessage": null,
  "isSuccessful": true,
  "requiresRuleReset": false,
  "ruleCount": 0
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|When `isSuccessful` is `false`, an admin-facing explanation of why the context definition isn’t a valid referral assignment context. For example, the context definition has no Referral node, or it isn’t active. This value is null when the save succeeds.|Big, 68.0|68.0|
|`isSuccessful`|Boolean|Indicates whether the context definition passed validation and was saved (`true`) or not (`false`).|Big, 68.0|68.0|
|`requiresRuleReset`|Boolean|Indicates whether the save is blocked because the context definition is incompatible with the current assignment rules and at least one rule exists (`true`) or not (`false`). A context definition is incompatible when it isn't the context definition that the current rules were created from, and it isn't in that context definition's base or extended lineage. To delete those rules and save the context definition, send the request again with `forceReset` set to `true`.|Big, 68.0|68.0|
|`ruleCount`|Integer|Number of current assignment rules that a force reset permanently deletes when `requiresRuleReset` is `true`. This value is `0` when `requiresRuleReset` is `false`.|Big, 68.0|68.0|
