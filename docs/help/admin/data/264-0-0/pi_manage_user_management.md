---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 589a37914c5cb832734288f515e80547fb57e78f88a963847715a7c6a079efc7
title: Managing Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02511807101cc382380471ef5d672c08a66b14f8f4cf41d405d6f71be9293cf8
description: User management in Apromore controls who can access the application and what they can do. Authentication happens through Salesforce, while access control uses a combination of roles, permissions, licenses, and groups to determine application-wide capabilities and asset-level access.
products:
  - Data 360
release: "264"
---
# Managing Users

User management in Apromore controls who can access the application and what they can do. Authentication happens through Salesforce, while access control uses a combination of roles, permissions, licenses, and groups to determine application-wide capabilities and asset-level access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

Salesforce serves as the identity provider for Apromore, managing user authentication and account information. Your users log in with their Salesforce credentials and access Apromore without separate authentication, so they move between Apromore and other Salesforce products without logging in again.

User management responsibilities are split between Salesforce and Apromore. This table shows which components are managed in Salesforce versus Apromore.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:37.5%">
        <col style="width:37.5%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3058e80">Component</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3058e83">Managed in Salesforce</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3058e86">Managed in <span>Apromore</span></th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e80 ">User Accounts</td>

          <td data-label="Managed in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e83 ">
            <ul>
              <li>Create, edit, delete users</li>

              <li>Authenticate users</li>

              <li>Freeze or unfreeze users</li>

              <li>Deactivate users</li>

              <li>Store user data</li>

            </ul>
          </td>

          <td data-label="Managed in Apromore" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e86 ">
            <ul>
              <li>View users</li>

              <li>Assign users to groups and roles (requires Salesforce Admin Role Permission set)</li>

              <li>Configure user home pages</li>

              <li>Track user activity and export data</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e80 ">Groups</td>

          <td data-label="Managed in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e83 ">
            <ul>
              <li>Create, edit, delete single sign-on groups</li>

              <li>Store single sign-on groups data</li>

            </ul>
          </td>

          <td data-label="Managed in Apromore" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e86 ">
            <ul>
              <li>Create, edit, delete local groups</li>

              <li>Synchronize SSO groups from identity provider</li>

              <li>View SSO groups (read-only)</li>

              <li>Assign users to local groups</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e80 ">Roles &amp; Permission Sets</td>

          <td data-label="Managed in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e83 ">
            <ul>
              <li>Create, edit, delete permission sets</li>

              <li>Manage permission set licenses</li>

              <li>Store permission set data</li>

            </ul>
          </td>

          <td data-label="Managed in Apromore" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e86 ">
            <ul>
              <li>Create, edit, delete roles (requires Salesforce Admin Role Permission set)</li>

              <li>Assign multiple roles to users (requires Salesforce Admin Role Permission set)</li>

              <li>View roles and export data</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e80 ">Permissions</td>

          <td data-label="Managed in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e83 ">
            <ul>
              <li>Define available permissions</li>

              <li>Control permission entitlements</li>

            </ul>
          </td>

          <td data-label="Managed in Apromore" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e86 ">
            <ul>
              <li>Select permissions when creating or editing roles</li>

              <li>View assigned permissions</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e80 ">File and folder access</td>

          <td data-label="Managed in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e83 ">Not applicable</td>

          <td data-label="Managed in Apromore" class="slds-cell-wrap" style="vertical-align:top;" headers="d3058e86 ">
            <ul>
              <li>Share files and folders with both users or groups</li>

              <li>Manage access control lists</li>

              <li>Transfer ownership</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Understand Key Concepts](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_key_concepts.htm&release=264.0.0&type=5)**  
    Learn how users, roles, permissions, licenses, and groups work together in Apromore to control application-wide capabilities and asset-level access.
- **[Managing User Accounts](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_accounts.htm&release=264.0.0&type=5)**  
    Manage the account lifecycle—creating, editing, deactivating, and deleting users—in Salesforce, the system of record. In Apromore, view users and assign their roles and groups.
- **[Managing User Groups](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_groups.htm&release=264.0.0&type=5)**  
    Simplify access management by organizing users into groups that share access to folders and files. Add, view, edit, and delete groups and manage Requester-Approver relationships.
- **[Managing Roles and Licenses](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_roles_licenses.htm&release=264.0.0&type=5)**  
    A role is a set of application permissions that determines which features of Apromore a user can access. Each permission grants a specific capability, and when you assign a role to a user, you grant them every permission in that role.
- **[Managing Home Pages](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_home_pages.htm&release=264.0.0&type=5)**  
    Set the page or dashboard that users and groups land on when they log in to Apromore, and remove a home page to return to the default. For example, send all process managers to the KPIs & Metrics page so they see metric information as soon as they sign in.
- **[Understand Activity History](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_activity_history.htm&release=264.0.0&type=5)**  
    Activity history records the actions that users take in Apromore, so that you can monitor usage, troubleshoot issues, and keep records.