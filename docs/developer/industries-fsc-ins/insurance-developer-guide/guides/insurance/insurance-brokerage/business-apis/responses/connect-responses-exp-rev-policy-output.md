---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2f7788cb5877f9e744a4f7b813c5a0bdf748466c09177eed6db50f937c8a298
title: Expected Revenue Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-exp-rev-policy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-exp-rev-policy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 734107a4872f5f9968d79e80c2938bda1bff7124424c5eaed6d94acaaf9cd507
products:
  - Insurance
---

# Expected Revenue Policy

Output representation of the associated expected revenue details for a policy, such as coverages and rate plans.

## JSON Example

This example shows a sample success response.


```nolang
{
  "policy": {
    "id": "p111",
    "amountWithFrequency": {
      "annually": 1000.3,
      "monthly": 100.03,
      "quarterly": 300.09
    },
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
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`amountWithFrequency`|[Amount With Frequency](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-amount-with-frequency-output.md)[]|Expected revenue amount with frequency.|Small, 63.0|63.0|
|`coverages`|[Expected Rev Coverage](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-exp-rev-coverage-output.md)[]|Details of policy coverages, such as associated rate plans.|Small, 63.0|63.0|
|`id`|String|ID of the policy for which expected revenue is calculated.|Small, 63.0|63.0|
|`ratePlans`|[Rate Plan](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rate-plan-output.md)[]|Details of rate plans.|Small, 63.0|63.0|

