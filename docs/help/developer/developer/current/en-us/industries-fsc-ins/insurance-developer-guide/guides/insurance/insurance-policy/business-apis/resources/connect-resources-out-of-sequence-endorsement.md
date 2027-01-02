---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b9fc1d3229ffc232f5901733ef5a2e25b863b49b2124c11bf328b79d644fa76
title: Out-of-Sequence Endorse Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-out-of-sequence-endorsement.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-out-of-sequence-endorsement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a8c7017a94973884f6881027c75559e7cc0add54e977f4cfdf1fd7056afc239
products:
  - Insurance
---

# Out-of-Sequence Endorse Policy (POST)

Create an out-of-sequence endorsement for an insurance policy.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/out-of-sequence-endorsement
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx0000000001GAA/out-of-sequence-endorsement
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`policyId`|String|ID of the insurance policy to create the out-of-sequence endorsement for.|Required|65.0|

## Request Body for POST


[Out-of-Sequence Endorse Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-out-of-sequence-endorse-policy-input.md)

## Response Body for POST

[Out-Of-Sequence Endorse Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-out-of-sequence-endorse-policy.md)

