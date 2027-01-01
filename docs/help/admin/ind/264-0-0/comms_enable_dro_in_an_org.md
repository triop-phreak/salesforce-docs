---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 735ee568c9c8560ebf496926d9c8888741331ceee78e79cea37b779cd1ce9979
title: Enable CME - DRO Interoperability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_dro_in_an_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_dro_in_an_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12d5539a4cd48aab244c28efdbeffeb6396635cf8ee663bd4f06410c9d2e5596
description: This configuration activates the Dynamic Revenue Orchestrator (DRO) and Inflight features for managing complex order fulfillment and mid-stream changes. It grants necessary user permissions for designing and applying workflows while enabling CME DRO Interop.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable CME - DRO Interoperability

This configuration activates the Dynamic Revenue Orchestrator (DRO) and Inflight features for managing complex order fulfillment and mid-stream changes. It grants necessary user permissions for designing and applying workflows while enabling CME DRO Interop.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d145366e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145366e70 ">Set of permissions required for CME-DRO Setup: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145366e70 ">RevenueLifecycleManagementAddOn</td>

          </tr>
        </tbody>
      </table>

The steps to add permissions and setup DRO in the customer's org.

1. Log in to the org.
2. In Setup, find and select **Dynamic Revenue Orchestrator**.
3. On its Settings page, turn on DRO and then turn on **Inflight**.
4. From Setup, in the Quick Find box, enter Users, and select the user.
5. Select the permission set for the user and assign the listed permissions:
    1. DRO Admin User
    2. Fulfillment Designer
    3. Fulfillment Manager or Operator
    4. Save Transactions and Fulfillment User
6. Go to the **Vlocity CMT Administration** tab and click **Enable Features**.
7. Find and select **CME DRO Interop** setting.

![CME DRO Interop Feature](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comm_cme_dro_feature.png)