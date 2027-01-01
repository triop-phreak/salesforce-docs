---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c658c244fde24f9c554819b1049442ef7c1bca5573d83ea99fc7db842e496b21
title: Add a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_add_a_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_add_a_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 298908590fc9e8310a293cb3f4a59ba1c54736abc9b44f440ff0d521e0f8e19b
description: Add users to your Marketing Cloud Engagement account.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add a User

Add users to your Marketing Cloud Engagement account.

1. In Marketing Cloud Engagement setup, in the Quick Find box, type Users, and then click **Users**.
2. Click **Create**.
3. Complete the basic user information fields on the Create a User page.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20950e63">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20950e66">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">The full name of the user as you want it to appear in the application.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">Reply Email Address</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">
                  <p>The email address that’s used when the user sends an email message. Password reset
                    emails are also sent to this email address.</p>
                  <p style="margin-bottom:0;">This field is only available when the
                    Multi-From Connect feature is enabled.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">Add to From Name Dropdown</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">
                  <p>If you select this option, the address in the Reply Email Address field is also
                    added to the From menu for email sends. You must verify each address that you use as a
                    From address.</p>
                  <p>If you disable this option for one user, it’s disabled for all other users
                    with the same Reply To Address.</p>
                  <p style="margin-bottom:0;">This field is only available when the Multi-From
                    Connect feature is enabled.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">Notification Email Address</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">The user’s email address. Marketing Cloud Engagement delivers any application
                  request results to this email address.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">Username</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">The username that the user enters when they log in to Marketing Cloud Engagement.
                  The username must be unique across all Marketing Cloud Engagement accounts.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">External Key</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">The string that identifies this user in API calls. If you leave this value blank, a
                  key is generated automatically.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">Time Zone</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">The default time zone for the user.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">Culture Code </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">The language and locale for this user. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">API User</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">
                  <p>If this option is selected, the user’s password doesn’t expire. </p>
                  <p style="margin-bottom:0;">This field only
                    appears in accounts enabled for API usage.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e63 ">Temporary Password</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20950e66 ">A temporary password for the user. The user must change the password when they first
                  login.</td>

              </tr>
            </tbody>
          </table>
4. In the User Permissions area of the User Properties dialog box, select the permission that determines what the user can access.
5. Select the appropriate permissions and roles for the user. To create an administrator user, select the Add Users to Account permission.
6. Save the user.
7. Notify the user of their username and temporary password. Marketing Cloud Engagement doesn’t automatically send a notification when a new user is created.

#### See Also

- [Assign a Role to a User](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_roles_assign_a_role.htm&release=264.0.0&type=5 "Grant Marketing Cloud Engagement users access to the areas and features that pertain to their job functions.")