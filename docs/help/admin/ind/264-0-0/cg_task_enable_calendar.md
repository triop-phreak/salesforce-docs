---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3b994625c15e8fa5189ecf4f243bdd9071ab49877e00f242e0cc2e2486c4dba
title: Enable Salesforce Calendar for Visit Scheduling (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_enable_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_enable_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5a4cba2c9dbf7e7df6c7ee8128f8921b118f8c4138bb9e9315d3326016a6bcc
description: Sales managers can view their sales reps’ calendars by enabling Salesforce Calendar. If the setting is enabled, for each visit that is created for sales reps, an event is created and added to the sales manager’s calendar. Sales managers can view existing scheduled visits on their direct reports’ calendars and schedule upcoming visits.
products:
  - Consumer Goods
release: "264"
---
# Enable Salesforce Calendar for Visit Scheduling (Base Model)

Sales managers can view their sales reps’ calendars by enabling Salesforce Calendar. If the setting is enabled, for each visit that is created for sales reps, an event is created and added to the sales manager’s calendar. Sales managers can view existing scheduled visits on their direct reports’ calendars and schedule upcoming visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Visit Settings, and select **Visit Calendar Settings**.
2. Enable **Add Visits to Salesforce Calendar**.

For each existing visit, an event is added to the sales manager’s calendar. This event provides visit details such as visit ID, start and end date/time of the visit, duration of the visit (in minutes), assigned owner, and a description of the visit.

#### See Also

- [Event](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm)