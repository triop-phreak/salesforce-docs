---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee13e342801476985c79e35d86a49c04884d768981ed8bf0845cfa80b3392e4d
title: Start a Van Sales Visit (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_start_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_start_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0327634bb7359cd808db09eecb0a0a2f4dee24b5b39dad13ae6e514e8de195f
description: Before you leave the warehouse and start a visit, complete all the Start Tour Activities. Until these activities are completed, all visits assigned to the tour are in read-only mode. Also, you can have only one visit in progress across multiple tours.
products:
  - Consumer Goods
release: "264"
---
# Start a Van Sales Visit (Enhanced Model)

Before you leave the warehouse and start a visit, complete all the Start Tour Activities. Until these activities are completed, all visits assigned to the tour are in read-only mode. Also, you can have only one visit in progress across multiple tours.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:<strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23724e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23724e67 ">To begin a visit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23724e67 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile App</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Start a Visit from the Delivery Cockpit
    - On the Delivery Cockpit header, tap **Start Visit**.
    - On the Visit Summary card in the Delivery Cockpit, tap **Start Visit**.
2. Alternatively, to start a visit from the Tour Cockpit
    - On the Your Visits card, from the context menu for a visit, tap **Start**.
    - On the View Agenda page, from the context menu for a visit, tap **Start**.

After you start a visit:

- The status of the visit changes to In Progress in the Visit Summary card on the Delivery Cockpit.
- The visit status icon changes in Your Visits card on the Tour Cockpit.
- The app updates the Actual Start Time on the Visit Summary card.

- Edit the visit in progress by creating an order.
- You must complete the in-progress visit before you can start another visit.