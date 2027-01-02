---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f95140501da2f785954b23409730333201752d3e1808a823e6e713aa3840278
title: Bulk Cancel Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-bulk-cancel-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-bulk-cancel-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc4c1e6cbb4f4783d001a6364ffa9fc66373e09866c210ce0d24b50608575f03
products:
  - Insurance
---

# Bulk Cancel Policy (POST)

Cancel policies in bulk for the specified insurance policy IDs.

## Resource


```nolang
/connect/insurance/brokerage/policies/bulk-cancel
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/bulk-cancel
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Policy Bulk Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-bulk-input.md)

## Response Body for POST

[Insurance Policy Bulk](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-bulk-output.md)

