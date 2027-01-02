---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e75cceda485b1b02ab7265edea8a6dbaa42ffb723235799520f6dd999e2c3b6
title: Insurance Policy Rollup (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-insurance-policy-rollup.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-policy-rollup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcd87e72a4140319664c114fc80dbbf4457c65001904476a2d8c614a4e93dbf7
products:
  - Insurance
---

# Insurance Policy Rollup (PATCH)

Calculate and rollup financial amounts, such as premiums, taxes, and fees for an insurance policy.

Use this API to aggregate premiums, taxes, and fees from child policy components, such as coverages or insured items, to the root policy level, ensuring that the totals accurately reflect the sum of all components.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/rollup
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx0000000001AAA/rollup
```

## Available Version

67.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`policyId`|String|ID of the insurance policy for which financial amounts are rolled up.|Required|

## Response Body for PATCH

[Insurance Policy Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-output.md)

