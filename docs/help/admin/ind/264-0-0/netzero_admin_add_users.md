---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fddfbe54598bf0374bd211a141c73325f0dc4eb978990bcc9eef99b63a99cc9b
title: Add Net Zero Cloud Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_add_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_add_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 729d47c1216fe84713707879b215c9c559e7b0e5de1cfedb1b741563b24b3c56
description: Add and assign profiles to Net Zero Cloud users.
products:
  - Net Zero
release: "264"
---
# Add Net Zero Cloud Users

Add and assign profiles to Net Zero Cloud users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16502e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16502e78 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16502e78 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16502e78 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16502e78 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16502e78 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16502e78 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click **New User**.
3. Enter the user’s name, email address, and a unique username in the form of an email address. The email used as your username doesn’t have to be valid.
    
    By default, the email address is the username.
4. To determine the profiles that are available for the user, select the Salesforce license.
5. Select a role and a Net Zero Cloud profile.
    
    - Net Zero Cloud Admin
    - Net Zero Cloud Auditor
    - Net Zero Cloud Manager
6. If needed, enter information for the optional fields.
7. To email the login information to the user, select **Generate new password and notify user immediately**.
8. Save your changes.

#### See Also

- [Create Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&type=5&language=en_US)