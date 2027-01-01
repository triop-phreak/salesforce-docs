---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26af1ca381c7fad7877aebe709ba3b1386d7c802e826323bfbdc215e78bd33f1
title: Group Member Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_group_member_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_group_member_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d7e5c5a86f02fc1e656c49d649ea86b69314eb6d09d18379d2c89ee6dc36d44
description: Many types of groups are available for various internal and external users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Group Member Types

Many types of groups are available for various internal and external users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning
              Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
              <p style="margin-bottom:0;">The member types that are available
                vary depending on your edition.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45446e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e78 ">To create or edit a public group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e78 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e78 ">To create or edit another user’s personal
              group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e78 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

When you create or edit a group, you can select the following types of members from the Search drop-down list. Depending on your organization settings, some types may not be available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45446e122">Member Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45446e125">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Customer Portal Users</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">All of your Customer Portal users. This is
              only available when a customer site or portal is
              enabled for your organization.</td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Partner Users</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">All of your partner users. This is only
              available when a partner site or portal is enabled
              for your organization.</td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Personal Groups</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">All of your own groups. This is only
              available when creating other personal
              groups.</td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Portal Roles</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">
              <p>All roles defined for your organization’s
                site or portal. This includes all users in the
                specified role, except high-volume users.</p>
              <p style="margin-bottom:0;">A site
                or portal role name includes the name of the
                account that it’s associated with, except for
                person accounts, which include the user
                alias.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Portal Roles and Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">
              <p>All roles defined for your organization’s
                site or portal. This includes all of the users in
                the specified role plus all of the users below
                that role in the site or portal role hierarchy,
                except for high-volume users.</p>
              <p style="margin-bottom:0;">A site or portal
                role name includes the name of the account that
                it’s associated with, except for person accounts,
                which include the user alias.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Public Groups</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">All public groups defined by your
              administrator.</td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Roles</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">All roles defined for your organization.
              Adding a role to a group includes all of the users
              in that role, but doesn’t include site or portal
              roles.</td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Roles and Internal Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">Adding a role and its subordinate roles includes all of the users in that role
              plus all of the users in roles below that role. This doesn't include site or portal
              roles or users.</td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Roles and Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">
              <p>Deprecated. Use Roles and Internal Subordinates instead. Adding a role and its
                subordinate roles includes all of the users in that role plus all of the users in
                roles below that role.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_warning.png" alt="Warning"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Warning</span> <span id="users_group_member_types__communities_enabled_roles_subordinates"><a name="users_group_member_types__communities_enabled_roles_subordinates"><!-- --></a>In Salesforce orgs created before
                      February 8, 2024 that enabled digital experiences before Winter ’26, all Roles
                      and Subordinates members in groups are converted to Roles, Internal and Portal
                      Subordinates members. Review public groups that contain Roles, Internal and
                      Portal Subordinates members, and replace them with Role and Internal
                      Subordinates as required.</span></div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Roles, Internal and Portal
              Subordinates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">Adding a role and its subordinate roles includes all of the users in that role
              plus all of the users in roles below that role. This is only available when digital
              experiences is enabled for your org and Experience Cloud site users are created with
              external account roles other than a shared person account role. This includes site
              and portal users.</td>

          </tr>
          <tr class="">
            <td data-label="Member Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e122 ">Users</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45446e125 ">All users in your organization. This doesn't
              include site or portal users.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note You can't add unauthenticated guest users to public groups.

#### See Also

- [Public and Personal Groups](https://help.salesforce.com/s/articleView?id=platform.user_groups.htm&release=264.0.0&type=5 "A group consists of a set of users. A group can contain individual users, other groups, or the users in a particular role or territory. It can also contain the users in a particular role or territory plus all the users below that role or territory in the hierarchy.")
- [Sharing Records with Manager Groups](https://help.salesforce.com/s/articleView?id=platform.users_managers_only.htm&release=264.0.0&type=5 "Share records up or down the management chain using sharing rules or manual sharing.")