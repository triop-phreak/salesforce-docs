---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee27ffb4179e397e99ba6f257bb415c0f41db43683a7407262a6a9d591071ffc
title: Update a User's License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_migrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_migrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 870dfc17df53231ec96074e07d8d1634a682f7df39f4b9672956553368cba3b5
description: You can move a user to a new license from the user’s profile. Before moving a user to another license, set up a profile for the new license type you’re moving the user to.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Update a User's License

You can move a user to a new license from the user’s profile. Before moving a user to another license, set up a profile for the new license type you’re moving the user to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edition requirements vary for each user license type.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27183e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27183e63 ">To create, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27183e63 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27183e63 ">To manage profiles and to log in as a user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27183e63 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

Move a user to a different license from their user profile in Lightning Experience.

1. From Setup, go to the user's profile and click the user's name.
2. Click **Edit**.
3. Select the new license from the User License picklist.
4. Save your changes.