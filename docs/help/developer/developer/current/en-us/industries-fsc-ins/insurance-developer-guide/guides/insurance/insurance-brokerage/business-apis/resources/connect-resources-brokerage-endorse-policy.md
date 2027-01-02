---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0c1eef49c41676c3885938269888dfdd35b51473bc6703000572b08942fed7e
title: Endorse Policy (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-endorse-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-endorse-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 049a419ed9a097d63fc00851f70246df8996c6519d7a89815e66ba4c38b7a412
products:
  - Insurance
---

# Endorse Policy (POST, PATCH)

Create an endorsement policy draft or complete endorsing a policy by using the insurance policy ID.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/brokerage/policies/{policyId}/endorse
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/0YTxx0000000001GAA/endorse
```

## Available Version

67.0

## HTTP Methods

POST, PATCH

## Request Parameters for POST and PATCH

|Parameter Name|Type|Description|Required or Optional|
|--------------|----|-----------|--------------------|
|`policyId`|Id|ID of the insurance policy to endorse or create an endorsement draft for. The key prefix is `0YT`.|Required|

## Request Body for POST and PATCH

### JSON Example


```nolang
"fieldValueMap": {
    "EffectiveFromDate": "2026-06-01"
  }
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fieldValueMap`|Object|JSON object that contains key-value pairs to store details of insurance policy. The key must be the API name and is case sensitive.|Required|67.0|

## Response Body for POST

[Insurance Policy Draft Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-draft-output.md)

## Response Body for PATCH

[Insurance Policy Issue Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-issue-output.md)

