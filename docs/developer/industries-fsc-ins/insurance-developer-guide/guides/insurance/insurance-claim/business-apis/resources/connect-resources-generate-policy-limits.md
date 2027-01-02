---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96ac753c377e867d165daf6a05c71398e209caaa8cd561674eda33301e35db93
title: Policy Limits (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-generate-policy-limits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-generate-policy-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f16b4d005c82ed3ab40a82032d8b426221d9804107fdd51fa64aa5a045219512
products:
  - Insurance
---

# Policy Limits (POST)

Create insurance policy limit records for the specified policy based on its defined product attributes and coverages.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/generate-limits
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTx0000000001qEAA/generate-limits
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`policyId`|String|ID of the insurance policy for which the insurance policy limit records must be created.|Required|65.0|

## Request Body for POST


[Generate Policy Limits Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-create-policy-limits-input.md)

## Response Body for POST

[Generate Policy Limits Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-create-policy-limits.md)

