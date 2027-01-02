---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91cff0f0b16af9688f978c16dde13a6b875320bff9b4eba94aa829c4cd29b372
title: Insurance Plan Rating
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-plan-rating-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-plan-rating-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a46bdd37e3db119a1fcf4ac76895d89b40cb828dda501910ab470f4b1d025910
products:
  - Insurance
---

# Insurance Plan Rating

Output representation of an individual plan's pricing result.

## JSON Example


```nolang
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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contributions`|[Insurance Contribution](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-contribution-output.md)|Contribution details for the plan, if applicable.|Small, 65.0|65.0|
|`coverages`|[Insurance Coverage Rating[]](connect-responses-insurance-coverage-rating-output.md)|Coverage details for the insurance plan.|Small, 65.0|65.0|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|Error details.|Small, 65.0|65.0|
|`id`|String|ID of the plan for which the rating is calculated.|Small, 65.0|65.0|
|`rates`|[Insurance Object Map](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-object-map-output.md)|Rate details for each plan.|Small, 65.0|65.0|
|`proratedRates`|[Insurance Object Map](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-object-map-output.md)|Prorated rates for the specified plan.|Small, 65.0|65.0|

