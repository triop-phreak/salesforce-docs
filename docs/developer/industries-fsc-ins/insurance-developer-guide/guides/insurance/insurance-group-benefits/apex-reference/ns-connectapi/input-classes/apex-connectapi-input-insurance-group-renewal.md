---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51b30430bfc583330ec45f04f2ca1d6c85238ae35fc34ce9399fff2da0a3cab5
title: ConnectApi.InsuranceGroupRenewalInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-group-renewal.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-group-renewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f87abfb1bf5317a0befc94d4c776a96c2ccd6b14d7ce685b2c680e9cfb7009a6
products:
  - Insurance
---

# ConnectApi.InsuranceGroupRenewalInputRepresentation

Input representation of the optional flow and repricing settings used to renew member policies for a group census.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`flowName`|String|API name of the flow to use for member-policy renewal. If not specified, the default `RenewMemberPolicies` flow is used.|Optional|68.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the method uses the premiums from the existing `GroupCensusMemberPlan` records instead of recalculating them. The default value is `true`.|Optional|68.0|

