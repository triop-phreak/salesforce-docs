---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf9f3904522693c5d6b7826c74902be8e9371772a305692e358067d7c56b8d47
title: Claim Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-claim-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-claim-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fa17fda62610a0988ee5cbcf106e589ae908ee83c278ad1768c48708ee0534f
products:
  - Public Sector
---

# Claim Input

Use this input to create a claim with claim items and optional documents.

## Root XML Tag

`<ClaimInput>`

## JSON Example


```nolang
{
"name": "Medical reimbursement",
"accountId": "001XXXXXXXXXXXXXXX",
"status": "Open",
"claimReason": "Out-of-pocket medical expenses",
"estimatedAmount": "250.00",
"claimItems": [
{ "name": "Office visit", "quantity": 1, "productId": "01tXXXXXXXXXXXXXXX" }
],
"documents": [
{ "contentDocumentId": "069XXXXXXXXXXXXXXX", "shareType": "V", "status": "New" }
]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|The claim account ID.|Optional|68.0|
|`claimItems`|ConnectApi.ClaimItemInput[]|Claim items to create.|Required|68.0|
|`claimReason`|String|The claim reason.|Optional|68.0|
|`currencyIsoCode`|String|The ISO 4217 currency code. This field is required for multicurrency orgs.|Optional|68.0|
|`customFields`|ConnectApi.OutboundPaymentsCustomFieldInput[]|Custom fields for this claim.|Optional|68.0|
|`documents`|ConnectApi.DocumentInput[]|Documents to attach to this claim.|Optional|68.0|
|`estimatedAmount`|String|The estimated claim amount.|Optional|68.0|
|`name`|String|Name of the claim. If omitted, defaults to the constituent name from `AuthorizedProductDelivery`. If that value isn’t available, defaults to `Support Services`.|Optional|68.0|
|`paymentInstrumentId`|String|The claim payment instrument ID.|Optional|68.0|
|`status`|String|The claim status.|Optional|68.0|
|`summary`|String|The claim summary.|Optional|68.0|

