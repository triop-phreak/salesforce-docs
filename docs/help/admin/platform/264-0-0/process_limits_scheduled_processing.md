---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7c3ae424ec448ef27c313cf0cc2a6ffe2163676a2b13477d33d9c87a7551fdc
title: How Does Salesforce Process Scheduled Actions?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_limits_scheduled_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_limits_scheduled_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 655533da7ff0566accf2f5de8cdab49a33d1a73c8e48c3660c00ac934ac1f29d
description: Understand the expected behavior for processing scheduled actions based on which type of schedule they’re associated with, whether the field changed, and whether the process was deactivated.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# How Does Salesforce Process Scheduled Actions?

Understand the expected behavior for processing scheduled actions based on which type of schedule they’re associated with, whether the field changed, and whether the process was deactivated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_limits_scheduled_processing__d4346e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_limits_scheduled_processing__d4346e347"><a name="process_limits_scheduled_processing__d4346e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

## Limits for Processing Scheduled Actions

- An org can process up to 1,000 groups of scheduled actions per hour.
    
    Each group of scheduled actions is associated with a schedule, such as “3 days from now.” When a schedule is processed, the associated actions are executed. If an org exceeds this limit, Salesforce processes the remaining schedules in the next hour.
    
    For example, an org has 1,200 groups of pending actions scheduled to be processed between 4:00 and 5:00 PM. Salesforce processes 1,000 groups between 4:00 and 5:00 PM, and it processes the remaining 200 groups between 5:00 and 6:00 PM.

## Schedules Based on the Current Time

For example: 3 days from now.

The schedule is evaluated based on the time zone of the user who created the process.

## Schedules Based on a Field Value

For example: 3 days after a case’s Created Date.

Field-based schedules behave differently for record-change processes than they do for event processes.

All Processes:

These considerations apply to both record-change processes and event processes.

- If a schedule evaluates to a time in the past, Salesforce executes the associated actions as soon as possible. Depending on how many actions Salesforce is processing at the time, actions are executed within 1 hour.
    
    For example, a process emails an opportunity owner 7 days before the close date. The process starts for an opportunity with the close date set to today, so Salesforce executes the scheduled action as soon as possible.
- If you set a schedule to **0 Days After** a date, Salesforce executes the associated actions as soon as possible after the time represented by the date field. Depending on how many actions Salesforce is processing at the time, actions are executed within 1 hour.
- If the field referenced by a schedule has a null value, Salesforce ignores the schedule and the associated actions aren’t executed.
- When a process schedules an action, Salesforce creates a flow interview record and pauses the interview until the scheduled time occurs. If the paused flow interview is deleted, Salesforce doesn’t resume the paused flow interview, and the scheduled action isn’t executed.

Record-Change Processes:

These considerations apply only to record-change processes.

When a record-change process executes a field-based schedule, Salesforce uses the field’s current value. If the value is a date/time field, Salesforce uses the time zone of the user who created the process. If the value is a date field, Salesforce uses the org’s time zone.

What Happens When the Field Value Changes?

- For processes that start when a record is created or edited:
    - Actions remain scheduled only as long as the criteria for the actions are still valid. If a record no longer matches the criteria, Salesforce cancels the scheduled actions for the record.
    - If the referenced field value changes, and the schedule hasn’t been processed, Salesforce recalculates the scheduled time for the actions using the updated field value.
        
        For example, a process emails an opportunity owner 7 days before the opportunity close date. The close date is set to 2/20/20XX, and Salesforce schedules the email to be sent on 2/13/20XX. Before the email is sent, the close date is updated to 2/10/20XX. Salesforce recalculates the scheduled time and schedules the email to be sent on 2/3/20XX.
- For processes that start when a record is created, Salesforce never reevaluates the record associated with that process. The scheduled time for the actions stays the same, even if the record no longer meets the associated criteria when the scheduled actions are executed.
- If the record or object that the schedule is associated with is deleted, Salesforce cancels the scheduled actions for the record.

Limitations for Converted Leads:

- You can’t convert a lead when an unexecuted schedule is based on one of the lead’s fields.
- When **Validation and Triggers from Lead Convert** is enabled, scheduled actions on leads aren’t executed during lead conversion.
- If a lead is converted into a campaign member before the associated scheduled actions finish, Salesforce still executes the scheduled actions.

Event Processes:

These considerations apply only to event processes.

- When an event process executes a field-based schedule, Salesforce uses the field’s current value in the time zone of the user who created the process.
- The scheduled time for the actions stays the same, even if the field value changes, the associated record or object is deleted, or the record no longer meets the associated criteria.
- If the criteria are met when the process starts, Salesforce executes the scheduled actions.

## What Happens When the Associated Process Is Deactivated?

After you deactivate a process, the scheduled time for pending scheduled actions stays the same. If a deactivated process has pending scheduled actions and the record whose field the schedule is based on is changed, Salesforce recalculates the schedule for those actions.

After a process is deactivated, Salesforce ignores all other changes to the associated records. Scheduled actions remain queued and continue to be processed on time unless the schedule is recalculated.

## What Happens When Scheduled Actions Fail?

If a scheduled action fails—for example, because the user who caused the process to start is inactive—the admin who created the process receives an email with details about the failure. Salesforce makes additional attempts to execute a failed scheduled action before canceling it.