---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53597af5b6b5801566ebd90acc92bef66856e468a302fb74f6158c99de0b7b48
title: Disconnect a Third-Party Authenticator App from a User’s Account (Salesforce Orgs)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_removing_two-factor_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_removing_two-factor_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f09073a1ccfa757bb027f3f38aa4325c202d76db98063c16e486654c717ce28d
description: Only one third-party authenticator app that generates time-based one-time passwords (TOTP) codes can be connected to a user’s account at a time. If a user loses or replaces the device where their TOTP authenticator app was installed, you can disconnect the app from their account. If a user’s app stops working, reset it by disconnecting the app; then ask the user to restore the app’s connection to their account by re-registering it. It’s also a good security practice to disconnect all of a user’s verification methods if they leave your company.
products:
  - Security
release: "264"
---
# Disconnect a Third-Party Authenticator App from a User’s Account (Salesforce Orgs)

Only one third-party authenticator app that generates time-based one-time passwords (TOTP) codes can be connected to a user’s account at a time. If a user loses or replaces the device where their TOTP authenticator app was installed, you can disconnect the app from their account. If a user’s app stops working, reset it by disconnecting the app; then ask the user to restore the app’s connection to their account by re-registering it. It’s also a good security practice to disconnect all of a user’s verification methods if they leave your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96664e58">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96664e58 ">To disconnect a user’s authenticator app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96664e58 ">Manage Multi-Factor Authentication in User Interface</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note If a user is able to access their account, they can disconnect their third-party authenticator app themselves.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Users**.
2. Select the user’s name.
3. On the user’s detail page, select **Disconnect** next to the App Registration: One-Time Password Authenticator field.

After disconnecting the TOTP authenticator app, guide the user to re-register it. If the user is moving to a replacement device, they must install a new version of the app first. Refer them to [Register a Third-Party Authenticator App as an Identity Verification Method](https://help.salesforce.com/s/articleView?id=xcloud.add_time-based_token.htm&type=5&language=en_US) for guidance. Admins can’t complete the registration step for users.

#### See Also

- [Third-Party Authenticator Apps for MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_totp.htm&release=264.0.0&type=5 "Salesforce multi-factor authentication (MFA) supports the use of third-party authenticator apps that generate time-based one-time password (TOTP) codes. There are many mobile, desktop, and browser extension apps available, including free versions. Some popular options include Google Authenticator, Microsoft Authenticator, Authy, and password managers such as LastPass and 1Password. Third-party authenticator apps are considered standard-strength verification methods, so they can satisfy the MFA requirement for non-privileged users.")
- [Disconnect Identity Verification Methods that are Lost, Replaced, or Not Working (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.security_disconnect_verification_methods.htm&release=264.0.0&type=5 "When addressing multi-factor authentication (MFA) access issues, there are situations where a Salesforce admin must disconnect a user’s current verification method from their Salesforce account. This step is necessary if a user has lost their method, or has acquired a replacement method that they want to use instead of their current one. If a user’s method stops working, disconnecting it allows the user to re-register the method and restore its connection to their account. It’s also a good practice to disconnect all of a user’s verification methods if they leave your company.")