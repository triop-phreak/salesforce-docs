---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7aaaa29db3a4988c205a965394eeab30e7178e31455378ba17743975b0dcc11b
title: Partner User Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_partner_roles_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_partner_roles_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db8fdaad59d64f2a2dc5946ab489a198c7b13541cb6805facc2d4a37c9834a38
description: When you enable the first external user on a partner account, a user role hierarchy is created for that account. This role hierarchy rolls up to the account owner (typically, the channel manager). The three roles in this hierarchy are Partner User, Partner Manager, or Partner Executive. When you create contacts on the partner account and convert them to external users, assign one of these roles to them.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Partner User Roles

When you enable the first external user on a partner account, a user role hierarchy is created for that account. This role hierarchy rolls up to the account owner (typically, the channel manager). The three roles in this hierarchy are Partner User, Partner Manager, or Partner Executive. When you create contacts on the partner account and convert them to external users, assign one of these roles to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25666e79">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">To manage partner users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">Manage External Users</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">To create, edit, and delete profiles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">Manage Profiles and Permission Sets</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">To create, edit, and delete page layouts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">To set field-level security:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">
            <p>Manage Profiles and Permission Sets</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">To set sharing rules:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25666e79 ">Manage Sharing</td>

        </tr>
      </tbody>
    </table>

The Partner User role rolls up to the Partner Manager role, which rolls up to the Partner Executive role. The Partner Executive role rolls up to the Channel Manager role. Partner users can view and edit all data owned by or shared with users below them in the hierarchy, regardless of the org's sharing model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Changing this setting doesn’t affect the number of roles for existing accounts. For example, let's say you start with one partner role in your org, and create partner accounts with just one role. Then you increase the number of roles to three. The partner accounts created with one role continue to have just one, even after you change the default number of roles.

The role names include the partner account name. For example, the partner account name is Acme. The three roles created for the Acme account are Acme Partner User, Acme Partner Manager, and Acme Partner Executive. If the ownership of a partner account is changed to another channel manager, the partner user role is moved to that location in the role hierarchy.

We recommend that you [reduce the number of roles to one](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_settings.htm&type=5&language=en_US). Grant [super user access](https://help.salesforce.com/s/articleView?id=platform.networks_customer_super_user_access.htm&release=264.0.0&type=5 "Enable super user access so that users with Partner Community or Customer Community Plus licenses in your sites can access more records and data.") to partner users if you want them to see other partner users’ data.

For large Salesforce orgs, we also recommend that you move your partner roles to a separate branch in your role hierarchy. Then, grant the partner users access to the partner account with a sharing rule. This configuration improves performance for realignment operations when there are account owner changes.

You can delete partner roles, in which case the roles are renamed to maintain the hierarchy. For example, if the Manager role is deleted from a three-role hierarchy of Executive, Manager, and User, then the Executive role is renamed to Manager. The object ID remains the same. When you create a partner role, it’s automatically placed at the top as a parent. You can delete multiple roles in bulk for better performance. For example, if most of your users are assigned the User role, you can delete the Executive and Manager roles. For more information on deleting partner roles, see the SOAP API Developer's Guide.

Portal user roles aren’t included on the role hierarchy setup page. You can access portal user roles from the user’s detail page. You can edit the Label, Role Name, and Description fields on the user role. Contact Salesforce Support to enable editing on system-maintained portal user role fields.

#### See Also

- [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&release=264.0.0&type=5 "The following licenses are used for external users: Customer Community, Customer Community Plus, Partner Community, External Apps, External Identity, and Channel Account.")