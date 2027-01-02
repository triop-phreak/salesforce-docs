---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d9c94262d0a890c904f6b779d0eaae1bac279d02467d712bb8ce8dcf521d091
title: ConnectApi.InsuranceDeleteMemberPlansOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-delete-member-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-delete-member-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8b67d1ac1331617913ff05ccc8c60065b192c14ca61107d9a58cecfe160e400
products:
  - Insurance
---

# ConnectApi.InsuranceDeleteMemberPlansOutputRepresentation

Output representation for the member plan deletion process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred during the deletion process.|65.0|
|`isSuccess`|Boolean|Indicates whether the API executed successfully (`true`) or not (`false`).|65.0|
|`memberId`|String|ID of the group census member.|65.0|

