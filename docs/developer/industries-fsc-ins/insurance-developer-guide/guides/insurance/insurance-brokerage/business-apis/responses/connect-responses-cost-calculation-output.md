---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3d22b0a0bf069060c82b32dbfefbde63f89e69fe78cc8581f27ef7164b1f255
title: Cost Calculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-cost-calculation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-cost-calculation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c13a4b019654dc32d42f908c4b5a215954d9694454bb4577148bbdaf37825ff9
products:
  - Insurance
---

# Cost Calculation

Output representation details of the cost calculation.

## JSON Example

Here's a sample success response.


```nolang
{
  "isSuccess":true,
  "errors":[],
  "policy": {
    "id": "p111",
    "premiumAmountWithFrequency": {
      "Annually": "xxx.xx",
      "Monthly": "xxx.xxx",
      "Quarterly": "xx.xxx"
    },
    "premiumEqvAmountWithFrequency": {
      "Annually": "xx.xx",
      "Monthly": "xx.xx",
      "Quarterly": "xxx.xxx"
    },
    "feeAmountWithFrequency": {
      "Annually": "xx.xx",
      "Monthly": "xx.xx",
      "Quarterly": "xxx.xxx"
    },
    "coverages": [
      {
        "id": "pc111",
        "premiumAmountWithFrequency": {
          "Annually": "xxx.xx",
          "Monthly": "xxx.xxx",
          "Quarterly": "xx.xxx"
        },
        "premiumEqvAmountWithFrequency": {
          "Annually": "xx.xx",
          "Monthly": "xx.xx",
          "Quarterly": "xxx.xxx"
        },
        "feeAmountWithFrequency": {
          "Annually": "xx.xx",
          "Monthly": "xx.xx",
          "Quarterly": "xxx.xxx"
        },
        "ratePlans": [
          {
            "id": "rp11",
            "totalPremiumAmount": 350,
            "totalFeeAmount": "xyz",
            "totalPremiumEqvAmount": "xyz",
            "ratePlanLineItems": [
              {
                "id": "rpli111",
                "premiumAmount": 100
              },
              {
                "id": "rpli112",
                "premiumAmount": 150
              }
            ]
          },
          {
            "id": "rp12",
            "totalPremiumAmount": 580,
            "ratePlanLineItems": [
              {
                "id": "rpli121",
                "premiumAmount": 80
              },
              {
                "id": "rpli122",
                "premiumAmount": 200
              },
              {
                "id": "rpli123",
                "premiumAmount": 300
              }
            ]
          }
        ]
      }
    ]
  }
}
```

This request shows a sample error response.


```nolang
{
    "isSuccess":true,
    "errors" : [
        {
            "code":"INVALID_INPUT",
            "message": "Specify a valid ratePlanId."
        }
    ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.252.0.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors encountered during the processing of the API request.|Small, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful ( `true`) or not ( `false`). |Small, 63.0|63.0|
|`policy`|Map\<String, Object>|Map of policy and cost calculation details from `policy` to `ratePlanLineItems`.|Small, 63.0|63.0|

