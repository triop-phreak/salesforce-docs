---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e56ee59a5c9914910c8120130a3aacf17aa2876c987f895e9edadb12f067b7fd
title: Bulk Issue Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-bulk-issue-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-bulk-issue-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7d0abf904b00e3592b4ca7133d408d1f80b0e185860e97b37eb74879a209ddf
products:
  - Insurance
---

# Bulk Issue Policy (POST)

Issue policies in bulk for the specified insurance policy IDs.

## Resource


```nolang
/connect/insurance/brokerage/policies/bulk-issue
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/bulk-issue
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Policy Bulk Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-bulk-input.md)

## Response Body for POST

[Insurance Policy Bulk Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-bulk-output.md)

