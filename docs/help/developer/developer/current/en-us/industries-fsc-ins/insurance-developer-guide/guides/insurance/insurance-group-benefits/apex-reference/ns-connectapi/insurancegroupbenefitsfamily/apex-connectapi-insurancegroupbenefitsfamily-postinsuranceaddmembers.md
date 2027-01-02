---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f06b212b267777cb3d127195d4c9a419f294b880da982cca9d5581d396309cd
title: postInsuranceAddMembers(censusMgmtInputParam, groupCensusId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceaddmembers.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceaddmembers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe2a7b34c0061d328b6692772b571c66f04f4f1bd360f97f6a9ebda787f643bc
products:
  - Insurance
---

# postInsuranceAddMembers(censusMgmtInputParam, groupCensusId)

Add new group census members.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceCensusMgmtOutputRepresentation postInsuranceAddMembers(ConnectApi.InsuranceCensusMgmtInputRepresentation censusMgmtInputParam, String groupCensusId)`

## Parameters

**_censusMgmtInputParam_**

- Type: [ `ConnectApi.InsuranceCensusMgmtInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-census-mgmt.md)
- The input representation containing the census members to add.

**_groupCensusId_**

- Type: String
- ID of the group census.

## Return Value

Type: [ `ConnectApi.InsuranceCensusMgmtOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-census-mgmt.md)
