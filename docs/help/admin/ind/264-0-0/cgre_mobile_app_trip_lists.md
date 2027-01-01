---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11256a3a53f66f09c32247c92bc12e10a008103cb480b3ceb4667c5f810385be
title: Create Trip Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_trip_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_trip_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 343d90535f5fd2d64504103867960de11236bc738afab5415646938c0a440c19
description: Create a predefined sequence of customers from the weekly view of the calendar.
products:
  - Consumer Goods
release: "264"
---
# Create Trip Lists

Create a predefined sequence of customers from the weekly view of the calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2876e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e53 ">To create visits from the mobile app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e53 ">CGCloud Sales User OR CGCloud Retail Sales User AND CGCloud Retail User</td>

          </tr>
        </tbody>
      </table>

1. In weekly view, tap the menu and select **Create Trip List**.
2. Enter a description.
3. Select a trip list type.
4. Enter the validity period of the trip list.
5. If the trip list type is Daily Schedule, edit the Day field.
6. Save your settings.

The system creates the trip list record with these customer assignments:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note The system considers only the visits for planning whose status is either Planned or Completed. If you didn't create any visits for the selected week or day, then customer assignments aren't available for a trip list.

- For Type Weekly: The system assigns all customers to the visit for the selected calendar week in the specified sequence and day.
- For Type Daily: The system assigns all customers to the visit for the selected calendar day in the specified sequence.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note In the weekly view, tap the menu, and then select **Edit Trip List** to edit or **Delete Trip List** to delete the trip list.