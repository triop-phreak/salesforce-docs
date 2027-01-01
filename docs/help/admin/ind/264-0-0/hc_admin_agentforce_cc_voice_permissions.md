---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b65ff21f8ca04fe56715c78be839bd556fb03d49d62ef9e9afd931b76da52cd
title: Assign Agentforce Voice User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_voice_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_voice_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9122d0d8be7e98e782c93e78fc2fdf402f1478d731e9e0c57446d8ca20a077d
description: To let your reps take over calls that Agentforce Voice escalates, assign the required permission sets to each rep who handles voice calls.
products:
  - Health
release: "264"
---
# Assign Agentforce Voice User Permissions

To let your reps take over calls that Agentforce Voice escalates, assign the required permission sets to each rep who handles voice calls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193478e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193478e68 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193478e68 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Agentforce Voice escalates calls that fall outside its scope to a rep. Reps who take over escalated voice calls use permission sets across Health Cloud, Referral Management, and Salesforce Voice. Assign these permission sets to each rep on your escalation list.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a rep who takes escalated voice calls.
3. In **Permission Set Assignments**, select **Edit Assignments**.
4. Add these permission sets.
    
    - Agentforce Contact Center Rep (Salesforce Voice)
    - Health Cloud Appointment Management
    - Health Cloud Referral Management
    - Health Cloud Foundation
    - Health Cloud Care Plans
    - Health Cloud Utilization Management
    - Health Cloud AI Assistive Agent
    - OmniStudio User
    - Data Cloud User
5. Save your work.
6. Repeat for each rep who takes escalated voice calls.