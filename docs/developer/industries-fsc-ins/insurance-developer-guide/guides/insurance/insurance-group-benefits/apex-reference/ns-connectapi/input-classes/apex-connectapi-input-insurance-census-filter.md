---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d7b73fb16a8353387079d816b7d88f7137841b1c46a52f5669f5d998dcfd40f
title: ConnectApi.InsuranceCensusFilterInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-census-filter.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-census-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad73dcf1a937afcdeaaa5fbccad3b09180dd7b200871d84854bcc17a257d4aa1
products:
  - Insurance
---

# ConnectApi.InsuranceCensusFilterInputRepresentation

Input representation of the filter criteria that select which policy records to include when generating a group census from a contract.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contractGroupPlanIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the root contract group plans to include when generating the group census.|Optional|67.0|
|`objectName`|String|API name of the object that the specified member record IDs belong to, such as `Contact` or `PersonAccount`.|Optional|67.0|
|`recordIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the specific records to include when generating the group census. Valid values are contact IDs and person account IDs. The IDs must belong to the object specified in `objectName`.|Optional|67.0|

