---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 487815225e2c6b4ee69a95ba14cf1aa4cb4f2b0f89f7bc02c4fb9d7df689d6f8
title: Create and Activate the Orchestration Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_and_activate_orchestration_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_and_activate_orchestration_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7db09e31124671b3ad4dc6c352b8d479a4474ec55864668b5a198e57ef4ffd71
description: Create an orchestration flow that creates an insurance proof for an account, notifies service reps that the proof is downloadable, and closes the case associated with the request.
products:
  - Financial Services
release: "264"
---
# Create and Activate the Orchestration Flow

Create an orchestration flow that creates an insurance proof for an account, notifies service reps that the proof is downloadable, and closes the case associated with the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d327555e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d327555e46 ">To activate the Proof of Insurance Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d327555e46 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flow, and then select **Flow**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Click **Flow Orchestration**.
5. Search for and select the **Process Insurance Proof Request** orchestration.
6. Click **Create**, and then save your changes.
7. Enter a label, API name, and description, and then save and activate the flow.