---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a4ba004ced58bbbe152e6dfaf6524870a078964377d1045ac9eac141caea76e
title: ConnectApi.InsuranceContractItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-contract-item.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-contract-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27bfd7a386d0892def860553ccd3ebf2d7a6cb97ec5aae1585d57da907f9a948
products:
  - Insurance
---

# ConnectApi.InsuranceContractItem

Input representation of an entity, product path, and field values used to extend a contract when you issue it from a quote.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`entity`|String|API name of the object to apply the additional field values to, such as `Contract`, `InsuranceContract`, or `ContractGroupPlan`.|Optional|68.0|
|`fields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceApexStringRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-apex-string-representatio.md)>|Additional fields and their values to apply to the entity.|Optional|68.0|
|`productPath`|String|Product path used for hierarchical product identification, such as Health/Dental or Life/Term.|Optional|68.0|

