---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3327d149ffebedfa6ef67ec0c45883a802334c0206ad9623a307f306821a0066
title: Expected Revenue Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-expected-revenue-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-expected-revenue-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff2e1717e13aa1a5b9b225dfa7143f7a6273054a6189bef06f6b8983459b4092
products:
  - Insurance
---

# Expected Revenue Input

Input representation of the request to calculate expected brokerage revenue.

## JSON Example


```nolang
{
  "expressionSetName": "expressionSetName",
  "ratePlanCommissions": [
    {
      "Name": "RPC-1",
      "Type": "GradedPercent",
      "amountStartRange": 0,
      "amountEndRange": 1000
    },
    {
      "Name": "RPC-1",
      "Type": "GradedPercent",
      "amountStartRange": 1001,
      "amountEndRange": 100000
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`expressionSetName`|String|Name of expression set to be used for expected revenue calculation. If unspecified, a value from the `InsPolicyManagementConfig` setup object is taken.|Optional|63.0|
|`ratePlanCommissions`|List|List of rate plan commissions to be used for expected revenue calculation. This is a valid input only when `businessSObjectType` is `InsuranceRatePlan`.|Optional|63.0|

