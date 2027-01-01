---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b5c5196a2eabdd9ee510825678ddfe2e0d37bf9298d08887dd1cd660b46837d
title: End a Delivery Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_dsd_end_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_dsd_end_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7e537450a176c91022d6a8f035b0e66d74fb40f1917b40e8cada9b8e4f3cf85
description: Complete a visit after you have finished all deliveries and other visit activities.
products:
  - Consumer Goods
release: "264"
---
# End a Delivery Visit

Complete a visit after you have finished all deliveries and other visit activities.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35491e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35491e62 ">To complete a visit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35491e62 ">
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

To complete a visit, tap the **End Visit** button on the Tour Cockpit.

When you complete a visit, the visit status changes to Complete in the Visit Summary card on the Delivery Cockpit. The visit status icon changes in Your Visits card on the Tour Cockpit. The visit details are shown in read-only mode. The Consumer Goods Cloud offline mobile app updates Actual End Time on the Visit Summary card and automatically syncs the deliveries and visit data to Salesforce (Consumer Goods Cloud desktop app).