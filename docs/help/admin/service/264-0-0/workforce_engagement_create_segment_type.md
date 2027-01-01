---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fcd0493986c123d05a8ea73d024f33cf200111e3719bc6d18e4581a4a3e931c
title: Create a Shift Segment Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_segment_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_segment_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f11bd68be0eaa70e5703d88bbf4867f321f0dbcb5c0e09859b11494685cfb98c
description: A shift segment type represents an activity that's performed by a support rep during the workday. A segment type can be a work activity (chat, email, or phone call), non-work activity (meeting or training), or break (break or lunch). In Workforce Management, a shift segment type can also specify an adherence threshold to help ensure that support reps are working on the correct assignment.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Shift Segment Type

A shift segment type represents an activity that's performed by a support rep during the workday. A segment type can be a work activity (chat, email, or phone call), non-work activity (meeting or training), or break (break or lunch). In Workforce Management, a shift segment type can also specify an adherence threshold to help ensure that support reps are working on the correct assignment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

**User Permissions Needed**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To view, create, and edit shifts and shift segments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Shift Scheduling</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Workforce Engagement Planner</p>
            </td>

          </tr>
        </tbody>
      </table>

**Steps for Omni-Channel Queue-Based Routing Customers**

1. From Setup, in the Quick Find box, search for and select **Shift Segment Types**.
2. Click **New**.
3. Name your shift segment type.
4. To make your shift segment appear in the Shift Segment Type dropdown menu, select the **Active** box.
5. Select a category.
    - Work represents working on customer-facing channels, like email or chat.
    - Non-Work represents a work-adjacent activity, like a team meeting or a training.
    - Break represents a lunch break or a shorter break.
6. Select a service presence status. This field indicates the work activity that a support rep is assigned during this shift segment.
7. Select an adherence threshold. This field indicates the number of minutes that a support rep can be working in a different service presence status than the one associated with the assigned shift segment. If a support rep works outside of the assigned service presence status longer than the adherence threshold time, the support rep becomes out of adherence. The planner is notified in the Team Management View.
8. Select the shift segment type's color for the Team Management View.
    
    Out-of-adherence indicators appear in red, so don't choose red.

After you create the shift segment types, add them to shift segments that can be assigned to a support rep.