---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fc1510ca8e0df8be9858a0ab9ad4b5072e397ae88d40df488e2faf78494e89d
title: ConnectApi.ClaimFinclReserveLimitRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-claim-fincl-reserve-limit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-fincl-reserve-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b579106e09d16cd1067ab5a4b63488af304401cc8cf4a6e21c102cccf61cadd
products:
  - Insurance
---

# ConnectApi.ClaimFinclReserveLimitRepresentation

Output representation of the created claim reserve limit.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`claimFinclReserveLimitId`|String|ID of the claim reserve limit record that's created.|68.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors, including detailed information about each error.|68.0|
|`isSuccess`|Boolean|Indicates whether the claim reserve limit was created successfully (`true`) or not (`false`).|68.0|

