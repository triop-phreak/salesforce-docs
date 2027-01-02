---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 917f42c0e171f62f435b993ad4ba691fb9e18b001de7a0c4b5b54cbd82ee3efb
title: Multi-Root Policy Issuance (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-multi-root-issue-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-multi-root-issue-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e6d31378ddc4cedc734c5ea5d8694791bace333561920cef2911a675c115e01
products:
  - Insurance
---

# Multi-Root Policy Issuance (POST)

Asynchronoulsy create a multi-root insurance policy along with its child policies. A multi-root policy includes multiple child policies of different product types under a single parent policy.

If you want to calculate billing during multi-root insurance policy issuance process, specify `billingRecord` details in the API request, and make sure that Career Billing is enabled in your org.

## Resource


```nolang
/connect/insurance/policies/multi-root
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/multi-root
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST


[Issue Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-issue-policy-input.md)

## Response Body for POST

[Multi-Root Policy Asynchronous Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-policy-async.md)

