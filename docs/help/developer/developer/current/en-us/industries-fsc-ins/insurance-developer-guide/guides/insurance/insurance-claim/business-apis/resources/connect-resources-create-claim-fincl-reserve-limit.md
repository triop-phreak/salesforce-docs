---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 618c068f6f9d1a0565bd384f6b716df6fc419a0a69415734f0c3d8f07d78f053
title: Claim Financial Reserve Limit (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-create-claim-fincl-reserve-limit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-claim-fincl-reserve-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4aa8d04d201c54438216fadc4d26fc9df64486bc3fce45d9a1a7bc6bf8f4fd1a
products:
  - Insurance
---

# Claim Financial Reserve Limit (POST)

Create a setup-time claim financial reserve limit for an org or a product, for Loss or Expense.

## Resource


```nolang
/connect/insurance/claims/reserve-limits
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/reserve-limits
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST


[Claim Financial Reserve Limit Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-claim-fincl-reserve-limit-input.md)

## Response Body for POST

[Claim Financial Reserve Limit](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-claim-fincl-reserve-limit.md)

