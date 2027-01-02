---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96a1b0bfdd35c80ac1f68992e57a8cc24a53cd5f7f35a1c3290fae65e0a9a985
title: Issue Insurance Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-issue-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-issue-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d2b7e2b9876da9078b1f6d0c77bafe03d5808ce0fa60bc614bf761fd85926bf
products:
  - Insurance
---

# Issue Insurance Policy (POST)

Use the context ID provided in the request body to generate a new insurance policy.

If you want to calculate billing during an insurance policy issuance process, specify `billingRecord` details in the API request, and make sure that Career Billing is enabled in your org.

## Resource


```nolang
/connect/insurance/policies
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Issue Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-issue-policy-input.md)

## Response Body for POST

[Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-policy-output.md)

