---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cd32c7898d49c5beb4a62729156d05e07dbabfab3348ae8d310cd77c4837801
title: Flow Run DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-flow-run-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flow-run-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afe6f8b35e37a3cb1a873ae93f2f834f05c6f7bb0e9b307048ef2a9ed7a5aa51
products:
  - Data 360
---
# Flow Run DMO

The Flow Run DMO represents the details about a single execution of a flow.

## Object API Name

`ssot__FlowRun__dlm`

## Category

Engagement

## Primary Subject Area

Engagement

## Primary Key

Flow Run ID(`ssot__Id__c`)

## Relationships

| Object           | Field             | Cardinality       | Related Object | Related Field   |
| ---------------- | ----------------- | ----------------- | -------------- | --------------- |
| Flow Element Run | Flow Run          | Many to One (N:1) | Flow Run       | Flow Run ID     |
| Flow Run         | Flow Version      | Many to One (N:1) | Flow Version   | Flow Version ID |
| Flow Run         | Primary Record ID | Many to One (N:1) | Individual     | Individual ID   |

## All Fields

| Field Name              | Field API Name                     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Data Type |
| ----------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Completed DateTime      | `ssot__CompletedDateTime__c`       | The date and time when the flow run completed or encountered an error. After this field has a value, no further processing can take place through the Flow Run DMO.                                                                                                                                                                                                                                                                                                                                                               | dateTime  |
| Error Description       | `ssot__ErrorDescriptionText__c`    | The description of the Error Reason This field is available in API version 59.0 and later.                                                                                                                                                                                                                                                                                                                                                                                                                                        | text      |
| Error Reason            | `ssot__ErrorReason__c`             | The error type if the flow run encountered an error. This field is available in API version 59.0 and later. Valid values are:<ul><li>`MessagingApiEntitlementReached` — A metered usage limit value was exceeded.</li><li>`IndividualContactPointNotFound` — When attempting to send an email, no contact point was found, so the email couldn’t be sent.</li><li>`InternalError` — There was a system error that prevented the flow from executing.</li><li>`ServiceError` — A request on a third-party system failed.</li></ul> | text      |
| Flow Run ID             | `ssot__Id__c`                      | A unique ID used as a primary key for the Flow Run DMO.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | text      |
| Flow Run Status         | `ssot__FlowRunStatus__c`           | The status of the flow run.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | text      |
| Flow Version            | `ssot__FlowVersionId__c`           | A reference ID to the flow version that the flow run is executing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                | text      |
| Flow Version Occurrence | `ssot__FlowVersionOccurrenceId__c` | The ID of the instance of the scheduled segment-triggered flow associated with the flow run. This field is available in API version 60.0 and later.                                                                                                                                                                                                                                                                                                                                                                               | text      |
| Primary Record ID       | `ssot__PrimaryRecordId__c`         | A reference ID for the record that the flow run is executed against.                                                                                                                                                                                                                                                                                                                                                                                                                                                              | text      |
| Primary Record Object   | `ssot__PrimaryRecordObject__c`     | The type of entity referenced by Primary Record ID, for example, Account, Case, or Individual. This field is available in API version 59.0 and later.                                                                                                                                                                                                                                                                                                                                                                             | text      |
| Scheduled DateTime      | `ssot__ScheduledDateTime__c`       | The date and time when the flow run was scheduled for execution. Actual execution time can be slightly later due to queueing, retries, or other issues.                                                                                                                                                                                                                                                                                                                                                                           | dateTime  |
| Stopped Reason          | `ssot__StoppedReason__c`           | The error code if the flow run was stopped. This field is available in API version 61.0 and later. Valid values are:<ul><li>`FLOW_DEACTIVATED` — The marketing user clicked Stop Now in Flow Builder, which causes all flow runs to stop.</li><li>`INDIVIDUAL_NOT_FOUND` — The unified individual on this flow run no longer exists.</li></ul>                                                                                                                                                                                    | text      |
