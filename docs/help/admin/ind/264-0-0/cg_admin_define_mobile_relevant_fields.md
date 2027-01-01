---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd810e045815d971e429f5c229f368d6a58287ad53f994ee5477847e208acd56
title: Define Mobile Relevant Fields for the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_define_mobile_relevant_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_define_mobile_relevant_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6801bf63f5f59a62e50889589517eafc3bfddfeeb376abab3c8aed24df6d13e8
description: Sync only those fields that are required for use on the mobile app. It’s easy to sync objects to mobile devices by adding the mobile relevant fields to field sets.
products:
  - Consumer Goods
release: "264"
---
# Define Mobile Relevant Fields for the Consumer Goods Offline Mobile App

Sync only those fields that are required for use on the mobile app. It’s easy to sync objects to mobile devices by adding the mobile relevant fields to field sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42018e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42018e64 ">To define a mobile relevant field</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42018e64 ">
              <p>CGCloud Business Admin </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

To optimize synchronization engine and device performance and data storage, sync to the mobile device only the fields that are necessary for the mobile app. For example, a sales rep doesn’t need the fields used by reports in platform dashboards or the fields from the AppExchange apps that aren’t available in the mobile app. If the feature in the mobile app uses only a small subset of the fields in an object, then define only those fields in a field set as relevant for the mobile app.

1. From the object management settings, open the object that you want to sync to a mobile device.
2. In the Field Sets section, click **New**.
3. In the Field Set Label and Field Set Name fields, enter MobilityRelevant.
4. In Where is this used, enter Used to define fields relevant for the mobile app.
5. Drag and drop the fields that you want to sync to the mobile device to the **In the Field Set** box.
6. Save your changes.