---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dfe18a0cd12df70a7b88ab68b91826c6883aa4dae24e5d2945acd380e41e2b8
title: Import External Insurance Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/resources/connect-resources-external-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-external-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e490fa845fa73e62280b44c3542d399e4587c79f313d8b7cfb0c6fce79f05d28
products:
  - Insurance
---

# Import External Insurance Policy (POST)

Create an insurance policy, along with its related assets, participants, coverages, and attributes, by importing policy details from an external Policy Administration System (PAS).

This API imports policy data from an external insurance system into Salesforce and creates a local representation of the policy for claims processing, without migrating the policy to Salesforce Digital Insurance.

## Resource


```nolang
/connect/insurance/policies/external
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org. Replace XX.X with the latest API version.


```nolang
https://{yourInstance}.salesforce.com/services/data/v{XX.X}/connect/insurance/policies/external
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[External Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-external-policy-input.md)

## Response Body for POST

[Import External Policy Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-external-policy.md)

