---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd4fab8aea6b50b50111b61a72a5167d73e2c75dbc9ae70841dadae2c6fad41d
title: Start a Delivery Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_dsd_start_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_dsd_start_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 200c6725eb9f350494dabc68f3ccd316edd993d75abb44ed204c48864a485ec1
description: Before you leave the warehouse and start a visit, complete all the Start Tour Activities. Until these activities are completed, you can't execute the visits in the tour.
products:
  - Consumer Goods
release: "264"
---
# Start a Delivery Visit

Before you leave the warehouse and start a visit, complete all the Start Tour Activities. Until these activities are completed, you can't execute the visits in the tour.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22647e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22647e62 ">To begin a visit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22647e62 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile
                App</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To start a Visit from the Tour Cockpit:
    - On the Your Visits card, from the context menu for a visit, tap **Start**
    - On the View Agenda page, from the context menu for a visit, tap **Start**.
2. Alternatively, to start a visit from the Delivery Cockpit:
    - On the Delivery Cockpit header, tap **Start Visit**.
    - On the Visit Summary card in the Delivery Cockpit, tap **Start Visit**.

After you start a visit, the status of the visit changes to In Progress and is shown on the Visit Summary card of the Delivery Cockpit. The visit status icon changes on Your Visits card of the Tour Cockpit and the Consumer Good Cloud app updates the Actual Start Time on the Visit Summary card. You can now execute the visit in progress by completing a delivery.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note You must complete the In-progress visit before you can start another visit for the current tour. Also, at a time, you can have only one visit in progress across multiple tours.