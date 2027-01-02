---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca7399f45c02d7bcf7eeeb9663f3853c9f48206ba10d43f18026447867a803be
title: Claims Submit (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-claims-submit.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-claims-submit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb00522d0cf8eaaef182e22dab48457b880c09bcb921a119466923d4bf3f7c51
products:
  - Public Sector
---

# Claims Submit (POST)

Use this resource to generate payment requests and payment request lines from claims.

## Resource


```nolang
/connect/outbound-payments/claims/action/submit-claims
```

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

[Claims Submit Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-claims-submit-input.md)

## Response Body for POST

[Claims Submit Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-claims-submit.md)

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`submitClaimsData `|Object|The data required to generate payment requests and payment request lines from claims.|Required|68.0|

### Properties

|ITEM|LIMIT|
|----|-----|
|Maximum Number of Payment Requests per Claim|`10`|
|Maximum Number of Payment Request Lines Associated with a Single Outbound Payments Payment Request Within a Claim|`100`|
|Maximum Number of Outbound Payments Payment Requests Created in a Single Bulk Create Request|`1000`|
|Maximum Number of Payment Request Lines Associated with a Single Outbound Payments Payment Request|`100`|
|Maximum Number of Outbound Payments Payment Request Lines Created in a Single Bulk Create Request|`5000`|
|Maximum Combined Number of Outbound Payments Payment Request and Payment Request Line Records Created in a Single Bulk Create Request|`6000`|

