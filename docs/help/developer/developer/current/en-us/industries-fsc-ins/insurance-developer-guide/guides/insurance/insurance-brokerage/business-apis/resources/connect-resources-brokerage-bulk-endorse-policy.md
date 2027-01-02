---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d201c36fa856cda0542fd588aeb41075e0c53a957f0c3b146d47711fadd552
title: Bulk Endorse Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-bulk-endorse-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-bulk-endorse-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f4b9be51ddf28e16ab78b03cef3eb48d7a210479ce4a1c4f9f8cbec01b57f5a
products:
  - Insurance
---

# Bulk Endorse Policy (POST)

Endorse policies in bulk for the specified insurance policy IDs.

## Resource


```nolang
/connect/insurance/brokerage/policies/bulk-endorse
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/bulk-endorse
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Policy Bulk Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-bulk-input.md)

## Response Body for POST

[Insurance Policy Bulk Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-bulk-output.md)

