---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebb6aa93cc552f579241d07795db6ada84bf2205dde14dc335d607dadce03c99
title: Trip List-Based Visit Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_trip_based_call_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_trip_based_call_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d730d2a0347d743ebcccb6e5284361b41ce6a4416a22eb966552335dca12d181
description: Use trip lists to plan visits based on a predefined sequence of customers. You can also use trip lists to create visits for the same customers in the same sequence on a regular basis. You can plan trip list-based visits for a specific day or week.
products:
  - Consumer Goods
release: "264"
---
# Trip List-Based Visit Planning

Use trip lists to plan visits based on a predefined sequence of customers. You can also use trip lists to create visits for the same customers in the same sequence on a regular basis. You can plan trip list-based visits for a specific day or week.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32746e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32746e63 ">To create visits from the mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32746e63 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>

          </tr>
        </tbody>
      </table>

Sales Reps can have all trip lists over a period of 28 days available on their device. The system determines the validity period of trip lists as: (Trip\_List.Valid\_From <= current date - 14 days) and (Trip\_List.Valid\_Thru >= current date + 14 days). You can plan trip list-based visits from the weekly view.

1. In the weekly view, tap the menu, and then select **Create Visits Via TripList**.
2. Drop a trip list to a day of the week.
3. Enter a date.
4. To create a visit that takes a complete day, tap **All Day**.
5. To change the visit type, tap **Call Type**, and then select a different template.
6. Confirm your selection.
    
    If the trip list is valid for the selected date, the system creates a visit for each day of the week as specified in the trip list. For each customer of the trip list, the system creates a visit based on the visit template and the customer sort order that you defined in the trip list. The system automatically assigns jobs to the visits.

- **[Create Trip Lists](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_create_trip_lists.htm&release=264.0.0&type=5)**  
    Create a predefined sequence of customers from the weekly view of the calendar.