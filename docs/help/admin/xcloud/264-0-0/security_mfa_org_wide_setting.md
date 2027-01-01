---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a79a39796ac2e2a840fd75a4850c27e525e246ac656eb8f37eee99dd212c7ec7
title: Enable MFA for Direct Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_mfa_org_wide_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_mfa_org_wide_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91ddaaead2bdfae0ae50d1d4c8c7c4a76702c84165f265c7b3498af54400e25e
description: Turn on multi-factor authentication (MFA) for everyone in your org with a single setting. When MFA is enabled, all internal users logging in directly with their username and password must also provide an identity verification method, such as an authenticator app or security key.
products:
  - Security
release: "264"
---
# Enable MFA for Direct Login

Turn on multi-factor authentication (MFA) for everyone in your org with a single setting. When MFA is enabled, all internal users logging in directly with their username and password must also provide an identity verification method, such as an authenticator app or security key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108058e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108058e58 ">To modify identity verification settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108058e58 ">Customize Application (API name:
              <samp class="parmname">PermissionsCustomizeApplication</samp>)
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

After MFA is enforced, this setting is turned on and can't be disabled.

To turn on MFA for all internal users in your org:

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), in the Quick Find box, enter Identity, and then select Identity Verification.
2. Select **Require multi-factor authentication (MFA) for all direct UI logins to your Salesforce org**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Make sure that admins and other privileged users are able to perform actions that require a high assurance-level of security. On the Session Settings page in Setup, make sure multi-factor authentication is in the High Assurance column.

Considerations:

- Before MFA enforcement, you can use the Multi-Factor Authentication for User Interface Logins permission (API name: PermissionsForceTwoFactor) to require MFA for specific users instead of turning it on for your whole org. However, the org-wide setting enforces MFA for all direct UI logins, even if users don't have the individual permission. When Salesforce enables the org-wide permission with MFA enforcement, users must use MFA even if they don't have this permission.
- This setting applies only to direct UI logins with a username and password. It doesn't affect logins through single sign-on (SSO). For MFA requirements when using SSO, including how admin and privileged user requirements interact with the AMR (Authentication Method Reference) attribute, see [Use Salesforce MFA for SSO (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_logins.htm&type=5&language=en_US).

#### See Also

- [Enable MFA for External Experience Cloud Site Users (or Specific Internal Users)](https://help.salesforce.com/s/articleView?id=xcloud.mfa_direct_login_user_perm.htm&release=264.0.0&type=5 "Salesforce doesn’t require multi-factor authentication (MFA) for external users but you can certainly include this class of users in your MFA implementation. To enable MFA for external users who log in directly to your company’s Experience Cloud sites, employee communities, or other types of community portals, apply the Multi-Factor Authentication for User Interface Logins user permission. You can also use the MFA user permission to enable MFA for specific internal users. When MFA is turned on, users logging in directly with their username and password must also provide an identity verification method such as an authenticator app or security key.")
- [_Salesforce Help_: Set Up MFA with an SSO Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_use_thirdparty_steps.htm&language=en_US)
- [_Salesforce Help_: Third-Party Authenticator Apps for MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_totp.htm&language=en_US)