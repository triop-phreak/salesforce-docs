---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24f7b643e7ce72b7c3cc1895de8afa729463e85f55d37591d969f334f8b525bf
title: Renew Insurance Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-renew-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-renew-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 392abe3b7acc072d12420d7ab53a69bf640ac02d5928660ee6eec6c485e51c6e
products:
  - Insurance
---

# Renew Insurance Policy (POST)

Use the context ID of an existing policy to renew the policy. Modify the renewal date and also add optional fields and additional information in the request body.

If you want to calculate billing during an insurance policy renewal process, specify `billingRecord` details in the API request, and make sure that Career Billing is enabled in your org.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/renew
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx00000000WHGAY/renew
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Renew Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-renew-policy-input.md)

## Response Body for POST

[Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-policy-output.md)

