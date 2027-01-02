---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cf8d9fa21d49eb7be95d24a4a0ce10d8eff0e636c29ef1f343c9b9f4b8df5ba
title: Referral Detail Field Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-referral-detail-field-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-referral-detail-field-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d0d385c81e9a67f06df2fa98a52879cc212c301407e6dd029189c3847a9da4c
products:
  - Financial Services
---

# Referral Detail Field Input

Input representation of a field in a referral card layout section.

## JSON Example


```nolang
{
  "clientKey": "field-type",
  "sequence": 1,
  "objectApiName": "Referral",
  "fieldApiName": "ReferralType",
  "format": "Abbreviated"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`clientKey`|String|Client-generated identifier that correlates a new field to the saved record before an ID is assigned. Required for new fields. Must be unique within the request.|Required|68.0|
|`fieldId`|String|ID of the field. Null when the field hasn't been saved yet.|Optional|68.0|
|`sequence`|Integer|Display order of the field, starting from 1.|Required|68.0|
|`objectApiName`|String|API name of the Salesforce object that the field belongs to. Valid values are `Referral`, `PartyProfile`, and `Account`.|Required|68.0|
|`fieldApiName`|String|API name of the field to display. Can be qualified (`Referral.ReferralType`) or unqualified (`ReferralType`). The unqualified name is stored. If qualified, the prefix must match `objectApiName`.|Required|68.0|
|`format`|String|Numeric display format for Metrics-section fields. Valid values are `Abbreviated`, `Standard`, or `Multiplier`. For number and currency data types, `Abbreviated` and `Standard` options are shown. For percentage data types, `Multiplier` is also shown. The API ignores this value for `List` type sections. The default value is `Abbreviated`.|Optional|68.0|
