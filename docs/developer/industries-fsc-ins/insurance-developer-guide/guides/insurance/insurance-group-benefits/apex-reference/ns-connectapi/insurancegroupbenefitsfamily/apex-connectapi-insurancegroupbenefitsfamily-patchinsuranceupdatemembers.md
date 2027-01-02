---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba0818fc8b3bfec75a867371f963cd21804bf42cc4929d22f3dec5baa1d38543
title: patchInsuranceUpdateMembers(censusMgmtInputParam, groupCensusId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatemembers.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatemembers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7825c5f8a31a4d14386a16238394c9c685798da11fe3e163e9a842854ede57ce
products:
  - Insurance
---

# patchInsuranceUpdateMembers(censusMgmtInputParam, groupCensusId)

Update group census members.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceCensusMgmtOutputRepresentation patchInsuranceUpdateMembers(ConnectApi.InsuranceCensusMgmtInputRepresentation censusMgmtInputParam, String groupCensusId)`

## Parameters

**_censusMgmtInputParam_**

- Type: [ `ConnectApi.InsuranceCensusMgmtInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-census-mgmt.md)
- Details to update the census members.

**_groupCensusId_**

- Type: String
- ID of the group census.

## Return Value

Type: [ `ConnectApi.InsuranceCensusMgmtOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-census-mgmt.md)
