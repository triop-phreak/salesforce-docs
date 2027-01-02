---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d74b49705b7e00c05632d7caf4ebe7847f2ab7095a4065cc5e4bf2eec1e7688b
title: ConnectApi.InsuranceGroupEndorsementInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-group-endorsement.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-group-endorsement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e530677b545a266f1fa0e8a4c23b9e1add97a481ae2dba54dacd3067b07b017
products:
  - Insurance
---

# ConnectApi.InsuranceGroupEndorsementInputRepresentation

Input representation of the optional flow and repricing settings that are used to apply mid-term contract adjustments to member policies in a group census.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`flowName`|String|API name of the flow to run to update member policies. The default value is the API name of the Apply Contract Adjustments to Member Policies flow: `ind_ins_grpben__ApplyCntrAdjMbrPlcy`.|Optional|68.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the method uses the premiums from the existing `GroupCensusMemberPlan` records instead of recalculating them. The default value is `true`.|Optional|68.0|

