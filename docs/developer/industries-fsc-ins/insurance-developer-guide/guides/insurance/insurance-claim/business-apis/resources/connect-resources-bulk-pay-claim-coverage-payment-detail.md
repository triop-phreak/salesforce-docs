---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d20257f7aa07b063215d18db76ec0343e7cbe9e079a8527c351b9a88ecd2df9
title: Bulk Pay Claim Coverage Payment Details (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-bulk-pay-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-bulk-pay-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6231baec64d29d964aa029fbceff8c3a0cea36cc6ae876f44632c6b61aa6fe2d
products:
  - Insurance
---

# Bulk Pay Claim Coverage Payment Details (POST)

Initiate asynchronous payment processing for claim coverage payment detail records in bulk. Specify the claim coverage payment detail IDs you want to process for payment, and the API validates access, enqueues work, and returns an identifier you can use to track the bulk job.

## Resource


```nolang
/connect/insurance/claims/coverages/payment-details/bulk-pay
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/coverages/payment-details/bulk-pay
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST


[Bulk Pay Claim Coverage Payment Details Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-bulk-pay-claim-cvr-payment-detail-input.md)

## Response Body for POST

[Bulk Pay Claim Coverage Payment Details Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-bulk-pay-claim-coverage-payment-detail.md)

