---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22596e16f3401eedb21dd189557fd9799ed91264c84d407068c9dbd1c6df2f53
title: Resume Billing Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-resume-billing-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-resume-billing-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 593d8d0221ee2ed4b2313484026b1fa679d43ae88479147c7c3f6c5bfbe8d4f8
products:
  - Revenue Cloud
---

# Resume Billing Input

Input representation of the details of the request to resume the billing operation for an account or a billing schedule group.

## JSON Example


```nolang
{
    "referenceIds":
    [
        {
          "referenceId": "001DU000001o2UwYAI",
          "resumeDate": "2024-11-27"
        }
    ]
 
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`referenceIds`|[Resume Billing Object Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-resume-billing-entity-input.md)[]|Input representation of the account or billing schedule group IDs to resume the billing operation for.|Required|63.0|

