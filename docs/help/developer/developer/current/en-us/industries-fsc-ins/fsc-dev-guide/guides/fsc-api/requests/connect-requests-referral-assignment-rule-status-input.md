---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a400a35996e4edf6f6f17de11937d53d12b1afd1c3a75f0124b7c8d31acefe7
title: Referral Assignment Rule Status Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-rule-status-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-rule-status-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f70be2184ea99a686cb2057fb6433e120ccccd51a0fe932b4d22b1fca3ab056
products:
  - Financial Services
---

# Referral Assignment Rule Status Update Input

The request payload used to activate or deactivate a referral assignment rule.

## JSON Example


```nolang
{
  "status": "Active"
}

```

## Properties

|Property Name|Type|Description|Required Or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`status`|String|Status of the assignment rule to update. Valid values are:<ul><li>`Active`</li><li>`Inactive`</li></ul>You can activate a draft or inactive rule, and you can deactivate a draft or active rule.|Required|67.0|

