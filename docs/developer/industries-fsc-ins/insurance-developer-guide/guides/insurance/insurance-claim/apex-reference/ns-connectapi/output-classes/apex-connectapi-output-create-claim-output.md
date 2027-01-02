---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40b46ac4902d9c56ac468a7e87926cabafecdf34cb11af9d90a0a7f0bf8e76c3
title: ConnectApi.CreateClaimOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-create-claim-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-create-claim-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4e0a7a461f87fbb75bd4f12726a2b7923986e93bb2c9c6adf645c5dbc97280a
products:
  - Insurance
---

# ConnectApi.CreateClaimOutputRepresentation

Output representation for a create or update claim operation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`claimId`|String|ID of the created or updated claim.|65.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Details of the errors that are associated with the API request.|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|65.0|

