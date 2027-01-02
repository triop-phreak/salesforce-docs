---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 426cb18573e49fb423bd3a20e1e1572779595762a02d8b59ed64de9e74958a9c
title: Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_job.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abd8e9120765019ef6dd19bcc1bcd7fe0ffd593b637e8f9408c0ac92a4594bd1
products:
  - Consumer Goods
---
# Job

Represents an assessment task record in the job list.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`assessmentTaskId`|String|Specifies the identifier for the assessment task associated with the assessment task list.|68.0|
|`computedFields`|Object|Stores dynamically requested field values using the EntityName.FieldName format from the input fields list. Supported objects are Account, AssessmentTask, User, and VisitSpec.|68.0|
