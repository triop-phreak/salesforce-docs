---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3f7578a4131634360a3cbedb2af5cfea960de53b77a215a357320f9d7ecbed2
title: CronJobDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cronjobdetail.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cronjobdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb99808dff3f3c15834985076b47d2ec472a52d5d359133fb97248caf915fd34
products:
  - Salesforce Platform
---

# CronJobDetail

Contains details about the associated scheduled job, such as the job’s name and type.

## Version

Introduced in API version 29.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### CronJobType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### JobType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of the associated scheduled job. The following are the available job types. Use the job type value when querying for a specific job type.
- **Possible values:**
  - **1** — 1 — Data Export
  - **3** — 3 — Dashboard Refresh
  - **4** — 4 — Reporting Snapshot
  - **6** — 6 — Scheduled Flow
  - **7** — 7 — Scheduled Apex
  - **8** — 8 — Report Run
  - **9** — 9 — Batch Job
  - **A** — A — Reporting Notification

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the associated scheduled job.

## Usage

Use this object to query additional information about a scheduled job, such as the job’s name and type.

