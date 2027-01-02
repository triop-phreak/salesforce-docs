---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02233c93b362be8931b3ec31bcefc2f6bde30eb1b0d349772f00c0062cfb7780
title: ConnectApi.InsuranceIndividualEnrollmentOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-individual-enrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-individual-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5174a7310bbd75844d1ee093e9e1df9f7c7e9c73d3b8c5785d5c623b60b836c
products:
  - Insurance
---

# ConnectApi.InsuranceIndividualEnrollmentOutputRepresentation

Output representation for the individual enrollment process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorResponseRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that are encountered during the enrollment process.|65.0|
|`isSuccess`|Boolean|Indicates whether the enrollment process is successful (`true`) or not (`false`).|65.0|
|`policies`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.FamilyPolicyInfoOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-family-policy-info.md)>|List of policies that are created as part of the enrollment process.|65.0|

