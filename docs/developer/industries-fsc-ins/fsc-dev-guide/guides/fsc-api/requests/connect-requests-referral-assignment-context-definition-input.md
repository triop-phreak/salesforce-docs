---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bac3c3962e21839626cb9395e038b75ab895b71b2e2923f4e1d14871871e859a
title: Referral Assignment Rules Context Definition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-context-definition-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-context-definition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 285f50071f6de871d7fc5630a44fbe856c4db58db103450ba1a39f2ac3337bc3
products:
  - Financial Services
---

# Referral Assignment Rules Context Definition Input

Input representation to validate and save the context definition for referral assignment rules.

## JSON Example


```nolang
{
  "contextDefinitionId": "0jY0x0000000001EAA",
  "forceReset": false
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextDefinitionId`|String|ID of the context definition to use for referral assignment. The context definition must be active and contain a Referral node.|Required|68.0|
|`forceReset`|Boolean|Indicates whether to save an incompatible context definition (`true`) by deleting the existing assignment rules, including the shared rule library, ruleset, and authored rules, or not (`false`). The default value is `false`. If set to `false`, and switching the context definition is incompatible with the existing assignment rule, the API doesn't save the context definition and `requiresRuleReset` is set to `true`.|Optional|68.0|