---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa7ee30460052ce316f6ecf65d909d66812f1076e5acbe7d779d4be7b7732576
title: Issue Policy (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-issue-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-issue-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee11ed3d85085fc760ff275ee543ff89623fc5bc38297735d723bf943c29ad19
products:
  - Insurance
---

# Issue Policy (PATCH)

Issue a policy using the policy ID.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/brokerage/policies/{policyId}/issue
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/0YTxx0000000001GAA/issue
```

## Available Version

67.0

## HTTP Methods

PATCH

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`policyId`|Id|ID of the insurance policy to issue. The key prefix is `0YT`.|Required|

## Response Body for PATCH

[Insurance Policy Issue Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-issue-output.md)

