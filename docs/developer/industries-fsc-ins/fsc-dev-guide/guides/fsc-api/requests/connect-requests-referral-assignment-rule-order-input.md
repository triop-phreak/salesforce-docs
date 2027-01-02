---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8203729aaeec3ac470ec8aaa36dc10590dc55307c2052142b35898a03bbe218d
title: Referral Assignment Rule Order Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-assignment-rule-order-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-rule-order-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70297993a54ae6c52f38e6fbde38b77db8d41c441052d39c34f40df3e7fe273b
products:
  - Financial Services
---

# Referral Assignment Rule Order Input

The request payload used to update the evaluation order of referral assignment rules.

## JSON Example


```nolang
{
  "rules": [
    {
      "apiName": "Assign_big_home_loans_to_UserB_1779624043348",
      "sortOrder": 1
    },
    {
      "apiName": "Assign_mortgage_west_to_MortgageQueue_1779624043349",
      "sortOrder": 2
    },
    {
      "apiName": "Assign_small_savings_to_SavingsQueue_1779624043350",
      "sortOrder": 3
    }
  ]
}

```

## Properties

|Property Name|Type|Description|Required Or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`rules`|[Referral Assignment Rule Order Item Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-assignment-rule-order-item-input.md)[]|List of rules and their new sort order values. Minimum is 1 item.|Required|67.0|

