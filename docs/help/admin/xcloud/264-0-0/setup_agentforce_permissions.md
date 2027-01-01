---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a364f7d72b33cfd283f2ebb036aee1d4672833e05a7914b263da2a1b7cda41d
title: Grant Permissions to Use Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e0259de2dec392c6a63526911c4f84084881c06f5fdecc252c8b5b2b0a2a3c0
description: Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Grant Permissions to Use Setup with Agentforce

Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d147945e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147945e77 ">To use Setup with Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147945e77 ">Review the permissions and setup steps in this topic.</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Set Groups, and then select **Permission Set Groups**.
2. Set the list view to **All Permission Set Groups**.
3. Click **Setup with Agentforce User**.
    
    The Setup with Agentforce User permission set group is a bundle of the Prompt Template User and Use Setup with Agentforce permission sets.
4. Click **Add Assignments**.
5. Select your users, including yourself if you plan to use Setup with Agentforce, click **Next**, and then click **Assign**.
6. Assign additional user permissions or permission sets as needed for specific tasks in Setup with Agentforce. For required permissions, see [Explore What Setup with Agentforce Can Do](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_capabilities.htm&release=264.0.0&type=5 "Review all the available features and tasks that Setup with Agentforce supports. Setup with Agentforce can assist with many common administrative tasks in Setup to help streamline your work and increase efficiency.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note As a Salesforce security best practice, we recommend using permission sets and permission set groups to grant users only the permissions that they require.
7. Tell all assigned users to refresh their browsers for the permission changes to take effect.