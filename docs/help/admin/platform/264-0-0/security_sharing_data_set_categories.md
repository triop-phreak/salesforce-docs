---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa9140d38590cfd428f6c9f3702147953160ff45ab4a5ddba50902ccd835ae24
title: Sharing Rule Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_sharing_data_set_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_sharing_data_set_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c79f20ded6145a387a36a758370c70ea8f97419f4e8638ba12a31129b44aff96
description: When you define a sharing rule, you can choose from the following categories in the owned by members of and Share with dropdown lists. Depending on the type of sharing rule and the features enabled for your organization, some categories may not appear.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Sharing Rule Categories

When you define a sharing rule, you can choose from the following categories in the owned by members of and Share with dropdown lists. Depending on the type of sharing rule and the features enabled for your organization, some categories may not appear.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
              and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=platform.security_sharing_rule_considerations.htm&amp;release=264.0.0&amp;type=5" title="Review these considerations before using sharing rules.">Sharing Rule Considerations</a> for more information on availability.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note You can’t include high-volume Experience Cloud site users in sharing rules because they don’t have roles and can’t be in public groups.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:71.42857142857143%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26431e94">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26431e97">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Managers Groups</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">All direct and indirect managers of a user.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Manager Subordinates Groups</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">A manager and all direct and indirect reports who he or she manages.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Queues</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">All records owned by the queue, excluding records owned by individual members of
              the queue. Available only in the <samp class="parmname">owned by members of</samp>
              list.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Public Groups</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">
              <p>All public groups defined by your administrator.</p>
              <p style="margin-bottom:0;">If Salesforce Experiences or
                portals are enabled for your organization, the All Partner Users or All Customer
                Portal Users group displays. These groups include all partner or customer users,
                respectively, allowed to access your site or portal, except for high-volume
                users.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Roles</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">All roles defined for your organization, excluding site and portal roles. This
              includes all of the users in the specified role.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Portal Roles</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">
              <p>
                <span id="security_sharing_data_set_categories__PortalRoles"><a name="security_sharing_data_set_categories__PortalRoles"><!-- --></a>All roles defined for your organization’s site or portal.
                  This includes all users in the specified role, except high-volume
                  users.</span>
              </p>
              <p style="margin-bottom:0;">
                <span id="security_sharing_data_set_categories__PortalRoleName"><a name="security_sharing_data_set_categories__PortalRoleName"><!-- --></a>A site or portal role name includes the
                  name of the account that it’s associated with, except for person accounts, which
                  include the user alias.</span>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Roles and Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">Deprecated. Use Roles and Internal Subordinates instead. Previously used for
              roles defined for your organization. This includes all of the users in the specified
              role plus all of the users in roles below that role.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Portal Roles and Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">
              <p>
                <span id="security_sharing_data_set_categories__PortalRolesandSub"><a name="security_sharing_data_set_categories__PortalRolesandSub"><!-- --></a>All roles defined for your organization’s site or
                  portal. This includes all of the users in the specified role plus all of the users
                  below that role in the site or portal role hierarchy, except for high-volume
                  users.</span>
              </p>
              <p style="margin-bottom:0;">A site or portal role name includes the name of the account that
                it’s associated with, except for person accounts, which include the user
                alias.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Roles and Internal Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">All roles defined for your organization. This includes all of the users in the
              specified role plus all of the users in roles below that role, excluding site and
              portal roles.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Roles, Internal and Portal Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">All roles defined for your organization. This includes all of the users in the
              specified role plus all of the users in roles below that role, including site and
              portal roles. Only available when digital experiences is enabled for your org and
              Experience Cloud site users are created with external account roles other than a
              shared person account role.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Territories</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">All territories defined for your organization.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Territories and Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">All territories defined for your organization. This includes the specified
              territory plus all territories below it.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e94 ">Guest User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26431e97 ">All unauthenticated users in a site.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&release=264.0.0&type=5 "Use sharing rules to extend sharing access to users in public groups, roles, or territories. Sharing rules give particular users greater access by making automatic exceptions to your org-wide sharing settings.")