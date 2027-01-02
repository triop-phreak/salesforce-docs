---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01a5d1ff129c563eb07b04658f1d80f56ebe00c0232588e6b2dfaa170482e6e9
title: Verify Policy Coverage (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-verify-policy-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-verify-policy-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aea6006dd98e6d75b1f08efbed9b1d48ded1276dd31ef52a89abb199ec527fc6
products:
  - Insurance
---

# Verify Policy Coverage (POST)

Verify the applicability of a policy coverage for a specified loss date under an insurance policy, so that only eligible coverages are processed for claims.

## Resource

`{policyId}` and `{coverageId}` are placeholders.


```nolang
/connect/insurance/policies/{policyId}/coverages/{coverageId}/verify
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTx0000000001qEAA/coverages/0cYx0000000002fEAA/verify
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`policyId`|String|ID of the insurance policy that the coverage belongs to.|Required|65.0|
|`coverageId`|String|ID of the coverage within the insurance policy to verify the details for.|Required|65.0|

## Request Body for POST


[Verify Policy Coverage Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-verify-policy-coverage-input.md)

## Response Body for POST

[Verify Policy Coverage](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-verify-policy-coverage.md)

