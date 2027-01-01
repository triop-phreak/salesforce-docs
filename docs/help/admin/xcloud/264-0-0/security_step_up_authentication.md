---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2343eb8c5b3c2e1cb3faf02594eb63c45ab4550022b36ea35c12cf70da28bad
title: Require Step-Up Authentication for Sensitive Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_step_up_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_step_up_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab89f1853e8b4d38f3c996087828ebafcad524961bc1fbfcb230c049fe683cd3
description: To protect sensitive operations, such as modifying security settings, require users to verify their identity first. For example, require step-up authentication to manage password policies or to edit user details.
products:
  - Security
release: "264"
---
# Require Step-Up Authentication for Sensitive Operations

To protect sensitive operations, such as modifying security settings, require users to verify their identity first. For example, require step-up authentication to manage password policies or to edit user details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d118594e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118594e58 ">To modify session security settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118594e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Step-up authentication requires users to verify their identity for sensitive operations even if they recently logged in with multi-factor authentication (MFA). To complete step-up authentication, users can verify their identity with a registered MFA method, such as a passkey, Salesforce Authenticator, or a one-time password app. Users without a registered MFA method, such as single sign-on users, receive a one-time passcode (OTP) by email or SMS.

After the first step-up challenge, the user can complete the sensitive operation without identity verification until the step-up authentication period expires. The default step-up authentication period is 120 minutes. For more frequent step-up challenges, set a shorter period.

When you enable step-up authentication, it doesn’t apply to all users. Users with profile login IP restrictions are excluded from step-up authentication if:

- The user’s IP address hasn’t changed since they logged in OR
- In Session Settings, “Enforce login IP ranges on every request” is enabled.

Salesforce supports step-up authentication only for actions that you complete in the Setup UI. It isn't supported for API calls.

Salesforce requires step-up authentication to export or print reports. For all other session security level policies listed on the Identity Verification page, step-up authentication is recommended but not required.

1. From Setup, in the Quick Find box, find and select **Identity Verification**.
2. Under Session Security Level Policies, find the policy that you want to update.
    - **Reports and Dashboards**: Controls access to reports and dashboards. Salesforce requires step-up authentication to export or print reports. You can’t turn off step-up authentication for this setting.
    - **Manage API Access Control**: Controls access to the API Access Controls page in Setup.
    - **Manage Auth. Providers**: Controls access to the Auth Providers Setup page and the User Details Setup page.
    - **Manage Certificates**: Controls access to the Certificate and Key Management Setup page and the Single Sign-On Settings Setup page.
    - **Manage Connected Apps**: Controls access to the Connected Apps Setup pages and the App Manager Setup page.
    - **Manage Data Export**: Controls access to the Data Export Setup page.
    - **Manage Identity Connect**: Controls access to the Identity Connect Setup page.
    - **Manage Identity Provider**: Controls access to the Identity Provider Setup page.
    - **Manage Identity Verification**: Controls access to Identity Verification and Session Level Policy Setup pages.
    - **Manage IP Addresses**: Controls access to the Network Access Setup page.
    - **Manage Login Access Policies**: Controls access to the Login Access Policies Setup page.
    - **Manage Login Flows**: Controls access to the Login Flow Setup page and profile-to-flow assignments.
    - **Manage MFA in API**: Controls access to the Identity Verification History Setup page.
    - **Manage MFA in User Interface**: Controls access to the Identity Verification History Setup page.
    - **Manage My Domain**: Controls access to the My Domain Setup pages and Org Domain configuration.
    - **Manage OAuth Custom Scopes**: Controls access to the OAuth Custom Scopes Setup page.
    - **Manage Password Policies**: Controls access to the Password Policies Setup page and profile details.
    - **Manage Permission Sets and Profiles**: Controls access to the Permission Sets and Profile Setup pages.
    - **Manage Roles**: Controls access to the Roles Setup page and any action that requires the Manage Roles permission.
    - **Manage Session Settings**: Controls access to the Session Security Setup pages and session-related settings.
    - **Manage Sharing**: Controls access to the Sharing Settings Setup page.
    - **Manage Single Sign-On**: Controls access to SAML single sign-on settings.
    - **Manage Trusted URLs**: Controls access to the Trusted URLs and CORS Allowlist Setup pages.
    - **Manage Users**: Controls access to the Users Setup page and any action that requires the Manage Users permission.
    - **Unlock Users and Reset Passwords**: Controls permission to reset passwords and unlock users on the Users Setup page.
    - **View Health Check**: Controls access to the Health Check Setup page.
3. From the policy dropdown, select **Require periodic step-up authentication**.
4. In Step-Up Authentication Period (Minutes), enter a value from 1 to 120. The step-up authentication period applies to all sensitive operations on this page, including report exports.
5. Save your changes.