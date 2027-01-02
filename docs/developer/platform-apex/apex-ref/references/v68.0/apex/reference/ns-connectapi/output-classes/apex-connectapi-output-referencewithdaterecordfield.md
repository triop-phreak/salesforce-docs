---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7177111b30d97eab5723e7af1848a30867d8ce2263bceab0e1833df12c01c79
title: ConnectApi.ReferenceWithDateRecordField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-referencewithdaterecordfield.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-referencewithdaterecordfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9240771bde1c8b1fb123b678da7de4dc37c5b674e0b263a7645a0b296964621f
products:
  - Salesforce Platform
---

# ConnectApi.ReferenceWithDateRecordField

Record field containing a referenced object that acted at a specific time, for example, “Created By...”.

Subclass of [ConnectApi.LabeledRecordField](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-labeledrecordfield.md).

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`dateValue`|Datetime|Time at which the referenced object acted.|29.0|
|`reference`|[`ConnectApi.​RecordSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-rec-sum.md)|Object referenced by the record field.|29.0|

