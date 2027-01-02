---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d058b4baf3d50f46e78843421501685784039fdf1e6d4bfbb0040c5d976a5e3
title: ArchiveActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-archiveactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-archiveactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3cdab46ae9aa40f62f4143e2fa89e7969bb91ea7d7d53efa3426513f229f430
products:
  - Salesforce Platform
---

# ArchiveActivity

Represents metadata retrieved for a single archive process initiated by an action. Retrieved metadata can include status tracking, start and end times, record counts, and monitoring and auditing outcomes.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- This object is Read-Only and can't be deleted. Storage consumed by this object doesn't count toward your org's data storage limits.

## Fields

### ArchivePolicyDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the parent ArchivePolicyDefinition.
- **Relationship name:** ArchivePolicyDefinition
- **Relationship type:** relationship
- **Refers to:** [ArchivePolicyDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-archivepolicydefinition.html)

### AttemptedRootRecordsCount

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of root records that the action tried to process. Excludes records that were filtered out before processing. The field type changed from int to long in API version 67.0.

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time that the process completed successfully or was terminated.

### FailedCount

- **Type:** long
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of records that failed to process due to errors, such as validation failures, missing references, or system exceptions. The field type changed from int to long in API version 67.0.

### FailureReason

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The reason that the process failed or didn't complete successfully. Can contain system error messages, stack traces, or policy enforcement details. The field type changed from string to textarea in API version 67.0.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the action instance.

### ProgressIcon

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** Progress indicator with color coding. This field is a calculated field.

### ProgressPercentage

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage of records processed successfully.

### RecordsSizeInMb

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Estimated total size, in megabytes (MB), of the records processed during an action, including metadata and payload. The field type changed from double to string in API version 67.0.

### RootEntityName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** The API name of the Salesforce object that was archived, purged, or processed.

### SkippedRootRecordsCount

- **Type:** long
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of root records skipped due to validation errors, exclusion filters, or data protection thresholds. The field type changed from int to long in API version 67.0.

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time that the action started.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Status of the current activity.
- **Possible values:**
  - **Aborted** — Aborted — Process manually aborted during policy run.
  - **Aborting** — Aborting — The `Aborted` process started.
  - **API limit reached** — API limit reached — Process stopped because it exceeded API rate limits or usage thresholds. Available in API version 67.0 and later.
  - **Archive Timeout** — Archive Timeout — Process automatically stopped because it took too long to execute a specific task, or the entire run.
  - **Completed** — Completed — Process completed successfully, and all records were processed.
  - **Ended** — Ended — Process finished execution. Available in API version 67.0 and later.
  - **Ended with Delete Failures** — Ended with Delete Failures — Process completed, but failed to delete one or more items.
  - **Ended with Errors** — Ended with Errors — Process finished, but some records weren't processed. A CSV of the failed records can be downloaded from the Execution Details page.
  - **Failed** — Failed — Process failed, and no records were archived. A CSV of the failed records is available on the Activities tab.
  - **No Records** — No Records — Process found no records matching the policy criteria.
  - **Pending** — Pending — Process is queued and waiting for execution.
  - **Process Exceeds 23h** — Process Exceeds 23h — Activity started and ran successfully until it reached a time limit. When a policy is set to run daily, this status indicates partial success before exceeding the time limit.
  - **Process Exceeds 120h** — Process Exceeds 120h — Activity started and ran successfully until it reached a time limit. When a policy is set to run one time in a five-day period, this status indicates partial success before exceeding the time limit.
  - **Process Exceeds 168h** — Process Exceeds 168h — Activity started and ran successfully until it reached a time limit. When a policy is set to run weekly, this status indicates partial success before exceeding the time limit.
  - **Query Timeout** — Query Timeout — Process stopped because the database query took too long.
  - **Running** — Running — Process is actively executing its tasks.
  - **Skipped** — Skipped — Process was bypassed and did not execute. Available in API version 67.0 and later.
  - **Started** — Started — Process is running.
  - **Too Many Failures** — Too Many Failures — Process was abandoned after too many records failed to read or delete.

### SucceededCount

- **Type:** long
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of records processed successfully. The field type changed from int to long in API version 67.0.

### TotalRecordCount

- **Type:** long
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of records initially selected for processing, including successful, failed, and skipped records. The field type changed from int to long in API version 67.0.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the type of archive process to be executed. This static enum categorizes the purpose or mode of the run.
- **Possible values:**
  - **Analyzer** — Analyzer
  - **Archive** — Archive
  - **Archive-fail-to-delete** — Archive-fail-to-delete
  - **Estimate** — Estimate
  - **Export** — Export
  - **Export-and-download** — Export-and-download
  - **Export-to-external-bucket** — Export-to-external-bucket
  - **Import-data-archive** — Import-data-archive
  - **Import-data-load** — Import-data-load
  - **Index-request** — Index-request
  - **None** — None
  - **Purge** — Purge
  - **Purge-by-retention** — Purge-by-retention
  - **Purge-estimation** — Purge-estimation
  - **RTBF-SDK** — RTBF-SDK
  - **Unarchive** — Unarchive
  - **Unarchive-retry** — Unarchive-retry
  - **Unarchive-sdk** — Unarchive-sdk
  - **Mask-sdk** — Mask-sdk — Available in API version 67.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ArchiveActivityChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 67.0.

