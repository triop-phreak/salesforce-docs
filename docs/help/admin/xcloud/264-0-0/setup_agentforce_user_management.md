---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 950a3e00a53f854e629e8cd62b0d03eb7f1e0fc7cc859fca393c3aac390b60cc
title: User Management in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_user_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e503e30b9d92aa76af5bb0d9ed83050e29422a8c214771ec1c5a5fba77af34e8
description: Use Agentforce to clone users and manage their details, access assignments, and passwords.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# User Management in Setup with Agentforce

Use Agentforce to clone users and manage their details, access assignments, and passwords.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109834e77">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e77 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e77 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

Agentforce can help you with these tasks and requests related to user management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109834e126">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109834e129">Example Requests</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109834e132">Additional Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Get information on supported tasks for user management</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“What can you do related to user management?”</li>

                <li>“How can you help me manage users?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Clone a new user with or without access assignments</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Clone user Peter Raj with assignments.”</li>

                <li>"Generate a user similar to Mary Evans.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">
              <p>Manage Users</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Internal Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Edit a user</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Update the phone number of user Jamal Cooks.”</li>

                <li>“Change the title of user Connor Tan to 'Mr.'”</li>

                <li>“Update the department of user Iris Thomas to 'Sales'.”</li>

                <li>“Change the user Maria Garza profile to 'System Administrator'.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">
              <p>Manage Users</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Internal Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Add or remove users from permission sets, permission set groups, public groups, and
              queues</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Add user Peter Raj to the 'Service_Cloud_Users' and 'Service_Cloud_Management'
                  permission set groups.”</li>

                <li>“Add user Sofia Rivera to the 'Level 2 Support' queue and remove her from the
                  'Escalation Support' queue.”</li>

                <li>“Remove user Caleb Dunn from the 'All Employees' public group.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">
              <p>Assign Permission Sets</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Freeze or unfreeze one or more users</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Freeze a user."</li>

                <li>“Unfreeze Jason Beck’s account.”</li>

                <li>“Freeze this user.”</li>

                <li>"Freeze all users with 'intern' in their title."</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">
              <p>Manage Users</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Freeze Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Reset the password for one or more users</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Reset Erin Donaghue’s password.”</li>

                <li>“Reset this user’s password.”</li>

                <li>"Reset all users' passwords with 'intern' in their title."</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">
              <p>Manage Users</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Reset User Passwords and Unlock Users</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Get user information</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Show the user details of Conner McKoy.”</li>

                <li>“Show the Department for user Juan Garcia.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Get a list of users matching specific criteria</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Show a list of all active users.”</li>

                <li>“Show a list of users who have Manage Users or View Setup and Configuration
                  permissions.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Get a list of active sessions</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Show my sessions.”</li>

                <li>“Show active sessions for Mary Evans.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Revoke sessions by user or app</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Close all sessions for Conner McKoy.”</li>

                <li>“Log out Iris Thomas from all sessions.” </li>

                <li> “Revoke sessions for the app named Acme.”</li>

                <li>"Terminate sessions for Mary Evans."</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Compare two users</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Compare permissions for Joe and Sally.”</li>

                <li>“How do Mary Evans and Sofia Rivera's profiles compare.”</li>

                <li>“Compare permission sets for Joe and Sally.”</li>

                <li>“Compare permission set groups for Joe and Sally.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Select and take action on multiple users at once</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Freeze the selected users.”</li>

                <li>“Reset passwords for these users.”</li>

                <li>“Add these users to the 'Service_Cloud_Users' permission set.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e126 ">Get a profile access summary and apply permission changes</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e129 ">
              <ul>
                <li>“Does the My_Profile1 profile have access to the Account and Case objects?”</li>

                <li>“Does the Standard User profile have the Manage Sharing, Manage Roles, and Lightning
                  Console User user permissions?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d109834e132 ">View Setup</td>

          </tr>
        </tbody>
      </table>

## User Management Considerations

- Custom user fields are always displayed after the standard user fields in the User record.
- You only see the user fields that you have permission to view.
- You must have edit access to the User object to edit users via Setup with Agentforce.
- When you clone a user, only their direct public group and queue memberships are copied to the new user. Indirect memberships aren't included, such as when a user's group membership is via a nested public group.