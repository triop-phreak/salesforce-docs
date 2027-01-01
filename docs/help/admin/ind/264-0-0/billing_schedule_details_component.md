---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70b9365d1b772258af7fb5dc7eadc6efed3dbbf0ef8a4d07a19c9e344d12ee62
title: Add the Billing Schedule Details Component to a Group Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_schedule_details_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_schedule_details_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a9d0698e48932efd9851496d93588293832cd1eec7549fefb4daa6dee12284
description: Give billing operations and sales teams a timeline and summary metrics on the Billing Schedule Group page. In Lightning App Builder, drag Billing Schedule Details onto the page, then save and activate the page.
products:
  - Revenue Cloud
release: "264"
---
# Add the Billing Schedule Details Component to a Group Page

Give billing operations and sales teams a timeline and summary metrics on the Billing Schedule Group page. In Lightning App Builder, drag Billing Schedule Details onto the page, then save and activate the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d223784e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223784e72 ">To add the Billing Schedule Details component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223784e72 ">Customize Application</td>


          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223784e72 ">To view billing schedule timelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223784e72 ">
              <p>Billing Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

The Billing Schedule Details component shows summary metrics and a visual timeline of billing schedules in a billing schedule group. After you add the component, teams can evaluate billing outcomes and demonstrate complex billing from the Billing Schedule Group record. See [Generated Billing Schedule Details](https://help.salesforce.com/s/articleView?id=ind.billing_view_billing_sched_group.htm&release=264.0.0&type=5 "View all the key billing schedule and invoice details in the Billing Schedule Group records.").

1. Open a Billing Schedule Group record.
2. From Setup, select **Edit Page**.
3. From the Lightning App Builder components palette, drag **Billing Schedule Details** onto the page canvas.
4. Save your changes, then activate the page.