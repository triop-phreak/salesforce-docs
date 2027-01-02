---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6c449638cc14a71f9ff7af3388a08813de9be8ee23f21817fec2a7f17bca593
title: Bulk Reinstate Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-bulk-reinstate-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-bulk-reinstate-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 725617687d881b66712132f457a4b647e405690e9500d261585bffd2f9916257
products:
  - Insurance
---

# Bulk Reinstate Policy (POST)

Reinstate policies in bulk for the specified insurance policy IDs.

## Resource


```nolang
/connect/insurance/brokerage/policies/bulk-reinstate
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/bulk-reinstate
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Policy Bulk Field Map Input Representation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-bulk-field-map-input.md)

## Response Body for POST

[Insurance Policy Bulk Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-bulk-output.md)

