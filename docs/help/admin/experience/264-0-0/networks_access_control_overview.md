---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e4375c9411bec292157d08e43154e447377f4d2124e273a5dc84f9791df5536
title: Apply Role-Based Access to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_access_control_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83afacd8c816ce62958154670398df1db2f5e884729af8b3c8390e7375e8d38e
description: Use role-based access to control who does what in a community, portal, or site. Assign roles to your contributors with the level of access they need in a specific experience. A contributor’s access role is specific to an Experience Builder site. A contributor can have different access roles in different sites.
products:
  - Experiences
release: "264"
---
# Apply Role-Based Access to an Experience Cloud Site

Use role-based access to control who does what in a community, portal, or site. Assign roles to your contributors with the level of access they need in a specific experience. A contributor’s access role is specific to an Experience Builder site. A contributor can have different access roles in different sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Experience Builder sites accessed through Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR and Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119270e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119270e87 ">To access Experience Workspaces or Experience Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119270e87 ">
              <ul>
                <li>View Setup and Configuration AND Create and Set Up Experiences AND be a member
                  of the site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119270e87 ">To add, remove, or change a contributor access role:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119270e87 ">
              <ul>
                <li>Create and Set Up Experiences AND be a member of the site<p>OR</p>
                </li>

                <li>Be an experience admin in that site AND be a member of the site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119270e87 ">To be a contributor with a publisher, builder, or viewer role in an Experience
              Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119270e87 ">
              <ul>
                <li>View Setup and Configuration AND be a member of the site</li>

                <li>To ensure that the limits of the role apply, Create and Set Up Experiences
                  must be disabled</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Contributors are users in your org that you add to your Experience Builder site. Specify what these contributors can do and see within the site by assigning them one of the following roles.

- Experience admin—These contributors can do just about everything in an assigned Experience Builder site. They can access Experience Builder, manage contributors, and publish the site.
- Publisher—These contributors help you build and publish the assigned Experience Builder site. They can access Experience Builder and publish the site. They can’t manage contributors. They have read-only access to the Experience Workspaces **Administration** | **Contributors** tab.
- Builder—These contributors help build and maintain the assigned Experience Builder site. They can access Experience Builder. They can’t publish the site or manage contributors. They have read-only access to the Experience Workspaces **Administration** | **Contributors** tab.
- Viewer—These contributors have read-only access to Experience Builder in an assigned site. They can view a site in Experience Builder. They can’t build, revise, or publish the site or manage contributors. They have read-only access to the Experience Workspaces **Administration** | **Contributors** tab.

In addition to these contributor roles, existing Salesforce admins have broad access to your Experience Builder sites. They can control all Experience Cloud settings and can create communities, portals, and sites.

## Considerations for Applying Role-Based Access Control

- Even if you’re an admin, you can’t update your own contributor role. To change your level of access to a site, another admin must update your role.
- Contributors assigned an access role can’t upload images to the Tile Menu component or export templates, pages, or themes from Experience Builder.
- To ensure that your contributors can access Experience Builder and Experience Workspaces in an inactive site, enable the “Modify All Data” permission.
- To limit a user’s ability to modify or publish a site, ensure that the user doesn’t have the Create and Set Up Experiences permission. Then assign that user the appropriate role.
- Contributors in your Experience Workspace can curate [Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_overview.htm&type=5&language=en_US) content from within each site and decide who sees CMS content and how it appears.
- If you use a sandbox, keep in mind that CMS workspaces are copied only to Full Copy sandboxes. Even though the Digital Experiences app is available in your Full Copy sandbox, you can’t migrate CMS content created in a sandbox to production. If you want to use CMS content beyond testing, we recommend that you create it in production.

## Add Contributors to a Site

Add users as contributors to a specific site by assigning them an access role.

1. From your site in Experience Builder, go to **Workspaces** | **Administration**.
2. Select **Contributors** (1) and click **Add Contributors** (2).
    
    ![Add contributors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_access_control.png)
3. Search users by name. Only [members of the Experience Builder](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US) site are listed.
4. Click ![Add](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/cms_access_control_plus_icon.png) next to the users that you want to add.
5. Click **Next**.
6. For each user, assign a contributor role.
    
    ![Add contributors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_access_control_add_roles.png)
7. Click **Finish**.

## Update a Contributor’s Access Role

Change a contributor’s role to increase or decrease the contributor’s level of access to a site. Experience admins can’t change their own role.

1. From your site in Experience Builder, go to **Workspaces** | **Administration**.
2. Select **Contributors**.
3. Click **![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_manager3.png)** next to the contributor you want to update and select **Change Role**.
    
    ![Change contributors screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_access_control_update_contributor.png)
4. Select the new contributor role, and click **Update**.

## Remove a Contributor from a Site

If a contributor leaves your company or transfers to a different team, you can remove the contributor from a site. The user is removed from the site but not from Salesforce.

1. From your site in Experience Builder, go to **Workspaces** | **Administration**.
2. Click **![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_manager3.png)** next to the contributor you want to update and select **Remove**.
    
    ![Remove Contributor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_access_control_remove_contributor.png)

After you remove a contributor from a site, the contributor can no longer access Experience Builder or Experience Workspaces for that site.

#### See Also

- [Role-Based Access in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_access_control_overview.htm&type=5&language=en_US)