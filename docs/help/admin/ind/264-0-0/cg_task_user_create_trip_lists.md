---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dda01398e1404be4e7d4eabdbecf9a755d51a173b68ea64f11fc6d82cc4b00b6
title: Create Trip Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_create_trip_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_create_trip_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee96be499a04dcc1ff6ef7bccd504af4bcf364f14696b284bb7d29e1e71db83b
description: Create a predefined sequence of customers from the weekly view of the calendar.
products:
  - Consumer Goods
release: "264"
---
# Create Trip Lists

Create a predefined sequence of customers from the weekly view of the calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13777e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13777e63 ">To create trip lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13777e63 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the weekly view, tap the menu, and then select **Create Trip List**.
2. Enter a description.
3. Select a trip list type.
4. Enter the validity period of the trip list.
5. If the trip list type is Daily Schedule, edit the Day field.
6. Save your settings.
    
    The system creates the trip list record with these customer assignments:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note The system considers only the visits for planning whose status is either Planned or Completed. If you didn't create any visits for the selected week or day, then customer assignments aren't available for a trip list.
    
    - For Type Weekly: The system assigns all customers to the visit for the selected calendar week in the specified sequence and day.
    - For Type Daily: The system assigns all customers to the visit for the selected calendar day in the specified sequence.