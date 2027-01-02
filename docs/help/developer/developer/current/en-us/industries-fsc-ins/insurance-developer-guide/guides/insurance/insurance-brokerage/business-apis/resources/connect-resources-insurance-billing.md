---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 316334bafd934b0aa813fbbd4d9100b6546dd9aff248d6d483a72821b745516d
title: Insurance Billing Schedules (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-insurance-billing.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-billing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7f74cde883ec1b5524dbb80b513ba9a3e29bd1aad1dcaf30eb01d6fc6ae2c53
products:
  - Insurance
---

# Insurance Billing Schedules (POST)

Create billing schedules from insurance policy transactions to generate financial records for policy lifecycle events.

This API automates the creation of billing schedules and invoices for key policy events, including Issuance, Endorsement, Cancellation, and Renewal. The service supports complex scenarios such as out-of-sequence endorsements and cancellations by calculating transient transactions to ensure accurate net billing.

## Resource


```nolang
/connect/insurance/billing/billing-schedules
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/billing/billing-schedules
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST


[Insurance Billing Schedules Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-billing-input.md)

## Response Body for POST

[Insurance Billing Schedules Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-insurance-billing-output.md)

