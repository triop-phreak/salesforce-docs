---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba59ec92dec64b3fdc04cc385e6a6dff6bab824cda84da0d7091328dce07cc7d
title: Set Up Site.com Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_admin_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_admin_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c95204f379130163e491c6f50e72f9a9e05bb522771e44c21f970564dbf00a26
description: Before users can access Site.com, you must allocate a Site.com feature license to each user and assign a user role at the site level. The features available when editing a site in Site.com Studio vary depending on these settings.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Set Up Site.com Users

Before users can access Site.com, you must allocate a Site.com feature license to each user and assign a user role at the site level. The features available when editing a site in Site.com Studio vary depending on these settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                and <strong>Unlimited</strong> Editions</p>
              <p style="margin-bottom:0;">Available (with limitations) in:
                <strong>Developer</strong> Edition
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32577e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32577e74 ">To create or edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32577e74 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

First, review the [Site.com feature table](https://help.salesforce.com/s/articleView?id=platform.siteforce_features.htm&release=264.0.0&type=5 ">Site.com Studio features vary depending on feature license, user role, and permissions.") for detailed information on the feature license, permissions, and role required for each user.

After you’ve determined the appropriate access level required:

1. Allocate a feature license to the user by editing the user’s profile. To allocate:
    
    - A Site.com Publisher feature license, select the **Site.com Publisher User** checkbox.
    - A Site.com Contributor feature license, select the **Site.com Contributor User** checkbox.
    
    After you allocate a feature license, users can access Site.com in the Lightning Platform app menu in the Salesforce header.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note If the checkboxes don't appear, verify that Site.com is enabled for your organization. See [About Site.com Feature Licenses](https://help.salesforce.com/s/articleView?id=platform.siteforce_perm_license_about.htm&release=264.0.0&type=5 "To access Site.com, each user in your organization must have a Site.com feature license.").
2. Ensure the View Setup and Configuration permission is enabled. All users who create or edit websites in Site.com Studio need this permission.
3. Additionally, ensure that at least one user in your organization has both a Site.com feature license and the Manage Users permission. This way, someone can always reallocate user roles if a site’s users are accidentally deleted.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_warning.png)
    
    Warning The Manage Users permission is powerful. It allows a user to manage all other users in your organization and not just Site.com.
4. [Add users and assign user roles](https://help.salesforce.com/s/articleView?id=platform.siteforce_perm_roles_manage.htm&release=264.0.0&type=5 "After you create a site, you can add other users and assign roles to them.") within a site. (When a user with the Site.com Publisher feature license creates a site, the user is automatically allocated the role of site administrator at the site level.)

The feature license, permissions, and user role all determine what a user can do in each site. For example, to create an administrative user who can manage all sites in your organization, assign a Publisher feature license and assign the role of site administrator at the site level.

For users who need only limited access to edit site content, but no administrative access, assign a Contributor feature license and a contributor role at the site level.

Alternatively, to create a user who can manage roles in a site, but without the ability to publish, assign a Publisher feature license, the Manage Users permission, and the designer role at the site level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Any records created by unauthenticated guest users via a Site.com Site has the Site Guest User as the record's owner. Each site has one Site Guest User.

#### See Also

- [About Site.com User Roles](https://help.salesforce.com/s/articleView?id=platform.siteforce_perm_roles_about.htm&release=264.0.0&type=5 "Each Site.com user must have a user role assigned at the site level, which controls what each user can do in a site. Users can have only one role per site, but their roles can vary between sites. For example, a person can be a site administrator on one site and a contributor on another.")