---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a956199d77442c274d3f051950b8ba43cc1faa00111d0286daed82ec6af1d8e
title: Flow Element Run DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-flow-element-run-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flow-element-run-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1faeabe5011bfb6af07c7e0c77463ac75867d5aae86021351388abd9e241ae7d
products:
  - Data 360
---
# Flow Element Run DMO

The Flow Element Run DMO represents the status of a single element executed within a flow run.

## Object API Name

`ssot__FlowElementRun__dlm`

## Category

Engagement

## Primary Subject Area

Engagement

## Primary Key

Flow Element Run ID (`ssot__Id__c`)

## Relationships

| Object           | Field            | Cardinality       | Related Object   | Related Field       |
| ---------------- | ---------------- | ----------------- | ---------------- | ------------------- |
| Email Engagement | Flow Element Run | Many to One (N:1) | Flow Element Run | Flow Element Run ID |
| Flow Element Run | Flow Element     | Many to One (N:1) | Flow Element     | Flow Element ID     |
| Flow Element Run | Flow Run         | Many to One (N:1) | Flow Run         | Flow Run ID         |

## All Fields

| Field Name              | Field API Name                  | Description                                                                                                                                                                                                                                                                                                                                    | Data Type |
| ----------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Completed DateTime      | `ssot__CompletedDateTime__c`    | The date and time when the flow completes or encounters an error. After this field has a value, no further processing can take place through the Flow Element Run DMO.                                                                                                                                                                         | dateTime  |
| Error Description       | `ssot__ErrorDescriptionText__c` | The description of the Error Reason. This field is available in API version 59.0 and later.                                                                                                                                                                                                                                                    | text      |
| Error Reason            | `ssot__ErrorReason__c`          | The error type if the flow run encountered an error. This field is available in API version 59.0 and later. Valid values are:<ul><li>`DeactivatedUser` — The user that activated the flow is no longer active, so the flow can’t execute.</li><li>`InternalError` — There was a system error that prevented the flow from executing.</li></ul> | text      |
| Flow Element            | `ssot__FlowElementId__c`        | A reference ID to the associated flow element.                                                                                                                                                                                                                                                                                                 | text      |
| Flow Element Run ID     | `ssot__Id__c`                   | A unique ID used as primary key for the Flow Element Run DMO.                                                                                                                                                                                                                                                                                  | text      |
| Flow Element Run Status | `ssot__FlowElementRunStatus__c` | The status of the flow element run.                                                                                                                                                                                                                                                                                                            | text      |
| Flow Run                | `ssot__FlowRunId__c`            | A reference ID to the associated flow run of the flow element run.                                                                                                                                                                                                                                                                             | text      |
| Scheduled DateTime      | `ssot__ScheduledDateTime__c`    | The date and time when the flow element run was scheduled for execution. Actual execution time can be later due to queuing, retries, or other issues.                                                                                                                                                                                          | dateTime  |
