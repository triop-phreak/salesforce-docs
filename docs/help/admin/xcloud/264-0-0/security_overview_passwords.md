---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d363745e6dd235c4ed10e53db3edaf6b009dfddd6985b86459fcf8b181f3f50
title: Manage User Passwords
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_overview_passwords.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_overview_passwords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cec78ca6cdb881b20986061b4db4025820ac3f84045cc55522aeedb1eec38c97
description: Salesforce provides each user in your org with a unique username and password that the user must enter at each login. As an admin, you can configure several settings to ensure that your users’ passwords are strong and secure.
products:
  - Security
release: "264"
---
# Manage User Passwords

Salesforce provides each user in your org with a unique username and password that the user must enter at each login. As an admin, you can configure several settings to ensure that your users’ passwords are strong and secure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Password policies available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97126e59">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97126e59 ">To set password policies:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97126e59 ">Manage Password Policies</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97126e59 ">To reset user passwords and unlock users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97126e59 ">Reset User Passwords and Unlock Users</td>

        </tr>
      </tbody>
    </table>

- **[Set Password Policies](https://help.salesforce.com/s/articleView?id=xcloud.admin_password.htm&release=264.0.0&type=5)**  
    Improve your Salesforce org’s security with password protection. You can set password history, length, and complexity requirements. You can also specify what to do when a user forgets the password.
- **[Reset Passwords for Your Users](https://help.salesforce.com/s/articleView?id=xcloud.resetting_and_expiring_passwords.htm&release=264.0.0&type=5)**  
    As an admin, you can reset a user’s password for better protection or if they’re locked out.
- **[Expire Passwords for All Users](https://help.salesforce.com/s/articleView?id=xcloud.expiring_passwords.htm&release=264.0.0&type=5)**  
    As an admin, to enforce extra security for your Salesforce orgs and Experience Cloud sites, you can expire passwords for all users. After expiring passwords, all users are prompted to reset their password the next time they log in.