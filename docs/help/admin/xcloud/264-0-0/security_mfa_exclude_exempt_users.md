---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c49a640661cdf778922d39554e22ebb874a9f0a2d446253d83afddb6a4a1d18
title: Waive Multi-Factor Authentication for Exempt Users Permission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_mfa_exclude_exempt_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_mfa_exclude_exempt_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa485c17b356c01b3ca84fb205a9f56180e29e265b3d94c593c5798931c0808b
description: The Waive Multi-Factor Authentication for Exempt Users user permission previously allowed you to exempt specific users from MFA for use cases such as automation. After Salesforce enforces MFA requirements in your org, this permission no longer automatically exempts users from MFA.
products:
  - Security
release: "264"
---
# Waive Multi-Factor Authentication for Exempt Users Permission

The Waive Multi-Factor Authentication for Exempt Users user permission previously allowed you to exempt specific users from MFA for use cases such as automation. After Salesforce enforces MFA requirements in your org, this permission no longer automatically exempts users from MFA.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46930e56">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46930e56 ">To edit profiles and permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46930e56 ">Manage Profiles and Permission Sets</td>

        </tr>
      </tbody>
    </table>

After Salesforce enforces MFA in your org, here's what happens to the Waive Multi-Factor Authentication for Exempt Users permission.

- Users with this permission are no longer exempted. They're prompted to use MFA to log in.
- The PermissionsBypassMFAForUiLogins API field for the Waive Multi-Factor Authentication for Exempt Users user permission is removed from the PermissionSet and Profile object schema, unless you've reached out to Salesforce Support for an extension to continue using it for valid exempt reasons. When removed, referencing this field by API name causes compilation errors that block package installs or upgrades. Audit your code and metadata and remove all references to this field.

For more information about MFA enforcement, including detailed rollout timelines, see [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US) and [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

## Considerations:

If you have access to this permission prior to MFA enforcement, it overrides these MFA enablement options:

- Multi-Factor Authentication for User Interface Logins user permission
- Require multi-factor authentication (MFA) for all direct UI logins to your Salesforce org setting

#### See Also

- [Enable MFA for Direct Login](https://help.salesforce.com/s/articleView?id=xcloud.security_mfa_org_wide_setting.htm&release=264.0.0&type=5 "Turn on multi-factor authentication (MFA) for everyone in your org with a single setting. When MFA is enabled, all internal users logging in directly with their username and password must also provide an identity verification method, such as an authenticator app or security key.")