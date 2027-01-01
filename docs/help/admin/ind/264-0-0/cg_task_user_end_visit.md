---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f99c78d9248b0ed2fa954ee709692c27141724e9ced3b18ce4918022f87e99e6
title: End a Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_end_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_end_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61d46c1fb50d2ffee29ebd87a414c1f2e75df126ac0f4857116afec9d6f0af80
description: Complete a visit after you finish all van sales orders, return orders, and other visit activities.
products:
  - Consumer Goods
release: "264"
---
# End a Visit

Complete a visit after you finish all van sales orders, return orders, and other visit activities.

### Required Editions

The tour must have at least one visit in progress having all orders completed (or canceled).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29859e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29859e48 ">To complete a visit:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29859e48 ">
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

To complete a visit, tap the **End Visit** button on the Delivery Cockpit header or the Visit Summary card. Alternatively, you can complete a visit by selecting the End option in the context menu for a visit from Your Visits card or the Visits Agenda page on the Tour Cockpit.

When you complete a visit:

- The visit status changes to Complete in the Visit Summary card on the Delivery Cockpit.
- The visit status icon changes in Your Visits card on the Tour Cockpit.
- The visit details are available in the read-only mode.
- The app updates the Actual End Time on the Visit Summary card.
- The app autosyncs the tour data to the Consumer Goods Cloud desktop app.