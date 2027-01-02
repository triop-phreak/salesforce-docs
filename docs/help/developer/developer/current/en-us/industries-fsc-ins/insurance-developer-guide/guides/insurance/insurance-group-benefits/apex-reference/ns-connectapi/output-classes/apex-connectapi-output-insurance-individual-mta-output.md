---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88e366dd22d36065cbd92313cd42e77dbde513c449fdc1885e3eced2d8a0d133
title: ConnectApi.InsuranceIndividualMtaOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-individual-mta-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-individual-mta-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04b8c5f3edef3342f8d0d2f756cc631790d5058da3f3b430b5ae168fb0c64e2a
products:
  - Insurance
---

# ConnectApi.InsuranceIndividualMtaOutputRepresentation

Output representation that's returned after a mid-term adjustment is applied to a group census member's insurance policies.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorResponseRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that are encountered during the mid-term adjustment.|68.0|
|`isSuccess`|Boolean|Indicates whether the mid-term adjustment is successful (`true`) or not (`false`).|68.0|
|`policies`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FamilyPolicyInfoOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-family-policy-info.md)>|List of policies that are created or updated as part of the mid-term adjustment.|68.0|

