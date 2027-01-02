---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8032bbc679c330c56eb9fadd45c00259dc07a986ac5a833798be03aa2ce1133
title: Resume Billing Object Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-resume-billing-entity-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-resume-billing-entity-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19eab98937c825f2b9c93199857f8547ea8910d80df8fc101ccfa049ce05fef1
products:
  - Revenue Cloud
---

# Resume Billing Object Input

Input representation of the details such as the ID of the account or billing schedule group along with the effective date. These details are used to start the billing operation.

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
|`referenceId`|String|ID of the account or billing schedule group to resume the billing operation for.|Required|63.0|
|`resumeDate`|String|Date when the billing operation is resumed. If a date isn’t specified, the default value is today’s date. The billing operation starts immediately and any future suspension dates aren’t applicable.|Required|63.0|

