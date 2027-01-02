---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d86e162762779f56a72fb65555a20a173e686cc28131674050a5f0f2ca368780
title: Referral Assignment Rule Order Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-rule-order-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-rule-order-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b2ed5129255eb42c690b06a39be5474af3c8c9583506d1e3d1b8a1a3e662477
products:
  - Financial Services
---

# Referral Assignment Rule Order Item Input

One rule and its new sort order value in a reorder request.

## JSON Example


```nolang
{
  "apiName": "Assign_big_home_loans_to_UserB_1779624043348",
  "sortOrder": 1
}

```

## Properties

|Property Name|Type|Description|Required Or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the rule.|Required|67.0|
|`sortOrder`|Integer|New sort order for this rule. Valid values are from 1 through 999.|Required|67.0|

