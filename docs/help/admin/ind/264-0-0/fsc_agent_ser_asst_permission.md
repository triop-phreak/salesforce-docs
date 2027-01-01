---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ffb422d6c74b6fae6ecd067a7e829fe2b2c89209aa05d4cda07dccef9269d16
title: Authorize Your Users to Use Agentforce Banking Service Employee Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4e6154cd86ed78247452113543eeef6ebf93b092cd793067c5d11e8b1b13aae
description: Give your service reps access to appropriate fields, subagents, and actions associated with the Banking Service Employee Assistance by assigning permissions to users.
products:
  - Financial Services
release: "264"
---
# Authorize Your Users to Use Agentforce Banking Service Employee Assistance

Give your service reps access to appropriate fields, subagents, and actions associated with the Banking Service Employee Assistance by assigning permissions to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193859e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193859e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193859e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193859e72 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193859e72 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign permission set licenses.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. In the list view, click the user’s name to view the user details page.
    3. Scroll down to the Permission Set Assignments section, and then click **Edit Assignments**.
    4. Select **FSC Service, Industry Service Excellence, Omnistudio User, Prompt Template User, and Einstein for Financial Services** permission sets, and then click **Add**.
    5. Save your changes.
2. Configure field-level security for the Case Source field on the Case object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Case, and then select **Case**.
    3. Select **Fields & Relationships**.
    4. Select **Case Source**, and click **Set Field-Level Security**.
    5. Select **Visible** and deselect **Read-Only** for the profiles.
    6. Save your changes.