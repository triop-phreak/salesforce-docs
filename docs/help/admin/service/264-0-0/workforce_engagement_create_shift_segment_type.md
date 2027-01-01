---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c7de12e021a4c9f0305bf5f234a01e2c3412bfd34a6dd83718fbd3b379ec95a
title: Create a Shift Segment Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_shift_segment_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shift_segment_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4498841145b91c4341591120092ca93d7d72dde0be4001c570a68ae7ed39029a
description: A shift segment type represents an activity that’s performed by a support rep during the workday. A segment type can be a work activity (chat, email, or phone call), non-work activity (meeting or training), or break (break or lunch). In Workforce Engagement, a shift segment type can also specify an adherence threshold to help ensure that support reps are working on the correct assignment.
products:
  - Service Cloud
release: "264"
---
# Create a Shift Segment Type

A shift segment type represents an activity that’s performed by a support rep during the workday. A segment type can be a work activity (chat, email, or phone call), non-work activity (meeting or training), or break (break or lunch). In Workforce Engagement, a shift segment type can also specify an adherence threshold to help ensure that support reps are working on the correct assignment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">

          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184928e55">User Permissions
            Needed</th>

        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184928e55 ">To view, create, and edit shifts and shift segments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184928e55 ">
            <p>Shift Scheduling</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Workforce Engagement Planner</p>
          </td>

        </tr>
      </tbody>
    </table>

Your experience creating shift segment types depends on whether you’re using an Omni-Channel queue-based routing workflow or a non-Omni workflow.

## Steps for Omni-Channel Queue-Based Routing Customers (Workforce Engagement Only)

1. From Setup, in the Quick Find box, search for and select **Shift Segment Types**.
2. Click **New**.
3. Name your shift segment type.
4. To make your shift segment appear in the Shift Segment Type dropdown menu, select the **Active** box.
5. Select a category.
    1. Work represents working on customer-facing channels, like email or chat.
    2. Non-Work represents a work-adjacent activity, like a team meeting or a training.
    3. Break represents a lunch break or a shorter break.
6. Select a service presence status. This field indicates the work activity that a support rep is assigned during this shift segment.
7. Select an adherence threshold. This field indicates the number of minutes that a support rep can be working in a different service presence status than the one associated with the assigned shift segment. If a support rep works outside of the assigned service presence status longer than the adherence threshold time, the support rep becomes out of adherence. The planner is notified in the Team Management View.
8. Select the shift segment type’s color for the Team Management View. Out-of-adherence indicators appear in red, so don’t choose red.

After you create the shift segment types, add them to shift segments that can be assigned to a support rep.

## Steps for Shift Scheduling or Workforce Engagement Without Omni-Channel

1. From Setup, in the Quick Find box, search for and select **Shift Segment Types**.
2. Click **New**.
3. Name your shift segment type.
4. To make your shift segment appear in the Shift Segment Type dropdown menu, select the **Active** box.
5. Select a category.
    1. Work represents working on customer-facing channels, like email or chat.
    2. Non-Work represents a work-adjacent activity, like a team meeting or a training.
    3. Break represents a lunch break or a shorter break.
6. (Workforce Engagement only) Select an adherence threshold. This field works with Real-Time Adherence, which isn’t available to non-Omni customers in Workforce Engagement.
7. (Workforce Engagement only) Select the shift segment type’s color for the Team Management View.

After you create the shift segment types, add them to shift segments that can be assigned to a support rep.