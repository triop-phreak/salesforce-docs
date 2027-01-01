---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b611a575281c5d644c4a54cf47e92e11e0ce1fb6aa23024a129ddad0fe5f667
title: Task Escalation Limits and Considerations in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_task_escalations_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_escalations_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be8a60d68ad90334740eebabc30e1815c48e3a071db66300273675af798e5e03
description: Review limits and considerations for task escalations in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Task Escalation Limits and Considerations in Regrello

Review limits and considerations for task escalations in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d34396e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34396e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Escalation Limits

- You can configure a maximum of five escalations per task.
- Only standard and approval tasks support escalations.
- You can't escalate to an AI agent.
- Your workspace integrations determine available escalation people options.

## Tasks That Start with Past Due Dates

If a task starts with a due date that's in the past, escalations trigger immediately. This can happen when:

- Dynamic due dates setting is off and upstream tasks are submitted behind schedule.
- The task due date uses a date field, and the date field's value is in the past.
- You manually update the due date to a date in the past.

## Due Date Changes and Recalculation

Regrello recalculates escalation times whenever the task's due date changes. This can happen when:

- A task starts that has a duration-based due date.
- You manually update the due date.
- You restart an expired task with a new due date.
- You resume a workflow and in-progress tasks have their due dates adjusted.

## Task Restarts

When you restart a task, Regrello recalculates escalation times based on the new due date. The escalation resend behavior depends on timing:

- Escalation sent and a new due date is earlier: Regrello doesn't resend the escalation.
- Escalation sent and a new due date is later: Regrello resends the escalation at the appropriate time.
- Escalation not yet sent: Regrello sends the escalation at the configured time based on the new due date.

Regrello doesn't remove people who were previously added as assignees or CCs through an escalation when you restart the task.

## Out of Office

If an escalation person has Out of Office configured, Regrello respects their Out of Office settings. When an escalation triggers, the escalation goes to the specified delegate. If a person was added to a task through an earlier escalation, and they configure Out of Office settings, the escalation passes to the delegate.

To configure out of office settings, see [Set Up Out of Office Settings in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_settings_personal_out_of_office.htm&release=264.0.0&type=5 "Configure out of office settings to automatically delegate tasks while you’re away in Regrello.").

## Duplicate Escalation People

If the escalation person is the same as an original assignee or CC, they still receive the escalation email. The escalation path takes precedence over the original assignment. This behavior allows blueprint editors to configure custom reminders for tasks.

## New Assignee Notifications

If an escalation adds someone as a new assignee, Regrello doesn't send them the standard task assigned email. The escalation email contains all the necessary task information, so Regrello doesn't send a separate assignment email.

## Expired Tasks with Escalations

Tasks can have escalation paths even if you set them to expire. Escalations can trigger before the task expires, but once the task expires, no further escalations are sent.

## Escalation Errors

If an escalation person has an email that bounces, is a deactivated user, or has a blank or empty email field value, Regrello sends a message in the task activity feed identifying the problem. The message appears in red, but a problem isn't formally reported on the task.