---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64941fae0e8313315b1a3377c3b83153fdee750649de88a30b3f4143c7cab089
title: Review Flows for the Patient Booking Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_voice_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc2d9578d629beb8f9610d23dca881fc785b133ea07cc6acb28f7e61c5a5bcaf
description: To have the Patient Booking agent complete referrals and scheduling calls, review the prebuilt flows the agent template uses and verify that each flow is active.
products:
  - Health
release: "264"
---
# Review Flows for the Patient Booking Agent

To have the Patient Booking agent complete referrals and scheduling calls, review the prebuilt flows the agent template uses and verify that each flow is active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19183e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19183e68 ">To edit and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19183e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The Patient Booking Agent template ships with prebuilt flows that the agent template calls at runtime. Make sure that each flow is active before you connect the agent to Agentforce Voice.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. For each prebuilt flow that ships with the Patient Booking Agent template, select the flow name, save the flow (if prompted, save it as a new version), and then activate the flow.
    
    Review these flows:
    
    - Create New Patient
    - Get Patient Referrals
    - Identify Work Type For Patient Self Scheduling
    - Get Active Appointment Reasons
    - Verify Patient Scheduling Eligibility
    - Get Channels For Work Type ID
    - Add Patient to Waitlist