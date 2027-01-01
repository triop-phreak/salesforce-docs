---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 423351f2f705ad977e4354ddd18416936c9f99f228159cc993a1168cdcbc9a03
title: About Site.com User Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_perm_roles_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_perm_roles_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f528e2b377a98c8be205b930f9fcdbaee0b11e9ec05ad22542c9052aa3485b68
description: Each Site.com user must have a user role assigned at the site level, which controls what each user can do in a site. Users can have only one role per site, but their roles can vary between sites. For example, a person can be a site administrator on one site and a contributor on another.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# About Site.com User Roles

Each Site.com user must have a user role assigned at the site level, which controls what each user can do in a site. Users can have only one role per site, but their roles can vary between sites. For example, a person can be a site administrator on one site and a contributor on another.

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
            <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table>

To manage user roles in a site, you must either be the site administrator for that site, or have a Site.com feature license and the “Manage Users” permission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Users with the “Create and Set Up Experiences” permission are assigned the role of site administrator in a community’s Site.com site. However, they don't appear in the User Roles section on the Overview tab of Site.com Studio.

Users can have one of three roles at the site level:

- Site administrator—Site administrators are users who can create and manage all site content. They can create sites, templates, style sheets, and pages, and also set up domains, publish sites, and assign user roles. This role requires the Site.com Publisher feature license.
- Designer—Designers have the same control over site content as site administrators, but they can't manage domains or publish sites. By default, they can't assign roles unless they have the “Manage Users” permission. This role requires the Site.com Publisher feature license.
- Contributor—Contributors have the most restricted access to content and can typically edit page text and images. By default, they can't assign roles unless they have the “Manage Users” permission. This role requires the Site.com Contributor feature license.

See the [Site.com feature table](https://help.salesforce.com/s/articleView?id=platform.siteforce_features.htm&release=264.0.0&type=5) for a detailed list of each user role's capabilities.

#### See Also

- [Manage Site.com Users and Roles](https://help.salesforce.com/s/articleView?id=platform.siteforce_perm_roles_manage.htm&release=264.0.0&type=5 "After you create a site, you can add other users and assign roles to them.")
- [Set Up Site.com Users](https://help.salesforce.com/s/articleView?id=platform.siteforce_admin_setup.htm&release=264.0.0&type=5 "Before users can access Site.com, you must allocate a Site.com feature license to each user and assign a user role at the site level. The features available when editing a site in Site.com Studio vary depending on these settings.")
- [Set Up the Contributor’s Studio View](https://help.salesforce.com/s/articleView?id=platform.siteforce_contrib_view.htm&release=264.0.0&type=5 "Control what your contributors can do in Site.com Studio.")
- [About Site.com Feature Licenses](https://help.salesforce.com/s/articleView?id=platform.siteforce_perm_license_about.htm&release=264.0.0&type=5 "To access Site.com, each user in your organization must have a Site.com feature license.")