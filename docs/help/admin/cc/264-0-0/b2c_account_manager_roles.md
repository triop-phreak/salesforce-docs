---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57b240a124b0ab13b4db5695af8100e1ba47734f72c8f8e740bca9227d8f786e
title: Account Manager Roles for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a8f70b5203ce664ef1150d49a2d309a8a15cd0af92e79e988f16d30bf5b80a5
description: Account Manager roles control which B2C Commerce services an account can use and what it can do in each service. Some roles are scoped to an organization, and others to specific Business Manager instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager Roles for B2C Commerce

Account Manager roles control which B2C Commerce services an account can use and what it can do in each service. Some roles are scoped to an organization, and others to specific Business Manager instances.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Only users with the Account Administrator role can assign the Account Administrator and Control Center Administrator roles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:13.636363636363635%">
        <col style="width:13.636363636363635%">
        <col style="width:9.090909090909092%">
        <col style="width:18.181818181818183%">
        <col style="width:45.45454545454545%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d204895e57">Service Name</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d204895e60">Role Name</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d204895e63">Target Type</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d204895e66">Scope of Role</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d204895e69">Allowed Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Account Manager</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Account Administrator</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User/API Client</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Organization</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">
            <p>Permits this user to view other user accounts. Permits this user to
              add other user accounts. Permits this user to edit other user accounts. Permits this
              user to edit API clients for their organization.</p>
            <p style="margin-bottom:0;">Only user accounts within the same
              organization are visible. If a user with the Account Administrator role is assigned
              to multiple organizations, the user is the Account Administrator for all of the
              assigned organizations.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Account Manager</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">API Administrator</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User/API Client</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Organization</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the account to view API client IDs. Permits the account to
            add API client IDs. Permits the account to edit API client IDs. Enables the Account
            Manager API Client tab for the user.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Account Manager</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">User Administrator</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User/API Client</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Organization</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">
            <p>Permits the user to manage the lifecycle of user accounts within their
              organization. This includes adding, inviting, and deleting users, and resetting
              passwords, unlocking accounts, and purging users. Permits the user to manage
              organization assignments, roles, and tenant filters for users, and to delete
              multifactor authentication (MFA) verifiers.</p>
            <p style="margin-bottom:0;">Users with this role can view user change logs and assign the User Administrator
              role to others, but can't assign the Account Administrator role.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Account Manager</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Read Only Account Administrator</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User/API Client</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Organization</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user read-only access to the organization's details, API
            clients and users. Users with this role can't update or create organizations, API
            clients, or users.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">B2C Commerce Developer Experience</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Sandbox API User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to manage On-Demand Sandboxes (ODS) with the ODS
            REST API. It also provides a Control Center role to access and manage ODS in Control
            Center.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">B2C Commerce Managed Runtime</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Managed Runtime User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Allows access to Commerce Runtime Manager as part of a specific
            organization.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">B2C Commerce Managed Runtime</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Managed Runtime Administrator</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Allows admin access to Commerce Runtime Manager as part of a
            specific organization. Admins can create projects and assign project
            permissions.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Control Center</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Control Center Administrator</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">For all Business Manager Instances</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to act as an administrator within their primary
            org. The user is granted administrative access to all instances of their primary
            organization in Control Center. Administrators can assign permissions to any instance
            of any realm in their organization to users in their own organization or another
            organization. Users with this role can view audit logs, view users, and manage
            roles in their primary org.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Control Center</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Control Center User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">For all Business Manager Instances</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits use of the Control Center application. Users with this role
            can assign and unassign the permissions they received to an instance within Control
            Center (through direct assignment or role assignment). If the user has the Grant
            Permissions permission, they can assign the permission they received to other users
            assigned to the instance.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">CQuotient</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">CQuotient Configurator User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits basic read and write access to individual sites.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">eCommerce Platform and Business Manager</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Business Manager Administrator</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits full administrative access to a Business Manager
            instance.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">eCommerce Platform and Business Manager</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Business Manager User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to log in to a Business Manager instance but
            doesn't automatically assign any Business Manager roles beyond that. Administrators
            for the Business Manager instance can set up rules to assign some local roles upon a
            user's first login. See Business Manager documentation for more details.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Log Center</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Log Center User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to access logs for a specific tenant and realms.
            Access to log messages is managed through tenant filters and Business Manager
            instances. Defining Business Manager instance for this role is mandatory. The role has
            access to the following Log Center features: log messages visualization, management of
            its own saved searches and notifications.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Log Center</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Log Center External Admin</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to view security logs, access logs for a specific
            tenant and realm, and complete the actions allowed under the Log Center User role.
            Access to log messages is managed through tenant filters and Business Manager
            instances. Defining a Business Manager instance for this role is mandatory. The role
            grants access to these Log Center features: Log message visualization, and management
            of the user's saved searches and notifications.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Open Commerce API (OCAPI) Explorer</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">OCAPI Explorer Debug User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Tenant/Realm/Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to access OCAPI request debug information on a per
            tenant, realm, and instance basis.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Reports and Dashboards (R&amp;D)</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Reports and Dashboards Customer Manager</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to view the Reports and Dashboards for their realm
            and access the Reports and Dashboards settings page for their realm.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Reports and Dashboards (R&amp;D)</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Reports and Dashboards User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user read only access to the Reports and Dashboards for
            their realm.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Reports and Dashboards (R&amp;D)</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Reports and Dashboards Performance User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits access to the Performance dashboard in R&amp;D.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">Shopper Login and API Access Service (SLAS) Shopper Admin
            API</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Salesforce Commerce API</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">API Client</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to access the Salesforce Commerce APIs.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">SLAS Shopper Admin API</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">SLAS Organization Administrator</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Assigns the Merchant role for management of SLAS tenant level
            configuration.</td>

        </tr>
        <tr class="">
          <td data-label="Service Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e57 ">B2C Commerce Developer Experience</td>

          <td data-label="Role Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e60 ">Sandbox API User</td>

          <td data-label="Target Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e63 ">User/API Client</td>

          <td data-label="Scope of Role" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e66 ">Specific Business Manager Instance</td>

          <td data-label="Allowed Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d204895e69 ">Permits the user to create new on-demand sandboxes (ODS) using the
            REST API in AWS sandbox environment. This role also grants users access to ODS
            functionality within Control Center.</td>

        </tr>
      </tbody>
    </table>

## Deprecated Roles

These roles no longer provide access to B2C Commerce services. Account Manager removed them the week of September 28, 2026, and they can't be assigned to users or API clients. Their removal doesn't affect functionality or user access.

- Appdynamics User
- CQuotient Configurator Administrator. This role isn't required for access to Einstein. Einstein only requires an Account Manager account to log in. Control permissions within the Configurator app itself.
- Documentation User
- Business Manager Partner
- Order Management Admin. This role applied to the legacy Commerce Cloud Order Management product, which was retired on July 31, 2022.
- Order Management User. This role applied to the legacy Commerce Cloud Order Management product, which was retired on July 31, 2022.
- Shopper Login and API Access Service (SLAS) Organization Admin (for API client). This role is assignable only to API clients, not to users, and gives no extra access. The active role for users, SLAS Organization Administrator, isn't deprecated.
- SLAS Trusted Agent Read Only
- SLAS Trusted Agent Read Write
- XChange User
- statuspage.io User

Account Manager retired these roles in phases.

- [Account Manager 1.46.0](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_deprecated_roles.htm&language=en_US): The roles were announced as deprecated.
- [Account Manager 3.7](https://help.salesforce.com/s/articleView?id=release-notes.rn_account_manager_deprecated_roles.htm&release=260&language=en_US) (April 2026): Account Manager began labeling the roles as DEPRECATED on the User Details page.
- [Account Manager 3.9](https://help.salesforce.com/s/articleView?id=release-notes.rn_account_manager_removes_deprecated_roles.htm&release=262&language=en_US) (June 2026): An automatic job began removing the roles from all users and API clients, and no new assignments were possible from the UI.
- Week of September 28, 2026: Account Manager removed the roles from the system.