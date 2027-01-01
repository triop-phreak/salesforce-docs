---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88a9549eafae060e84707b1e71f054c091c690b88f2464c77305fbd812adbafe
title: What Happens When a Task Escalates in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_task_escalations_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_task_escalations_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fe062be956ef7913520be23ce9a5cb89938f5316ccddf6ca9a73d30f899029e
description: Understand what happens when a task escalation triggers in Regrello.
products:
  - Cross Cloud
release: "264"
---
# What Happens When a Task Escalates in Regrello

Understand what happens when a task escalation triggers in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d25373e35">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d25373e35 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

When a task reaches its configured escalation time, Regrello automatically completes these steps.

1. Regrello adds the configured person. If the escalation type is Assign, they become an assignee. If the escalation type is CC, they become a CC person.
2. Regrello updates the task activity feed. A message shows the added people and when they were added. The message uses the term `reminder` for escalations before the due date and `escalation` for escalations after the due date.
3. Regrello sends an escalation email. All original assignees, original CCs, and escalation people receive an email explaining that the task is escalated and who was added.
4. Regrello sends an in-app notification. All original assignees, original CCs, and escalation people receive a notification that says `Super Agent escalated [Task Name]` or `Super Agent sent a reminder for [Task Name]`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Escalations respect your workspace business calendar settings. If you configure your workspace to use business days and hours, Regrello calculates and triggers escalations according to those settings as they apply to the task's time zone. To configure business calendar settings, see [Configure Your Workspace Settings in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_settings_workspace.htm&release=264.0.0&type=5 "Configure workspace-wide settings in Regrello from the Admin settings page or from the workspace name.").