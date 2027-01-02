---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62f3f00c355684f525d309c5aec21fe4bf836286e1b97bc89e4ade9860d64c18
title: Cancel Policy (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-cancel-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-cancel-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 719bcaf691fc88f3d2abb4b7422122fba39a323bf1eeb6fad0182989a40f5d0d
products:
  - Insurance
---

# Cancel Policy (PATCH)

Cancel an insurance policy.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/brokerage/policies/{policyId}/cancel
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/0YTxx0000000001GAA/cancel
```

## Available Version

67.0

## HTTP Methods

PATCH

## Request Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`policyId`|Id|ID of the insurance policy to cancel. The key prefix is `0YT`.|Required|

## Request Body for PATCH


[Insurance Policy Cancellation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-cancellation-input.md)

## Response Body for PATCH

[Insurance Policy Cancellation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-cancellation-output.md)

