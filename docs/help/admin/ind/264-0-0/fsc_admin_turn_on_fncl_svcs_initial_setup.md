---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4c7e4f81ab11932c2942cb1f9b8adb0578b11b2685f4cd4aebfc2aa8c04bcbb
title: Turn On Financial Services Initial Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_turn_on_fncl_svcs_initial_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_turn_on_fncl_svcs_initial_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b23941cbf96e8efa17b4c4687db89dfc546c095830751300d3a6b618ff14746
description: Turn on the platform services that Financial Services Cloud requires, and assign the admin permission sets you need, all in one automated step.
products:
  - Financial Services
release: "264"
---
# Turn On Financial Services Initial Setup

Turn on the platform services that Financial Services Cloud requires, and assign the admin permission sets you need, all in one automated step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d240387e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240387e72 ">To turn on Financial Services Initial Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240387e72 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Manage Users</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Assign Permission
                Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the gear menu, select **Salesforce Go**, and then search for **Financial Services Initial Setup**. Or, from the Home page, select the **Financial Services** pill, and then find it under **Get Started**.
2. To open the setup page, click **Keep Going**.
3. Review the disclaimer about the impact of automation, and then click **Turn On**.
    
    Wait for each action to complete. When all steps show as complete, the automated setup is done.

When you turn on Financial Services Initial Setup, these configurations are completed for you.

- **Contacts to Multiple Accounts** is enabled, so relationship models can separate person contact records from account relationships.
- **Context Services** is enabled, so agents and flows are grounded in the right Financial Services Cloud records.
- **Business Rules Engine (BRE)** is turned on, so declarative rules drive consistent decisions across channels.
- **Omnistudio** is enabled, so guided Financial Services Cloud experiences can use Omnistudio runtime components.
- **Admin permission sets** are assigned to you, so you can configure Financial Services Cloud features.
- **Document Generation** is enabled, so you can generate statements, disclosures, and customer correspondence. This step is optional.