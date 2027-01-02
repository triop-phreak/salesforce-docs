---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76d1eea7f842fedbad4752ae1475388ad2808cc2143fa797d7129d8bf6c0be30
title: Suspend Billing Object Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-suspend-billing-entity-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-suspend-billing-entity-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bb1eeb668e899eb1842a816843a6e22a506375f290a7b164e466dbd832aad85
products:
  - Revenue Cloud
---

# Suspend Billing Object Input

Input representation of the details such as the ID of the account or billing schedule group along with the effective dates. These details are used to suspend the billing operation.

## JSON Example


```nolang
{
    "referenceIds": 
    [
        {
            "referenceId": "001DU000001o2UwYAI",
            "suspendDate": "2024-11-27",
            "resumeDate": "2024-12-27"
        }
    ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`referenceId`|String|ID of the account or billing schedule group to suspend the billing operation for.|Required|63.0|
|`resumeDate`|String|Date until when the account or billing schedule group is suspended for billing.|Required|63.0|
|`suspendDate`|String|Date when the account or billing schedule group is suspended for billing.|Required|63.0|

