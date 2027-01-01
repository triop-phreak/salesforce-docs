---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c745a5f0dd6b4884a677abadd743962fc1bd5a9217991d6fc2b5c5a05b5859
title: Archive Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abd376d27c2d20c4b57dcf132454bc0d2a59b497ce3d3ff0d79e1027c4e2afe1
description: Various limitations and unsupported features for archiving, unarchiving, and other functionalities within the Archive app, including policy record limits, object exclusions, and operational constraints.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Archive Limitations

Various limitations and unsupported features for archiving, unarchiving, and other functionalities within the Archive app, including policy record limits, object exclusions, and operational constraints.

## Archive Policy Record Limits

A single archiving policy is restricted to 2 million root records.

Users who archive more than 2 million records are recommended to set multiple archive policies at complimentary time intervals with the same SOQL.

When setting multiple policies with the same SOQL, or policies with the same date range, make sure to schedule them to run at different times to avoid conflicts.

These objects aren't supported in Archive.

- Big Objects
- ContentDocument links to a ContentVersion with `FileType='SNOTE'`, and the file contains an `img` tag.
- ContentNotes with files or attachments
- MacroUsage
- Non-Deletable Objects
- Orders where Status is set to `Active`
- Objects Without Relationship Names

## Unarchiving

Unarchiving is only available for Root Objects. When you unarchive a root object, Archive also restores all lookup records that were archived with it.

Some items are unsupported, excluded, or changed when you unarchive:

- An Account with an Inactive Account Team Member.
- A Case with an Inactive Case Team Member.
- FeedItems
- ActivityFieldHistory objects aren't supported for unarchiving or exporting.
- Oversized EmailMessage HTML Body fields.
- Embedded Images in Unarchived Emails: When you unarchive an email message that contains inline images, the images don't display in the restored record. The unarchive process creates a new email record with a unique ID. Because the inline image links in the HTML body point to the original record's ID, the connection to the images is broken.
- Source Field on Unarchived Emails: Unarchiving an email message creates a new record. Salesforce doesn't allow the Source values "Migrated Captured Email" and "Migrated Captured Email Header Only" on a new record. If the archived email message has either value, Archive clears the Source value from the new record. To see the original value, download **Execution Details** for the unarchive activity on the Activities tab.

## Knowledge Articles

Archive actions are only supported when these criteria are met.

- You have Salesforce Knowledge enabled. For more information, see [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&type=5&language=en_US).
- There's only one version of the knowledge article.
- Articles are without translations.

## Recurring Activities

- When archiving a task or an event as a root, the task or the event is part of the series. Simply, when archiving recurring tasks or events, the archive includes all future tasks and events in the series, even if they aren't part of the original SOQL.
- When archiving a root where the child records are part of a recurring series, only the child is deleted, not the entire series.
- To delete the series, define the policy on the task or event.
- Unarchive of recurring Tasks and Events are archived without the series flag and their relation to the Task or Event root record.
    
    These fields appear empty as they refer to a series that has been broken.
    
    Events
    
    - `IsRecurrence`
    - `IsRecurrence2`
    - `IsRecurrence2Exception`
    - `Recurrence2PatternStartDate`
    - `Recurrence2PatternText`
    - `Recurrence2PatternVersion`
    - `RecurrenceActivityId`
    - `RecurrenceDayOfMonth`
    - `RecurrenceDayOfWeekMask`
    - `RecurrenceEndDateOnly`
    - `RecurrenceInstance`
    - `RecurrenceInstance`
    - `RecurrenceMonthOfYear`
    - `RecurrenceTimeZoneSidKey`
    - `RecurrenceType`
    
    Tasks
    - `IsRecurrence`
    - `RecurrenceActivityId`
    - `RecurrenceDayOfMonth`
    - `RecurrenceDayOfWeek`
    - `RecurrenceInstance`
    - `RecurrenceInterval`
    - `RecurrenceMonthOfYear`
    - `RecurrenceRegeneratedType`
    - `RecurrenceStartDateOnly`
    - `RecurrenceTimeZoneSidKey`
    - `RecurrenceType`

## Deleted Objects

Deleted Objects aren't supported for Archive Search or the Archive component. To be referenced in Archive Search or the Archive component, Objects must be live.

## Objects Excluded from Archive Search

Some objects are excluded from Archive Search by default and don't appear as searchable options, even when you include the object in an archive policy and its records are archived.

- Objects with the standard suffixes `Feed`, `History`, `Relation`, `Role`, and `Share`
- `LiveChatTranscriptEvent`

## Archive Component Search Layout Constraints

The Archive Component Search Layout is subject to specific Salesforce Platform security and data volume constraints.

- Including the Activity ID field in the component search layout for EmailMessage records can cause system errors in orgs with high data volumes. Typically, these errors occur in orgs with more than 100,000 distinct activity references.
- To view the Activity ID field in the component, assign users the **View All Data** user permission. With this permission, the system can bypass sharing rule evaluations for polymorphic fields, such as `WhoId` or `WhatId`.
- If your users don’t have the **View All Data** permission, remove the Activity ID field from the `EmailMessage` component search layout. Removing this field makes sure that all other fields in the component display correctly.

## File Size Limits

- The maximum size for viewing and downloading an archived file is 2 GB.
- There's no file-size limit for archiving and unarchiving files. The 2-GB limit applies only to viewing and downloading.
- For archived files larger than 2 GB, we recommend exporting to an AWS S3 bucket.
- If a download stops due to a timeout, click Resume to continue the download. The download remains resumable for up to 15 minutes after the timeout, after which you restart the download.
- The download process is limited to 15 minutes.

#### See Also

- [Archive ActivityFieldHistory](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_policies.htm&release=264.0.0&type=5 "To select specific records for archiving, define filters, schedule a process, and set data retention periods, create a policy in the Archive app.")
- [Archive EmailMessages with Related Tasks](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_policies.htm&release=264.0.0&type=5 "To select specific records for archiving, define filters, schedule a process, and set data retention periods, create a policy in the Archive app.")
- [Unarchive Oversized EmailMessages](https://help.salesforce.com/s/articleView?id=xcloud.archive_unarchive_from_archive_search_or_widget.htm&release=264.0.0&type=5 "Restore archived records to your Salesforce org from Archive Search or the Archive component in the Archive app. Unarchive a root record with its related child records, or unarchive up to 1,000 records of one object type at once from Archive Search.")
- [Non-Deletable Objects](https://help.salesforce.com/s/articleView?id=xcloud.archive_objects_excluded_from_archive.htm&release=264.0.0&type=5 "Objects excluded from the Archive app fall into one of these categories: non-deletable and non-queryable objects, or objects without relationship names.")
- [Objects Without Relationship Names](https://help.salesforce.com/s/articleView?id=xcloud.archive_objects_excluded_from_archive.htm&release=264.0.0&type=5 "Objects excluded from the Archive app fall into one of these categories: non-deletable and non-queryable objects, or objects without relationship names.")