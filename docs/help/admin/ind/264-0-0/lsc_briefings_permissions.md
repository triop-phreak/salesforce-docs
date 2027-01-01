---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a6c30289dd15cf66182df09e5ffee2734175b8e86fdc23e2cbd32413786e923
title: Clone and Assign Permission Sets for Briefings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_briefings_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7e1284595851f6d2c7d7b293f88198145f24f8391c6a1c053fe4de6b02d12a7
description: Clone the built-in permission sets for admins and end-users, enable the required system permissions, and assign them to users based on their roles to access Briefings.
products:
  - Life Sciences
release: "264"
---
# Clone and Assign Permission Sets for Briefings

Clone the built-in permission sets for admins and end-users, enable the required system permissions, and assign them to users based on their roles to access Briefings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here's the list of permission sets:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187235e63">Admin</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d187235e66">User</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d187235e63 ">Health Cloud Starter</td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d187235e66 ">Health Cloud Starter</td>

          </tr>
          <tr class="">
            <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d187235e63 ">Life Sciences Commercial Admin</td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d187235e66 ">
              <p>Life Sciences Field Sales Representative</p>
              <p>OR</p>
              <p>Life Sciences Key Account Management</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Life Sciences Field Medical</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d187235e63 ">Prompt Template Manager</td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d187235e66 ">Prompt Template User</td>

          </tr>
          <tr class="">
            <td data-label="Admin" class="slds-cell-wrap" style="vertical-align:top;" headers="d187235e63 ">Access Life Sciences Customer Engagement Agentforce</td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d187235e66 ">Access Life Sciences Customer Engagement Agentforce</td>

          </tr>
        </tbody>
      </table>

To learn more about permission set assignments, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    
    You can also access the setup page for permissions from Life Sciences for Customer Engagement Setup guided flow in your Salesforce org.
2. Clone the Life Sciences Commercial Admin permission set.
3. Enter a new label and API name for the permission set and click **Save**.
4. If necessary, enter the description, and save your changes.
5. Click the label of your cloned permission set, and click **System Permissions**, and then click **Edit**.In Permission Sets Setup page, select **Manage Briefings**, and save your changes.
6. Similarly, clone the Life Sciences Field Sales Representative permission set.
    1. After you save your cloned permission set, click the label of your cloned permission set, and click **System Permissions**, and then click **Edit**.
    2. In Permission Sets Setup page, select **Use Briefings**.
        
        If this system permission isn’t enabled, users can’t access the Briefings icon in the Life Sciences Cloud Mobile app, regardless of any other config.
7. Assign permission sets to users according to their roles.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the user who you want to assign the permission set license to.
    3. In the Permission Set License Assignments related list, click **Edit Assignments**.
    4. Select the required permission sets to assign depending on the user role.
    5. Save your changes.