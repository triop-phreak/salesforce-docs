---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fed93f15db6de3f3839dd2cdd647f8f518ded5b3c40ede186b4d7af1f791993
title: Schedule Seeding in ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_schedule_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_schedule_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fe365aaf7d9615baaa806c91a7bebd5d092479e475bbdd648b6cf00e8b8d58b
description: Schedule seeding jobs to automate multiple seeding tasks, which increases efficiency by reducing the need for manual intervention. Ensure necessary destinations are fully seeded with the required data in advance of upcoming sprints and development projects to maintain consistency. Choose one-time or recurring seeding jobs with error handling and alerts.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Schedule Seeding in ServiceNow

Schedule seeding jobs to automate multiple seeding tasks, which increases efficiency by reducing the need for manual intervention. Ensure necessary destinations are fully seeded with the required data in advance of upcoming sprints and development projects to maintain consistency. Choose one-time or recurring seeding jobs with error handling and alerts.

## Benefits of the Schedule Seeding Feature

Use of this feature contributes to your work efficiency, because it enables you to:

- Automate the execution of multiple seeding jobs. Use the same template to schedule seedings each to a different destination.
- Ensure that necessary destinations are fully seeded with required data, in advance of upcoming sprints and development projects.

## What the Schedule Seeding Feature Provides

- The Scheduled tab, which is located under the Seeding tab, is where you perform the scheduling of seeding jobs. Additionally, the Scheduled tab displays a listing of all scheduled seeding jobs, both completed and future jobs.
- Scheduling of seeding jobs on either a one-time basis, a recurring daily basis, or a recurring weekly basis.
- Scheduled, recurring seeding jobs that fail five consecutive times to complete are automatically deactivated.
- If either a source service, or a destination service that is being used in a scheduled seeding job becomes unavailable for use, the Scheduled tab alerts you about the service being unavailable for the scheduled seeding job, in the following manner:
    
    - The warning icon displays to the left of the service's name.
    - The service's name appears in orange text.
    - The tooltip Service is unavailable displays when you hover over the service's name.
    
    Scheduled seeding jobs having unavailable services do not execute. Should the service(s) return to being available, affected seeding jobs execute as scheduled. Here's what you can do when scheduled seeding jobs have unavailable services:
    
    - Source service unavailable – navigate to the Template Builder and edit the template by replacing its source service.
    - Destination service unavailable – you need to create a new scheduled seeding job that uses a different destination.

Scheduled seeding jobs only use the published version of a seeding template (and never a seeding template that is in Edit mode).

## The Scheduled Tab

In addition to performing the scheduling of seeding jobs in the Scheduled tab, the tab displays a table that lists all scheduled seeding jobs, both completed and future jobs. Completed scheduled seeding jobs - meaning, seeding jobs whose final, scheduled execution has occurred and their defined end date may or may not have been reached - appear grayed-out. Per table entry, the following information is provided:

- Provider: the data provider that the scheduled seeding job is defined to process, meaning either Salesforce, or ServiceNow.
- Id: a numeric identifier assigned to the scheduled seeding job. By default, table entries are sorted by Id from newest (at top) to oldest (at bottom).
- Type: an icon that identifies the template's type, the Nodes template icon.
- Template: name of the (published) seeding template for use by the scheduled seeding job (or, as used by the completed, scheduled seeding job). Click the name to display, in a new browser tab, this template in the Template Builder.
- Source:
    - Name of the service being used as the seeding source for the scheduled seeding job (or, as used by the completed, scheduled seeding job).
    - ID of the service being used as the seeding source for the scheduled seeding job (or, as used by the completed, scheduled seeding job).
- Backup: Since the Live service data is always used for ServiceNow seeding jobs, two dash characters (--) display to indicate that column info is not applicable. Using a backup of service data is not supported for ServiceNow seeding jobs.
- Destination: name of the Destination service for use by the scheduled seeding job (or, as used by the completed scheduled seeding job).
- Start Date: the seeding job’s scheduled start date and start time and scheduled recurrence (if applicable).
- End Date: either the recurring seeding job’s scheduled end date and end time or two dash characters (--) to indicate that column info is not applicable.
- Next Run: the recurring seeding job’s upcoming, scheduled execution date or two dash characters (--) to indicate that column info is not applicable.

All times provided in the table appear in your (the viewer's) local time.