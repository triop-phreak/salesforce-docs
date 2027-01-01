---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24ee8d6ab99f2cb2c8eada454e6fcc79eebd341dfe6377c50fc0beb5135b7552
title: Enable Lightning Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_ll_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_ll_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34af33548906174a2f7a32086533ba70ad13cad80d84feba3fa84825dfedc71c
description: Enable Lightning Login to give your users the enhanced speed, convenience, and security of password-free logins. After enabling Lightning Login and assigning the required permission to your users, encourage them to individually enroll in this password-free login feature.
products:
  - Security
release: "264"
---
# Enable Lightning Login

Enable Lightning Login to give your users the enhanced speed, convenience, and security of password-free logins. After enabling Lightning Login and assigning the required permission to your users, encourage them to individually enroll in this password-free login feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Group</strong>, <strong>Performance</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102314e86">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102314e86 ">To edit system permissions in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102314e86 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102314e86 ">To enable Lightning Login:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102314e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Consider these points about how Lightning Login relates to other login, identity verification, and multi-factor authentication (MFA) features.

- You can monitor your users’ Lightning Login activity using Login History or Identity Verification History tools.
- Any time device activation is required, users who are enrolled in Lightning Login are directed to log in with their username and password and to complete identity verification. For more information about device activation requirements see [Device Activation for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.device_activation_orgs.htm&language=en_US).
- If an enrolled user previously logged in from a browser and selected **Remember me**, login hints on the login page show a lightning bolt next to past usernames that are Lightning Login–enabled.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
    
    Note For Lightning Login to display login hints properly in the Apple Safari browser, change the **Cookies and website data** option in the browser. Advise your users to change it from **Allow from websites I visit** to **Always allows**.
- The Lightning Login method satisfies the [contractual requirement to use multi-factor authentication (MFA)](https://help.salesforce.com/s/articleView?id=000396727&type=1&language=en_US) for an additional factor beyond a user’s username and passwords.
- If your org has defined a transaction security policy that requires MFA, Lightning Login isn’t supported. Enrolled users who attempt a Lightning Login must use log in with username and password instead.

Follow these steps to enable Lightning Login.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Session Settings**.
2. Review the default settings for Lightning Login.
    1. Make sure that **Allow Lightning Login** is enabled.
        
        You can disable Allow Lightning Login at any time to switch users back to username and password logins.
    2. Decide if you want to make Lightning Login available to all users or only users with the Lightning Login User permission.
        
        ![Allow only for users with the Lightning Login User permission](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/lightning_login_users.png)
    3. Confirm that a Standard session security level is appropriate for this login method.
        
        Lightning Login establishes a Standard security level for the user’s session. Standard is the default security level for the Username Password method that Lightning Login typically replaces. If needed, you can change the security level to High Assurance.
3. Assign the Lightning Login User permission to users in the user profile (for cloned or custom profiles only) or permission set. Lightning Login isn’t supported for external users.