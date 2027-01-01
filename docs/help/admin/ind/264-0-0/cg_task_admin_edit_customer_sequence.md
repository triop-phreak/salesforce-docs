---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70cd4595545cffdcc81bef38095f4a3d3a29657816fe52bf0f085370d13e475a
title: Edit Customer Sequence in Routes (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_edit_customer_sequence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_edit_customer_sequence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b21e170fa490680bd9af0652714d1a8f155292f04f958eaef190e2038e3dc53
description: Reorder the sequence of the customer in a route by providing the sequence number or use the drag-and-drop feature on the Edit Sequence page. Drivers execute the tasks and the visits for customers based on the customer sequence set in a route.
products:
  - Consumer Goods
release: "264"
---
# Edit Customer Sequence in Routes (Enhanced Model)

Reorder the sequence of the customer in a route by providing the sequence number or use the drag-and-drop feature on the Edit Sequence page. Drivers execute the tasks and the visits for customers based on the customer sequence set in a route.

### Required Editions

Make sure that multiple customers are added to a route.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52418e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52418e49 ">To edit the customer sequence:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52418e49 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>
          </tr>
        </tbody>
      </table>

When you add customers to a route, the system automatically creates a corresponding visit for each customer in the route and associates it with the tour (by using route). To determine the customer sequence and visit sequence, manage the customer sequence in a route.

1. From the App Launcher, find and select **Routes**.
2. Select a relevant route and go to the **Related** tab.
3. Click **Edit Sequence**.
4. Provide or modify the sequence number in the Sequence field, and then save your changes.
    
    The sequence number must be unique and greater than zero.