---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 555c0b96adac1f24c721a4ce984a495c37e8d559fcd407d74c9c3e7f8b0e239c
title: Create a Permission Set for Patient Healthcare Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_patient_summary_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_patient_summary_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48f46f4397fd5924b25852886023efdc4031984bb2ccd042e9e437bb47f29e72
description: Create a permission set and add permissions for using the agent that you created for patient healthcare. Assign this permission set to healthcare professionals to help them use the agent for healthcare services.
products:
  - Health
release: "264"
---
# Create a Permission Set for Patient Healthcare Agent

Create a permission set and add permissions for using the agent that you created for patient healthcare. Assign this permission set to healthcare professionals to help them use the agent for healthcare services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105756e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105756e66 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105756e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105756e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105756e66 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Assign Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **New**.
3. Enter a name, API name, and description for the permission set.
4. Save your changes.
5. In the Apps section, click **Agent Access**.
6. Click **Edit**.
7. Select the agent that you created for patient healthcare and move it to the Enabled Agents section.
8. Save your changes.
9. On the permission set page, click **Manage Assignments**.
10. Click **Add Assignments**.
11. Select the users you want to assign to the permission set, and click **Next**.
12. Click **Assign**.
13. Save your changes.

#### See Also

- [_Salesforce Help_: Agentforce for Patient Healthcare](https://help.salesforce.com/s/articleView?id=ind.hc_agentforce_patient_healthcare.htm&type=5&language=en_US)
- [_Salesforce Help_: Summarize Patient Healthcare Details Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_summarize_healthcare_details.htm&type=5&language=en_US)