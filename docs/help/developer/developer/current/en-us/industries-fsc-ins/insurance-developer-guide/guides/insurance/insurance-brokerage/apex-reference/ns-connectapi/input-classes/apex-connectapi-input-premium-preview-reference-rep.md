---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cde6ed57d196ec3deb5832428fb83d218f1eb2cf6821678d867a8bc826462721
title: ConnectApi.PremiumPreviewReferenceRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-premium-preview-reference-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-premium-preview-reference-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8467af849ed295077dfe0a9899d0dff490907a4a0ed9f63674bcc168f909ec7
products:
  - Insurance
---

# ConnectApi.PremiumPreviewReferenceRep

Input representation of a reference to a node in the insurance policy hierarchy whose rolled-up premium amounts you want to preview.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`recordId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the policy-hierarchy node to compute. Valid node types include `InsurancePolicy`, `InsurancePolicyAsset`, `InsurancePolicyParticipant`, `InsurancePolicyCoverage`, and surcharge nodes that belong to the policy named by `policyId`.|Required|68.0|

