---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ccdf4639fc6c1e38b747f5992edd2fd0f153b67c2edc5a644e4e4108598a634
title: Rate Plan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-rate-plan-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rate-plan-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cae4cbd90cad359476aa6b9f23c0bfbeecc9e2167e3cf047716840d19d4afd6a
products:
  - Insurance
---

# Rate Plan

Output representation of the details of the rate plans associated directly with the policy or through coverages.

## JSON Example

This example shows a sample success response.


```nolang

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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`expectedRevenue​Amount`|Double|Expected revenue amount for the specified policy.|Small, 63.0|63.0|
|`id`|String|ID of the rate plan.|Small, 63.0|63.0|
|`ratePlan​Commissions`|[Rate Plan Commission](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rate-plan-commission-output.md)[]|Details of the rate plan commissions.|Small, 63.0|63.0|
|`totalFee​Amount`|Double|Total fee amount that's calculated for rate plan and then rolled up to policy.|Small, 63.0|63.0|
|`totalPremium​Amount`|Double|Total premium amount that's calculated for rate plan and then rolled up to policy.|Small, 63.0|63.0|
|`totalPremium​EqvAmount`|Double|Total premium equivalent amount that's calculated for rate plan and then rolled up to policy.|Small, 63.0|63.0|

