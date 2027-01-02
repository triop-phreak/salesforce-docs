---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca18df60810f7a767b4d675fbaaaa8e918c2b76dee4c709635177cbbceeacb24
title: ConnectApi.InsuranceCensusMgmtOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-census-mgmt.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-census-mgmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dd26922d594f2b34b1c9f125a2a06a4df870f3a5a4fccc3deb61850ac438f36
products:
  - Insurance
---

# ConnectApi.InsuranceCensusMgmtOutputRepresentation

Output representation for the insurance census management process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that occurred during processing.|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|65.0|
|`memberIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the group census members that are successfully created or updated.|65.0|

