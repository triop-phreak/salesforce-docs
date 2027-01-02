---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 730c18267b14b248a4b7e00fc20e840dc8af545f6a3c12b4c2ae9f68db938411
title: Claim Coverage (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-update-claim-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-update-claim-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68d974c202deda3032069911e725da970f3be553a891dc55a2410a4341cb236c
products:
  - Insurance
---

# Claim Coverage (PATCH)

Update a specific claim coverage record.

## Resource

`{claimId}` and `{coverageId}` are placeholders.


```nolang
/connect/claims/{claimId}/coverages/{coverageId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/claims/0Zkxx000000001dEAA/coverages/0kPxx000000002fEAA
```

## Available Version

65.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim to update the coverage for.|Required|65.0|
|`coverageId`|String|ID of the coverage within the claim that must be updated.|Required|65.0|

## Request Body for PATCH


[Claim Coverage Update Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-update-claim-coverage-input.md)

## Response Body for PATCH

[Claim Coverage](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-claim-coverage.md)

