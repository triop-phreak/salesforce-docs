---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4297d64522c162f269a9c2848624963b199e92d421e20bf4aff93d6673b6a41
title: ConnectApi.PaymentDetailCustomFlowActionsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-payment-detail-custom-flow-actions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-payment-detail-custom-flow-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83e1eaa17847acc18414ca9d99e77a4c29d067802b6a07fe9482a89b2e174d7c
products:
  - Insurance
---

# ConnectApi.PaymentDetailCustomFlowActionsRepresentation

Output representation of the custom flow actions configured for claim coverage payment detail statuses, and whether the current user can run each flow.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors, including error codes and messages. Empty when the operation succeeds.|68.0|
|`flowActions`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.CustomFlowActionRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-custom-flow-action.md)>|List of custom flow actions configured for claim coverage payment detail statuses.|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|68.0|
