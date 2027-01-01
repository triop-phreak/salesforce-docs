---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c75f3785a5c3804948f1a5f5574c2260bd3b30c0c514e7a2264c58c74b431c5
title: Assign an Experience Cloud Site Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_community_manager_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_community_manager_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d654df752c8f568ddf1af119ba48ce802516154dd0d115cc7ee2164e59f8fb7
description: To assign a user as an Experience Cloud site manager, give them the Manage Experiences permission.
products:
  - Experiences
release: "264"
---
# Assign an Experience Cloud Site Manager

To assign a user as an Experience Cloud site manager, give them the Manage Experiences permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34312e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34312e70 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34312e70 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Experience Cloud site managers must be internal site users. Site managers require the Manage Experiences permission so that they can access Experience Workspaces.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note To enable Experience Workspaces, go to **Digital Experiences** | **Settings**.

1. From Setup, in the Quick Find box, enter Permission Sets, select **Permission Sets**, and then click **New**.
2. Create a permission set for the Manage Experiences permission.
3. Go to **System** | **System Permissions**, and click **Edit**.
4. Select **Manage Experiences**, and save your changes.
5. From Setup, in the Quick Find box, enter Users, and then select **Users**.
6. Add the new permission set to the managing user’s Permission Set Assignments related list.

The user can now manage the site through Experience Management or Experience Workspaces.