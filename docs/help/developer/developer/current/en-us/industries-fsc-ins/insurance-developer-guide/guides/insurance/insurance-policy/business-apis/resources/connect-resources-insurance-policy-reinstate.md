---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f55022b3db932855824b6be8103f5f4bc96c9508f70abdb46aa02a9c70bec27a
title: Reinstate Insurance Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-insurance-policy-reinstate.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-policy-reinstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 816d447e986ff4f36c71211d8b0109cf30fe5120d3a27386ee0a4bec63d6a067
products:
  - Insurance
---

# Reinstate Insurance Policy (POST)

Reinstate a previously canceled insurance policy.

If you want to calculate billing during insurance policy reinstatement, specify `billingRecord` details in the API request, and make sure that Career Billing is enabled in your org.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/reinstate
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx0000004CdeFGH/reinstate
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`policyId`|String|ID of the insurance policy to be reinstated.|Required|65.0|

## Request Body for POST


[Reinstate Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-reinstate-policy-input.md)

## Response Body for POST

[Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-policy-output.md)

