---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd7a8aaa7cdd815c539e88e983d95edecb56fc614e03ae9e07c048d2940876ea
title: Change a Contributor’s Access Role
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_access_control_change_contributor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_access_control_change_contributor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fec4501fdf28cab7cce5749391105844d46c3a814ad0c7e5b2e8fc2727510b7
description: You can change a contributor’s access role to increase or decrease the level of access. A contributor’s access role is specific to a CMS workspace, so you must change the contributor’s role in each assigned workspace. Admins can’t change their own role.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Change a Contributor’s Access Role

You can change a contributor’s access role to increase or decrease the level of access. A contributor’s access role is specific to a CMS workspace, so you must change the contributor’s role in each assigned workspace. Admins can’t change their own role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4037e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4037e75 ">To manage contributors in a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4037e75 ">A CMS workspace contributor role of content admin</td>

          </tr>
        </tbody>
      </table>

1. In the Digital Experiences app, go to CMS Workspaces and open the appropriate workspace.
2. On the Contributor’s tab, click next to the contributor you want to change and select **Change Role**.
    
    ![Change Role Screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_access_control_change.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)
    
    Note To prevent you from accidentally removing your access to a workspace, you can’t edit or remove your own contributor role. To change your level of access, another admin must update your role.
3. Select the new contributor role, and click **Update**.

#### See Also

- [Role-Based Access in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&type=5&language=en_US)
- [Control Chatter Access Through Permission Sets](https://help.salesforce.com/articleView?id=collab_pbr_perm_sets.htm&type=5&language=en_US)