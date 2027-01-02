---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5551ace60719114cae3284ec5763a7fc1290f8b5a1b55dd5588fac09e942d80c
title: ConnectApi.PremiumPreviewResultRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-premium-preview-result.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-premium-preview-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90507ddeef645692c37b9d89fb9362a49ec528674a59feeb824e7edc54f89f68
products:
  - Insurance
---

# ConnectApi.PremiumPreviewResultRepresentation

Output representation of per-node result from a draft-state premium preview, including rolled-up amounts or per-node errors.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`amounts`|[`ConnectApi.PremiumPreview​AmountsRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-premium-preview-amounts.md)|Rolled-up premium amounts for this hierarchy node. Shows `null` when errors are populated for the node.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorResponseRepresentation`](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)>|Per-node errors. For example, `INVALID_API_INPUT` when the reference isn’t in the policy hierarchy. Shows `null` when the node computed successfully. A failed reference doesn’t fail the whole request.|68.0|
|`recordId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the hierarchy node the amounts or errors belong to.|68.0|

