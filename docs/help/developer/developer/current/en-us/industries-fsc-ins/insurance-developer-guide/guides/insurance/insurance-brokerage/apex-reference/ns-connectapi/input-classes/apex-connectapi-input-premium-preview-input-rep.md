---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 512db575825749cc1327cf545a450d5b04627ef2e41a380be99cb05bedc6e628
title: ConnectApi.PremiumPreviewInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-premium-preview-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-premium-preview-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73cf85914317180dc87306f9e9781b122931dec5c9c84898eb2f43165404abaf
products:
  - Insurance
---

# ConnectApi.PremiumPreviewInputRep

Input representation for a draft-state premium preview. Specify hierarchy-node references to compute, or leave the list empty to return only the policy-root amounts.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`references`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[ConnectApi.PremiumPreviewReferenceRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-premium-preview-reference-rep.md)>|List of hierarchy-node references to compute. Supports up to 2000 records. If omitted or empty, only the policy-level (root) rolled-up amounts are returned. Results are returned in the same order as this list.|Optional|68.0|

