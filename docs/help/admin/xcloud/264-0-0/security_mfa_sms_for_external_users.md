---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05adbd23ebe50999cf37eadc15ab304599acb7049dcd75f53e4e9e126d9247ac
title: Use SMS as an MFA Verification Method for External Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_mfa_sms_for_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_mfa_sms_for_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 919e94e427887cd7dc1b1885526ab68bafc9930699024979f6c77362dc3274f8
description: If you enable multi-factor authentication (MFA) for your customer or partner Experience Cloud sites, external users can log in using one-time passcodes delivered via SMS text messages. Users need only a verified mobile number and access to their device when they log in. This option is available for external users only. External users can also verify their identity with other supported MFA verification methods such as Salesforce Authenticator built-in authenticators, security keys, and third-party authenticator apps.
products:
  - Security
release: "264"
---
# Use SMS as an MFA Verification Method for External Users

If you enable multi-factor authentication (MFA) for your customer or partner Experience Cloud sites, external users can log in using one-time passcodes delivered via SMS text messages. Users need only a verified mobile number and access to their device when they log in. This option is available for external users only. External users can also verify their identity with other supported MFA verification methods such as Salesforce Authenticator built-in authenticators, security keys, and third-party authenticator apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45624e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45624e56 ">To edit profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45624e56 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

By default, when external users register for MFA, they can choose from all supported verification methods. But when you enable SMS one-time passcodes for MFA, that method is the only one available to users during the initial registration process. After registration, users can add any other supported verification method to their account from the Advanced User Details or Personal Information page. If multiple verification methods are connected to an external user’s account, Salesforce automatically uses the strongest method available for MFA logins.

Before you begin:

- Make sure that MFA is enabled for your external users via the Multi-Factor Authentication for User Interface Logins permission. See [Enable MFA for External Experience Cloud Site Users (or Specific Internal Users)](https://help.salesforce.com/s/articleView?id=xcloud.mfa_direct_login_user_perm.htm&release=264.0.0&type=5 "Salesforce doesn’t require multi-factor authentication (MFA) for external users but you can certainly include this class of users in your MFA implementation. To enable MFA for external users who log in directly to your company’s Experience Cloud sites, employee communities, or other types of community portals, apply the Multi-Factor Authentication for User Interface Logins user permission. You can also use the MFA user permission to enable MFA for specific internal users. When MFA is turned on, users logging in directly with their username and password must also provide an identity verification method such as an authenticator app or security key.").
- SMS messaging requires the [Identity Verification Credits add-on license](https://help.salesforce.com/s/articleView?id=xcloud.identity_licenses.htm&type=5&language=en_US). To get this license, see [Add Products and Licenses with the Your Account App](https://help.salesforce.com/s/articleView?id=xcloud.users_add_products_subscription_management.htm&type=5&language=en_US).

To enable SMS text messages for MFA:

1. Contact Salesforce Customer Support to allow the use of one-time passcodes delivered via SMS text messages as an MFA verification method for external users.
2. Assign the Let external users verify their identity by text (SMS) permission to users via [custom user profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US) or [permission sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US).
    
    When users log in again, they’re prompted to register and verify a mobile number if they haven’t already done so.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Because one-time passcodes delivered via text messages are less secure than other MFA verification methods, this option is available for external users only.

#### See Also

- [Help Users Register MFA Verification Methods for Direct Login](https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) is required to access production and sandbox orgs. To log in, users must have at least one registered identity verification method that they provide in addition to their username and password. If they haven’t set up a verification method, they’re prompted to register one for MFA when they log in. The registration process connects a verification method to the user’s Salesforce account. Each user must complete this step themselves — Salesforce admins can’t do it for them. But you can head off confusion and support tickets but making sure your users understand what they must do.")