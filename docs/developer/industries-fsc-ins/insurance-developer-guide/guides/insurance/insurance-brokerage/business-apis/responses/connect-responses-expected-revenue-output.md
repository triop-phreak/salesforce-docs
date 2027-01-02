---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9c3112032cf778b46875eef229b862c0a0380e29130238c5891b0cf42dc190f
title: Expected Revenue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-expected-revenue-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-expected-revenue-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbd4cbc34f866e47494b66ab2b024a534e7de0ec67562d5d60822382b2177fdd
products:
  - Insurance
---

# Expected Revenue

Output representation of the details of the expected revenue.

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

This example shows a sample error response.


```nolang
{
    "isSuccess":false,
    "errors" : [
        {
            "code":INVALID_INPUT,
            "message": "Specify a valid ratePlanId."
        }
    ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)[]|List of errors encountered during the processing of the API request.|Small, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 63.0|63.0|
|`policy`|[Expected Revenue Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-exp-rev-policy-output.md)[]|Map of the policy and expected revenue calculation details.|Small, 63.0|63.0|

