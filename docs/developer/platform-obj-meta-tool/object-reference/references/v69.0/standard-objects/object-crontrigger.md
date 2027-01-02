---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ea781e0ecf3babc2a9af79d588e086a5034a92f187ae95bbc1adcc3a277ee31
title: CronTrigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-crontrigger.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-crontrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 125ff601bb5520106d7d4ed9e6fdae6193160216e4f5d90bd1abd7e8a3568c16
products:
  - Salesforce Platform
---

# CronTrigger

Contains schedule information for a scheduled job. CronTrigger is similar to a cron job on UNIX systems.

## Version

Introduced in API version 17.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### CronExpression

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The cron expression used to initiate the schedule.

Syntax:

```
Seconds Minutes Hours Day_of_month Month Day_of_week Optional_year
```

See [`schedule(jobName, cronExpression, schedulableClass)`](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexref/apex_methods_system_system.htm) in the Apex Reference Guide.

### CronJobDetailId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the CronJobDetail record containing more details about this scheduled job.

This is a relationship field.
- **Relationship name:** CronJobDetail
- **Relationship type:** relationship
- **Refers to:** [CronJobDetail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cronjobdetail.html)

### EndTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the job either finished or will finish.

### NextFireTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The next date and time the job is scheduled to run. `null` if the job is not scheduled to run again.

### PreviousFireTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The most recent date and time the job ran. `null` if the job has not run before current local time.

### StartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the most recent iteration of the scheduled job started.

### State

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The current state of the job. The job state is managed by the system. Possible values are:

- `WAITING`—The job is waiting for execution.
- `ACQUIRED`—The job has been picked up by the system and is about to execute.
- `EXECUTING`—The job is executing.
- `COMPLETE`—The trigger has fired and is not scheduled to fire again.
- `ERROR`—The trigger definition has an error.
- `DELETED`—The job has been deleted.
- `PAUSED`—A job can have this state during patch and major releases. After the release has finished, the job state is automatically set to `WAITING` or another state.
- `BLOCKED`—Execution of a second instance of the job is attempted while one instance is running. This state lasts until the first job instance is completed.
- `PAUSED_BLOCKED`—A job has this state due to a release occurring. When the release has finished and no other instance of the job is running, the job’s status is set to another state.

### TimeZoneSidKey

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Returns the timezone ID. For example, `America/Los_Angeles`.

### TimesTriggered

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times this job has been triggered.

## Usage

Use this object to query scheduled jobs in your organization.

