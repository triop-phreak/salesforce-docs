---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6fd0fce6333cf5248a6ce0e81a82dce293c33cb710a1d3700f107f5e0c7e9a6
title: Remove a Contributor from a CMS Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_access_control_remove_contributor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_access_control_remove_contributor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3407176931db126e30bcf5c1ad149849822321dd4c7c57a344dd8bbfbb5ebd0
description: If a contributor leaves your company or is transferred to a different team, you can remove the contributor from a CMS workspace. The user or public group is removed from the workspace but not from Salesforce.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Remove a Contributor from a CMS Workspace

If a contributor leaves your company or is transferred to a different team, you can remove the contributor from a CMS workspace. The user or public group is removed from the workspace but not from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12398e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12398e75 ">To manage contributors in a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12398e75 ">A CMS workspace contributor role of content admin</td>

          </tr>
        </tbody>
      </table>

1. In the Digital Experiences app, go to CMS Workspaces and open the appropriate workspace.
2. On the Contributors tab, click the down button and select **Remove**.
    
    ![Remove Contributor Screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_access_control_remove.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)
    
    Note To prevent you from accidentally removing your access to a workspace, you can’t edit or remove your own contributor role. To change your level of access, another admin must update your role.

After you remove a contributor from a CMS workspace, the contributor can no longer access that workspace.

#### See Also

- [Role-Based Access in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&type=5&language=en_US)
- [Control Chatter Access Through Permission Sets](https://help.salesforce.com/articleView?id=collab_pbr_perm_sets.htm&type=5&language=en_US)