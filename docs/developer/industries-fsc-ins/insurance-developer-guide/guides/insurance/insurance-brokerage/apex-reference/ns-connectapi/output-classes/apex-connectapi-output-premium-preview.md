---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ab17c0b242043eb4ea344aaf5a59982a8b3b1fc361567212ce0e666d8ab149d
title: ConnectApi.PremiumPreviewRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-premium-preview.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-premium-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 470f1976bc246a4cb7b011b54ed29f679b37f817a84d01667286a25f43167370
products:
  - Insurance
---

# ConnectApi.PremiumPreviewRepresentation

Output representation of a draft-state premium preview, including the policy ID and per-node rolled-up amount results.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorResponseRepresentation`](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)>|Error details for the entire request. For example, record not found, batch-limit, or proration failures. Shows `null` when the request succeeds. Request-level failures can also show `ConnectApi.ConnectApiException`.|68.0|
|`policyId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the insurance policy the preview was computed for.|68.0|
|`results`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.PremiumPreviewResultRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-premium-preview-result.md)>|Per-node computed results, in request order. When references aren't specified, this list contains a single entry for the policy root. There are no top-level total fields on this representation.|68.0|

