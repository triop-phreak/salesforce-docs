---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9b533009b35cacac47ca77cfc98f05287bd8ba7e7b38a2b445922c52de8a2ca
title: ConnectApi.InsurancePlanOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-plan.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e1d3e8ebfe22dd063bfbfd48c994f0158fe1c63547e760423f39a7e926da703
products:
  - Insurance
---

# ConnectApi.InsurancePlanOutputRepresentation

Output representation of an insurance plan.

|Property Name|Type|Description|Available Version| |
|-------------|----|-----------|-----------------|--|
|`attributes`|List\<[`ConnectApi.InsuranceObjectMapRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-object-map.md)>|Attributes for the plan.|65.0|65.0|
|`coverages`|List\<[`ConnectApi.InsurancePlanOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-plan.md)>|Coverages for the plan.|65.0|65.0|
|`isOptional`|Boolean|Indicates if the plan is optional for the group census member (`true`) or not (`false`).|Small, 65.0|65.0|
|`isPrimarySubscribed`|Boolean|Indicates if the primary group census member is subscribed to the plan (`true`) or not (`false`).|Small, 65.0|65.0|
|`isSubscribed`|Boolean|Indicates if the group census member is subscribed to the plan (`true`) or not (`false`).|Small, 65.0|65.0|
|`planDescription`|String|Description of the contract group plan.|Small, 65.0|65.0|
|`planId`|String|ID of the contract group plan.|Small, 65.0|65.0|
|`planName`|String|Name of the contract group plan.|Small, 65.0|65.0|

