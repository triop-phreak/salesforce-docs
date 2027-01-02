---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46d8d530c8cc09c0998a7a3db75d0ff39675a0f844a5245f81f2f5ee7385c96f
title: deleteInsuranceDeleteAllMembers(groupCensusId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-deleteinsurancedeleteallmembers.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-deleteinsurancedeleteallmembers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62d94ffd7ea2a51223006e0041cbaa1c2595bd3829ecc99083f19085d3507542
products:
  - Insurance
---

# deleteInsuranceDeleteAllMembers(groupCensusId)

Delete all census members for the specified group census ID.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static void deleteInsuranceDeleteAllMembers(String groupCensusId)`

## Parameters

**_groupCensusId_**

- Type: String
- ID of the group census whose members must be deleted.

## Return Value

Type: [ `ConnectApi.InsuranceCensusMgmtOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-census-mgmt.md)
