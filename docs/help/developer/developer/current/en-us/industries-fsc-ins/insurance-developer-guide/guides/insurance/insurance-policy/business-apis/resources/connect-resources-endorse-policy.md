---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e1ae83a853ffc9fbc21a7542f5f05e8e9d37c97518bdfb4ca4b256e777d6f3d
title: Endorse Insurance Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-endorse-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-endorse-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 309888cf8e03f6a921abe1639e0d92b69695ae8133c537fbf84f2decdbb4252c
products:
  - Insurance
---

# Endorse Insurance Policy (POST)

Endorse the latest version of the insurance policy based on the context ID and effective date. You can also include other optional fields and additional details in the request body.

If you want to calculate billing during insurance policy endorsement process, specify `billingRecord` details in the API request, and make sure that Career Billing is enabled in your org.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/policies/{policyId}/endorse
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/policies/0YTxx00000000WHGAY/endorse
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST


[Endorse Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-endorse-policy-input.md)

## Response Body for POST

[Policy](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-policy-output.md)

