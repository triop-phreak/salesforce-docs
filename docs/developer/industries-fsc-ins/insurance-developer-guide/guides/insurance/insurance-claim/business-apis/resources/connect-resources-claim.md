---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5eeb3192b46cc663ae886ffda9306f369ba53575343ee0bb680fd96ad0a8dcc
title: Claim (GET, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-claim.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-claim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d3669ad0ffcc835144c61d9385cfb2805f8d534b9f55978b896bcdd846f8a52
products:
  - Insurance
---

# Claim (GET, PATCH)

Get or update a claim record and its associated claim items and participants.

## Resource

`{claimId}` is a placeholder.


```nolang
/connect/claims/{claimId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/claims/0Zkxx000000001dEAA
```

## Available Version

65.0

## HTTP Methods

GET, PATCH

## Path Parameter for GET and PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim to get or update the details for.|Required|65.0|

## Response Body for GET

[Claim Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-claim-output.md)

## Request Body for PATCH

[Claim Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-claim-input.md)

## Response Body for PATCH

[Claim Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-create-claim-output.md)

