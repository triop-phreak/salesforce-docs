---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c7b65574ff1e008cd3553df2d103163704f29d9e059368cd1502b4908d56f06
title: Claim Coverage (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-create-claim-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-create-claim-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 322458b9e1e716cea103e6db2623d8f37324bd71ada3b53dee1f468b76b44f99
products:
  - Insurance
---

# Claim Coverage (POST)

Create a claim coverage record for the specified claim.

## Resource

`{claimId}` is a placeholder.


```nolang
/connect/claims/{claimId}/coverages
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/claims/0Zkxx000000001dEAA/coverages
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim to create the coverages for.|Required|65.0|

## Request Body for POST


[Claim Coverage Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-create-claim-coverage-input.md)

## Response Body for POST

[Claim Coverage](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-claim-coverage.md)

