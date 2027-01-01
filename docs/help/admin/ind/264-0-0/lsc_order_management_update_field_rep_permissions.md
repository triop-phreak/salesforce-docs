---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e1d1f5812517c5b0cbad494fa20d61c9fc99861becf2b2097492021b8892215
title: Restrict the Quote Status Field for Field Reps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_update_field_rep_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_update_field_rep_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daa8a080094cb24568369d6314f930fce2c54dda6e857f0e7bb3c986611bcc9c
description: To restrict field reps from manually changing a quote's status, set the Status field on a quote as read-only. This makes sure a quote's status changes only through the workflow action buttons.
products:
  - Life Sciences
release: "264"
---
# Restrict the Quote Status Field for Field Reps

To restrict field reps from manually changing a quote's status, set the Status field on a quote as read-only. This makes sure a quote's status changes only through the workflow action buttons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37632e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37632e66 ">To restrict the Quote Status field for field reps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37632e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, and find and select **Quote**.
2. Select **Page Layouts**.
3. Select the page layout assigned to your field rep profiles.
4. Update the Status field as **Read-Only**.
5. Save your changes.