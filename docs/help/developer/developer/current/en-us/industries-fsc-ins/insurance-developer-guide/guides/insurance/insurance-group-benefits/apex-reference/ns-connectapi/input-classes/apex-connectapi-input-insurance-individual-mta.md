---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 183b9e52b9c2b24f0be17bed7ac1b1f0f5173e2df0e0c4bbf932992e3c467ca7
title: ConnectApi.InsuranceIndividualMtaInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-individual-mta.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-individual-mta.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3df0f326152f98d960348ae59436b3d6cce5cd1a607e9c556a295c9141388c3b
products:
  - Insurance
---

# ConnectApi.InsuranceIndividualMtaInputRepresentation

Input representation for applying a mid-term adjustment to a group census member's insurance policies.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`flowName`|String|API name of an optional custom flow to run as part of the mid-term adjustment. If you don't specify a value, the default flow is used.|Optional|68.0|
|`plans`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the root contract group plans to adjust for the member. If you don't specify this property or pass an empty list, the method adjusts every plan that the member is currently subscribed to.|Optional|68.0|
|`shouldReprice`|Boolean|Indicates whether to recalculate the premiums (`true`) or not (`false`). If set to `false`, the method uses the premiums from the existing `GroupCensusMemberPlan` records instead of recalculating them. The default value is `true`.|Optional|68.0|

