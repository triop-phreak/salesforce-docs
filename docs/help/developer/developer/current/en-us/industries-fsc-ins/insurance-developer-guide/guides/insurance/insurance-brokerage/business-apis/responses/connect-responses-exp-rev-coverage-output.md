---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00641d033c8bfa707e7c30436be48af6f69f439e1d99dfcb06b6f4ec2b0bd023
title: Expected Revenue Coverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-exp-rev-coverage-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-exp-rev-coverage-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 894b0431e0a1badb254ec50977bad1c41036a6d3a0cde57c780e4fd7af9e9504
products:
  - Insurance
---

# Expected Revenue Coverage

Output representation details of the coverage and associated expected revenue.

## JSON Example

This example shows a sample success response.


```nolang

    "coverages": [
      {
        "id": "pc111",
        "amountWithFrequency": {
          "annually": 1000.3,
          "monthly": 100.03,
          "quarterly": 300.09
        },
        "ratePlans": [
          {
            "id": "rp11",
            "totalPremiumAmount": 350,
            "totalFeeAmount": 200,
            "totalPremiumEqvAmount": 100,
            "expectedRevenueAmount": 45,
            "ratePlanCommissions": [
              {
                "id": "rpc111",
                "premiumPercent": 100,
                "type": "FlatPercentOfPremium"
              }
            ]
          },
          {
            "id": "rp12",
            "totalPremiumAmount": 350,
            "totalFeeAmount": 200,
            "totalPremiumEqvAmount": 100,
            "expectedRevenueAmount": 45,
            "ratePlanCommissions": [
              {
                "id": "rpc111",
                "premiumPercent": null,
                "type": "GradedPercent",
                "amountStartRange": 0,
                "amountEndRange": 1000
              },
              {
                "id": "rpc112",
                "premiumPercent": null,
                "type": "GradedPercent",
                "amountStartRange": 1001,
                "amountEndRange": 10000
              },
            ]
          }
        ]
      }
    ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`amountWith​Frequency`|[Amount With Frequency](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-amount-with-frequency-output.md)[]|Expected revenue amount with frequency.|Small, 63.0|63.0|
|`id`|String|ID of the coverage associated with the policy for which the expected revenue is calculated.|Small, 63.0|63.0|
|`ratePlans`|[Rate Plan](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rate-plan-output.md)[]|Details of the rate plans associated with the policy or through coverages.|Small, 63.0|63.0|

