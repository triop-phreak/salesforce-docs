---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf9e319585e1f904f587956e9065be3ecc6f37dd44ac05e53bc9da5179758d43
title: Insurance Member Rating Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-member-rating-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-member-rating-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d5d8ddaf88a3c0282712dacfbaec7bb62457e5fc82d6706c6142504dc61ab74
products:
  - Insurance
---

# Insurance Member Rating Details

Output representation of an individual member's rating results.

## JSON Example


```nolang
{
  "memberId": "0r6PrimaryMemberId",
  "plans": [
    {
      "id": "0kfMedicalPlanId01",
      "rates": {
        "data": {
          "total": 350
        }
      },
      "proratedRates": {
        "data": {
          "total": 350
        }
      },
      "contributions": {
        "employeePremiumAmount": 100,
        "employerPremiumAmount": 250,
        "groupClassContributionId": "gcc-001-a",
        "errors": []
      },
      "coverages": [
        {
          "coverageId": "cov-hosp-01",
          "rates": {
            "data": {
              "total": 350
            }
          },
          "proratedRates": {
            "data": {
              "total": 350
            }
          },
          "contributions": {
            "employeePremiumAmount": 100,
            "employerPremiumAmount": 250,
            "groupClassContributionId": "gcc-001-a",
            "errors": []
          }
        }
      ],
      "errors": []
    }
  ],
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|Error details.|Small, 65.0|65.0|
|`memberId`|String|ID of the member whose rating is calculated.|Small, 65.0|65.0|
|`plans`|[Insurance Plan Rating[]](connect-responses-insurance-plan-rating-output.md)|Rating details for the plan.|Small, 65.0|65.0|

