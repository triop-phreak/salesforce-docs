---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 059c694e3e13783f9eabba25fe8a0e1ada1ed7d68cdd3c1b7a9b88dad1e5ac14
title: Insurance Member Rating
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-member-rating-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-member-rating-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd039b379f3aa8bff7478797981379337d72fa17485215c80c8d29d309d50fa5
products:
  - Insurance
---

# Insurance Member Rating

Output representation of the rating for individual members.

## JSON Example


```nolang
{
  "errors": [],
  "id": "c639a6ec-11d1-4c66-b997-3fff967f052d",
  "pricingResults": [
    {
      "errors": [],
      "memberId": "0r6DR0000002UmvYAE",
      "plans": [
        {
          "contributions": {
            "employeePremiumAmount": 51.04,
            "employerPremiumAmount": 5.67,
            "errors": []
          },
          "coverages": [
            {
              "contributions": {
                "employeePremiumAmount": 51.04,
                "employerPremiumAmount": 5.67,
                "errors": [],
                "groupClassContributionId": "0rFDR00000002DM2AY"
              },
              "coverageId": "0rgDR0000001iVPYAY",
              "errors": [],
              "proratedRates": {
                "data": {
                  "NetUnitPrice": 56.71,
                  "NetTotalPrice": 56.71,
                  "StandardQLITaxAmount": 0
                }
              },
              "rates": {
                "data": {
                  "NetUnitPrice": 112.5,
                  "NetTotalPrice": 112.5,
                  "StandardQLITaxAmount": 0
                }
              }
            }
          ],
          "errors": [],
          "id": "0rgDR0000001iVLYAY",
          "proratedRates": {
            "data": {
              "NetUnitPrice": 56.71,
              "NetTotalPrice": 56.71,
              "StandardQLITaxAmount": 0
            }
          },
          "rates": {
            "data": {
              "NetUnitPrice": 112.5,
              "NetTotalPrice": 112.5,
              "StandardQLITaxAmount": 0
            }
          }
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|Error details.|Small, 65.0|65.0|
|`id`|String|Unique ID that's generated during the member rating transaction.|Small, 65.0|65.0|
|`pricingResults`|[Insurance Member Rating Details[]](connect-responses-insurance-member-rating-details-output.md)|Details of pricing results for a member's rating calculation.|Small, 65.0|65.0|

