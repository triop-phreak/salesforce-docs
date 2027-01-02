---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f55eeeb672369ddefc1a9a47c3c5a2dd9254fdf4ea9c93ee755a603499122c3f
title: ConnectApi.SequencesAssignmentResultOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-sequences-assignment-result-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-sequences-assignment-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c89c38b95ef38589d9e080b92414dff58b54c8e817f0408b7efc0b2edbb0d30
products:
  - Revenue Cloud
---

# ConnectApi.SequencesAssignmentResultOutputRepresentation

Output representation of the details of the assigned sequence values to target objects.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<`ConnectApi.SequenceErrorOutputRepresentation`>|Error encountered during the processing of the API request.|65.0|
|`isSuccess`|Boolean|Indicates whether the sequence pattern value was assigned (`true`) or not (`false`).|65.0|
|`sequencePatternValue`|String|Sequence pattern value assigned to the target object.|65.0|
|`sequencePolicyId`|String|ID of the sequence policy assigned to the target object.|65.0|
|`targetObjectId`|String|Record to which the sequence pattern value is assigned.|65.0|

