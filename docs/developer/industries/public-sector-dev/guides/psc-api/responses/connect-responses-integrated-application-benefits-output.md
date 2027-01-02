---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cd2b2e92a7562f9b571992b307120df3049c5c482e16bdf23fe44ee905d5e39
title: Integrated Application Benefits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-integrated-application-benefits-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-integrated-application-benefits-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34467c9239163d1cb8c0198b5dc129a9f23d7077d5c6be4554aeefb444758b41
products:
  - Public Sector
---

# Integrated Application Benefits

Detailed representation of the benefits eligibility evaluation response.

## JSON Example


```nolang
{
  "benefits": [
    {
      "benefitDescription": "Federal nutrition assistance program providing monthly benefits to eligible low-income households to purchase food. Benefits are loaded onto an EBT card and can be used at authorized grocery stores and farmers markets to buy eligible food items.",
      "benefitId": "0jiSG0000005lMTYAY",
      "benefitName": "SNAP",
      "eligibilityStatus": "ELIGIBLE"
    },
    {
      "benefitDescription": "Government health insurance program providing comprehensive medical coverage for low-income individuals, families, pregnant women, elderly, and disabled persons. Covers doctor visits, hospital care, prescription drugs, and long-term care services with little to no cost to beneficiaries.",
      "benefitId": "0jiSG0000005mqPYAQ",
      "benefitName": "Medicaid",
      "eligibilityStatus": "ELIGIBLE"
    },
    {
      "benefitDescription": "Federal nutrition program providing supplemental foods, health care referrals, and nutrition education for low-income pregnant/breastfeeding women and children up to age 5. Offers specific healthy food packages and vouchers redeemable at authorized stores.",
      "benefitId": "0jiSG0000005mtdYAA",
      "benefitName": "WIC",
      "eligibilityStatus": "ELIGIBLE"
    },
    {
      "benefitDescription": "Federal cash assistance program providing temporary financial aid to low-income families with dependent children. Includes work requirements and time limits, offering monthly cash payments and supportive services to help families achieve self-sufficiency.",
      "benefitId": "0jiSG0000005ms1YAA",
      "benefitName": "TANF",
      "eligibilityStatus": "INSUFFICIENT_DATA"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefits`|[Integrated Application Benefits List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-integrated-application-benefits-list-output.md)|List of benefits with their eligibility status and evaluation results.|Big, 68.0|68.0|
|`errorMessage`|String|Contains error message if any occurred during benefits eligibility computation.|Big, 68.0|68.0|

**See Also**  


-   [Integrated Application Eligible Benefits (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/resources/connect-resources-integrated-application-eligible-benefits.md)

-   [Integrated Application Benefits List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-integrated-application-benefits-list-output.md)

