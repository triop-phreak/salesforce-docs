---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4d812971bd558d33faa6e9a2d7a8fb36caf639536611f5055c5768ab94f215e
title: Use the Assign Support Entitlement Template Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_ba_flow_entitlement.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_ba_flow_entitlement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ee5bbd13249ab64d5b3ebe75224bd3f92cea9b245d8c8bad6727a1ad4a21a44
description: Use this template flow in a Benefit Action to assign support Entitlement to eligible members.
products:
  - Loyalty Management
release: "264"
---
# Use the Assign Support Entitlement Template Flow

Use this template flow in a Benefit Action to assign support Entitlement to eligible members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43537e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43537e66 ">To use the template flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43537e66 ">Loyalty Management</td>

          </tr>
        </tbody>
      </table>

This flow creates or updates support Entitlement for a loyalty program member based on the benefit’s eligibility criteria. For example, when a member upgrades from the Silver to the Gold tier, a new Entitlement is created. The Entitlement record’s ID is saved against the member benefit. When a member retains their tier, the Support Entitlement record’s end date is updated to the tier’s expiration date. When the benefit no longer applies, the Support Entitlement record’s end date is updated to the benefit’s end date.

1. To see the template flow, in Flow Builder, go to Assign Support Entitlement flow.
2. If necessary, update the flow, and click **Save As** to save it as a new flow.
3. Activate and use the flow.

After you create the flow, create a Benefit Action. Select the updated flow while executing the Benefit Action. As needed, update the other fields and input variables of the Benefit Action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To add benefit actions to the Assign Support Entitlement flow, you need either the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled in your org.