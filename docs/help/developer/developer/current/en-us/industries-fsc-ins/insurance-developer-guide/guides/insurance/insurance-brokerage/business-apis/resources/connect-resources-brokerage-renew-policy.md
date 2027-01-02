---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2df4cc09a6a323ee852a9b3f0d114962f6e5238b49063a9718dc6167b226ab4
title: Renew Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-renew-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-renew-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b26475eaee3b187b9bf2b9704c4af2c41dcf71d85338a6f2cbb8c94f5880886
products:
  - Insurance
---

# Renew Policy (POST)

Renew policy for the specified insurance policy ID.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/brokerage/policies/{policyId}/renew
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org. `{policyId}` is a placeholder.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/{policyId}/renew
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Policy Renew Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-renew-input.md)

## Response Body for POST

[Insurance Policy Process](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-process-output.md)

