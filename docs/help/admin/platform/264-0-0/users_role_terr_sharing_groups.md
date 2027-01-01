---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa8ed3ee1931d529cd7b9ea2228d94da1f5d9008340fd708fb0de0e38a26bbde
title: Role and Territory Sharing Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_role_terr_sharing_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_role_terr_sharing_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b111108ddb52328dad4b5f3621178fef2572123096c3af975b54ad9fa073bc27
description: Salesforce creates sharing groups for each role and territory in your Salesforce org.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Role and Territory Sharing Groups

Salesforce creates sharing groups for each role and territory in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions
              </p>
              <p style="margin-bottom:0;">Enterprise
                Territory Management is available in: <strong>Developer</strong> and <strong>Performance</strong>
                Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Sales
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10216e93">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10216e93 ">To view users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10216e93 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10216e93 ">To edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10216e93 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

For each [role](https://help.salesforce.com/s/articleView?id=platform.admin_roles.htm&release=264.0.0&type=5 "In the role hierarchy, users have access to records owned by or shared with users in roles below them. Roles within the hierarchy affect access on components such as records and reports.") in your hierarchy, Salesforce automatically creates sharing groups, which you can use in sharing rules and manual sharing:

- Role—users in the role plus users in roles above it in the hierarchy.
- Role and Internal Subordinates—users in the role, plus users in roles above and below it in the hierarchy, excluding portal or site users.
- Roles, Internal and Portal Subordinates—users in the role, plus users in roles above and below it in the hierarchy, including portal or site users. This group is only available when digital experiences is enabled for your organization and Experience Cloud site users are created with external account roles other than a shared person account role.
- Role and Subordinates—users in the role plus users in roles above and below it in the hierarchy. Deprecated. Use Roles and Internal Subordinates instead.

To view sharing group members, click **Role** or **Role and Subordinates** in the Sharing Groups field.

If Enterprise Territory Management is enabled for your org, each territory has sharing groups:

- Territory—users in the territory plus users in territories above it in the hierarchy.
- Territory and Subordinates—users in the territory plus users in territories above and below it in the hierarchy.