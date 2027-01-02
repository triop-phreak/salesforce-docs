---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e69ad90a4ffb1a1d4a49f421e07b9e53bc5c73e90d0ae0ef19d9639eac795e9
title: Multi-Root Policy Endorsement (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-insurance-multi-root-endorsement-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-multi-root-endorsement-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe3e4c3d7a445fcac270d63965f2bf6fd08416d4503aa3995aecb9fa5837472a
products:
  - Insurance
---

# Multi-Root Policy Endorsement (POST)

Asynchronously endorse a multi-root insurance policy along with its child policies.

If you want to calculate billing during multi-root insurance policy endorsement, specify `billingRecord` details in the API request, and make sure that Career Billing is enabled in your org.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/multi-root/endorse
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx00000000WHGAY/multi-root/endorse
```

## Available Version

66.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`policyId`|String|ID of the policy that must be endorsed along with its associated child policies.|Required|66.0|

## Request Body for POST


[Endorse Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-endorse-policy-input.md)

## Response Body for POST

[Multi-Root Policy Asynchronous Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-policy-async.md)

