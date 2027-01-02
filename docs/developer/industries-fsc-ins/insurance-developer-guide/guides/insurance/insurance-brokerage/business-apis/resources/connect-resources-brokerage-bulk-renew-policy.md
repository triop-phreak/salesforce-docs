---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4825a79dbfab64181563e160b81f6fc85d7e8b64261be92654935a170445bf4f
title: Bulk Renew Policy (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-brokerage-bulk-renew-policy.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-brokerage-bulk-renew-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d1192153a19e140376ff7b3d3138084fda91da882827b0610fd7060dfb7f984
products:
  - Insurance
---

# Bulk Renew Policy (POST)

Renew policies in bulk for the specified insurance policy IDs.

## Resource


```nolang
/connect/insurance/brokerage/policies/bulk-renew
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/bulk-renew
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Policy Bulk Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-policy-bulk-input.md)

## Response Body for POST

[Insurance Policy Bulk](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-policy-bulk-output.md)

