---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fbc4d4bd715de8cbcdfe6d126ea2032f3a56733334a3fbdc45255fb428fcf0c
title: Notification Triggers in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_notifications_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_notifications_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf51d646a5d10fa11f6a837c9e0542c7602a0bf00bd032a7b8f64c971b0639f1
description: Reference the events that trigger notifications in Regrello, and which users receive each notification.
products:
  - Cross Cloud
release: "264"
---
# Notification Triggers in Regrello

Reference the events that trigger notifications in Regrello, and which users receive each notification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d34604e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d34604e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

The following events trigger notifications. The columns show which users receive each notification.

    
| **Event** | **Workflow Owner** | **Workflow Creator** | **Task Assignee** | **CC'd User** |
| --- | --- | --- | --- | --- |
| Workflow created | Yes | No | No | No |
| Child workflow created | Yes | No | No | No |
| Approval task starts | No | No | Yes | No |
| Standard task starts | No | No | Yes | No |
| Automation task starts | No | No | No | No |
| Approval task completes | Yes | No | Yes | No |
| Standard task completes | Yes | No | Yes | No |
| Automation task completes | No | No | No | No |
| Task message posted | Yes | No | Yes | Yes |
| Task escalated | No | No | Yes | No |
| Problem reported | Yes | No | Yes | No |
| Workflow paused | Yes | No | Yes, if configured | No |
| Workflow ends | Yes | No | Yes, if configured | No |

These notification types aren't configurable and are enabled by default:

- App mentions
- Problem reports
- Task reminder
- Task escalations
- Task rejections

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Automation tasks never trigger notifications.