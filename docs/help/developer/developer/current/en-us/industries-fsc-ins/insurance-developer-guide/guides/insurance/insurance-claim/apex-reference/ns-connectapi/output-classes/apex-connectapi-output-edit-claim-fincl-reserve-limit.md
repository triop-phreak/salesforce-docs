---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93d762e6591f88f1d6545207542f6ed3cc70e928f5236e36b495bec42e04e113
title: ConnectApi.EditClaimFinclReserveLimitRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-edit-claim-fincl-reserve-limit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-edit-claim-fincl-reserve-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 885d686e245928a3a5640d601809c99dfcfadcc56a44eb25695e98d2ade28e15
products:
  - Insurance
---

# ConnectApi.EditClaimFinclReserveLimitRepresentation

Output representation of the edited claim reserve limit record.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`claimFinclReserveLimitId`|String|ID of the claim reserve limit record that's updated.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors, including detailed information about each error.|68.0|
|`isSuccess`|Boolean|Indicates whether the claim reserve limit is updated successfully (`true`) or not (`false`).|68.0|

