---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a0ae46b4e7701426a7a192bf614ca8b901588213555e153d5278c23330a37b8
title: Suspend Billing Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-suspend-billing-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-suspend-billing-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b90cd24e1eae3b8f070e365fb36d9ef3ad9693c23172a05908e21f7e56c5605
products:
  - Revenue Cloud
---

# Suspend Billing Input

Input representation of the details of the request to suspend the billing operation for an account or a billing schedule group.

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
|`referenceIds`|[Suspend Billing Object Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-suspend-billing-entity-input.md)[]|Input representation of the account or billing schedule group IDs to suspend the billing operation for.|Required|63.0|

