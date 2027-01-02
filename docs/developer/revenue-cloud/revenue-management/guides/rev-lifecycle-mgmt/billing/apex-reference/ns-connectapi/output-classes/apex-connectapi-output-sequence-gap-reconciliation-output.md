---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cc498c952f8676843fb48a7d46bfbc9f1ac6ed591373660a7e5ab3638daf000
title: ConnectApi.SequenceGapReconciliationOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-sequence-gap-reconciliation-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-sequence-gap-reconciliation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03db700cf417316b83bbde4adc89794d028bec640acf26f9594f9dcd8dd2305e
products:
  - Revenue Cloud
---

# ConnectApi.SequenceGapReconciliationOutputRepresentation

Output representation of the details of the sequence gap reconciliation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`error`|[`ConnectApi.SequenceGapReconciliationErrorOutputRepresentation`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-sequence-gap-reconciliation-error-output.md)|List of errors encountered during the processing of the API request.|65.0|
|`jobId`|String|Unique identifier assigned to sequence gap reconciliation asynchronous process.|65.0|
|`sequencePolicyIds`|List\<`String`>|List of IDs of the sequence policies.|65.0|
|`status`|`StatusEnum`|The status of sequence reconciliation API request. Valid values are `Submitted` or `NotSubmitted`.|65.0|
|`submittedAt`|String|Date and time when the reconciliation request was submitted to the async job.|65.0|
|`targetObjects`|List\<`String`>|List of objects to which the policies are applied.|65.0|

