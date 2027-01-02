---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0eaedb6a25b340fa37f72c839d5a7a66c18874ae73ad15cddb438d7160af832
title: Claim Coverage Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-update-claim-coverage-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-update-claim-coverage-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42987e2c0f2fcfda45be0c15813be5223cfb37bde1c01866d2abd41683e63d9f
products:
  - Insurance
---

# Claim Coverage Update Input

Input representation for updating a claim coverage.

## JSON Example


```nolang
{
  "expenseReserveAmount": 500.00,
  "lossReserveAmount": 2000.00,
  "additionalFields": {
    "Status": "Pending Review"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​Fields`|Object|Additional standard or custom fields to update the record.|Optional|65.0|
|`expense​ReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|65.0|
|`lossReserve​Amount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|65.0|

