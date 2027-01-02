---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af0aa8327e027ef563789a5b59c69db2777a6dfa6ab2a6cffcb376a879bca5ec
title: Reinstate Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-reinstate-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-reinstate-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1331c772d8cc88e943f4c234e2dffab840127a8626b9bc765fbec6c3c5a8099c
products:
  - Insurance
---

# Reinstate Policy (POST)

Reinstate a canceled policy for the specified insurance policy ID.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/brokerage/policies/{policyId}/reinstate
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/0YTxx0000000001GAA/reinstate
```

## Available Version

67.0

## HTTP Methods

POST

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`policyId`|Id|ID of the canceled insurance policy to reinstate. The key prefix is `0YT`.|Required|

## Request Body for POST


[Insurance Policy Reinstatement Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-reinstatement-input.md)

## Response Body for POST

[Insurance Policy Reinstatement Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-reinstatement-output.md)

