---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 231f995751bd9c8c3a81f5f189c2003a2970ee870338cfff5ea89caddad444fb
title: Insurance Policy Prorate (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-insurance-policy-prorate.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-policy-prorate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79f091486dce77bd8e074ad6a203d42b9fd2ae1749f03eba7c891a1f25db7d99
products:
  - Insurance
---

# Insurance Policy Prorate (PATCH)

Calculate and update prorated amounts, such as premiums, taxes, and fees, for an insurance policy.

Use this API during mid-term policy lifecycle events, such as cancellations or endorsements, to adjust premiums, taxes, and fees based on the effective date of the change.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/prorate
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx0000000001AAA/prorate
```

## Available Version

67.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`policyId`|String|ID of the insurance policy to be prorated.|Required|

## Response Body for PATCH

[Insurance Policy Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-output.md)

