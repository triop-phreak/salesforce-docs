---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3d7b4e1628675934a86c72b03f06705fb30c4828a61f2ab0fc4b7cad83c62dd
title: ConnectApi.SequencesAssignmentOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-sequences-assignment-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-sequences-assignment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8509493f59cb94ad253608d02a3976e882c02663b723f51e8d8f3a510ced6ae2
products:
  - Revenue Cloud
---

# ConnectApi.SequencesAssignmentOutputRepresentation

Output representation showing the status of the assigned sequence pattern values.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[`ConnectApi.SequenceErrorOutputRepresentation`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-sequence-error-output.md)>|Error encountered during the processing of the API request.|65.0|
|`sequencesAssignment`|List\<[`ConnectApi.SequencesAssignmentResultOutputRepresentation`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-sequences-assignment-result-output.md)>|Details of the sequence pattern values assignment.|65.0|
|`status`|`SequenceResponseStatusEnum`|Status of the sequence policy assignment. Valid values are `PartialSuccess`, `Success`, or `Failed`.|65.0|

