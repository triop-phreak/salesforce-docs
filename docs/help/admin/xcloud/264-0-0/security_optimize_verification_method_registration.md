---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fef5a31baf93f5f90e819ad53387f1ccc32f6853949457b36ad38f4f9cab61f5
title: Verification Method Selection During MFA Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_optimize_verification_method_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_optimize_verification_method_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e147ff3c94c88448cf24fcc81e78ebab635ad8859f60a560f8a0abd08514162
description: With MFA enforcement, Salesforce prompts employee users who don't have a registered verification method to set up passkeys, also known as built-in authenticators. Salesforce requires passkeys for direct login for users with privileged permissions. Users who don't have these privileged permissions (non-privileged users) can choose to set up another verification method for direct login, such as Salesforce Authenticator. But passkeys are still the first option that all users see in the MFA registration flow, regardless of their permissions.
products:
  - Security
release: "264"
---
# Verification Method Selection During MFA Registration

With MFA enforcement, Salesforce prompts employee users who don't have a registered verification method to set up passkeys, also known as built-in authenticators. Salesforce requires passkeys for direct login for users with privileged permissions. Users who don't have these privileged permissions (non-privileged users) can choose to set up another verification method for direct login, such as Salesforce Authenticator. But passkeys are still the first option that all users see in the MFA registration flow, regardless of their permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105526e56">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105526e56 ">To modify identity verification settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105526e56 ">Customize Application </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

## Changes to Identity Verification Settings with MFA Enforcement

To enable passkey-first MFA registration, Salesforce automatically updates these settings on the Identity Verification page in Setup. You can't change these settings after MFA enforcement.

- Let users verify their identity with a built-in authenticator (passkey) such as Touch ID or Windows Hello—automatically enabled, so that users can set up passkeys.
- Let users verify their identity with a physical security key (passkey) such as U2F or WebAuthn—automatically enabled, so that users can set up security keys, which are physical devices that store passkeys.
- Show all permitted verification method options for MFA registration—automatically disabled, so that MFA registration begins with passkeys instead of showing users all verification methods.

## How These Changes Affect Privileged Users

A privileged user has the System Administrator profile or the Modify All Data, View All Data, Customize Application, or Author Apex user permissions. Salesforce requires these users to use [phishing-resistant MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_phishing_resistant.htm&release=264.0.0&type=5 "Salesforce requires multi-factor authentication (MFA) for all employee logins to Salesforce products. For internal user accounts that have a higher level of access, such as admin accounts, Salesforce requires extra security: users must complete MFA using a phishing-resistant method, such as a passkey or security key. This requirement applies to direct and single sign-on (SSO) logins for active production and sandbox orgs."). If a user doesn't meet the requirement, they see a prompt to create a passkey for phishing-resistant MFA when they log in. They can't select another verification method.

![Create a Passkey prompt for privileged users](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/troubleshooting_passkey_prompt_admins.png)

## How These Changes Affect Non-Privileged Users

A non-privileged employee user is any internal user who doesn't have privileged permissions. Most employee users are non-privileged. Non-privileged users can satisfy the MFA requirement with either [phishing-resistant or standard](https://help.salesforce.com/s/articleView?id=xcloud.mfa_security_tiers.htm&release=264.0.0&type=5 "The multi-factor authentication (MFA) login process requires users to provide an identity verification method in addition to their username and password. Salesforce supports several types of verification methods, including passkeys (built-in authenticators and security keys) and authenticator apps. Some verification methods are stronger than others. Salesforce requires users with privileged permissions, such as admins, to use more secure methods.") verification methods. Passkeys are phishing-resistant, while standard-strength verification methods include Salesforce Authenticator and one-time password apps, such as Google Authenticator.

With passkey-first MFA registration, non-privileged users see a prompt to set up a passkey after they enter their username and password. This MFA registration experience applies even though these users have other MFA options besides passkeys.

![Create a Passkey prompt for non-privileged users](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/troubleshooting_passkey_prompt_nonadmin_choice.png)

Non-privileged users can either create a passkey or click **Choose Another Verification Method**, which shows them options to set up other verification methods.

![Choose a Verification Method page with options to set up a passkey, Salesforce Authenticator, or a one-time password app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/mfa/security_choose_verification_method.png)

#### See Also

- [Create a Passkey](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&language=en_US)
- [Configure the MFA Verification Methods Available to Your Users for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.mfa_config_available_verifiers.htm&release=264.0.0&type=5 "Salesforce supports four identity verification methods for multi-factor authentication (MFA) and device activation: built-in authenticators, physical security keys, Salesforce Authenticator, and third-party authenticator apps. As a security best practice, require users to use phishing-resistant methods: built-in authenticators or security keys. In orgs created before Summer ’25, Salesforce Authenticator and third-party apps are automatically available to users, but a Salesforce admin must enable the options to use passkeys (built-in authenticators and physical security keys). In orgs created in Summer ’25 and later, all verification methods are allowed by default. For external users only, you can allow the use of one-time passcodes delivered via SMS text messages.")
- [Help Users Register MFA Verification Methods for Direct Login](https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) is required to access production and sandbox orgs. To log in, users must have at least one registered identity verification method that they provide in addition to their username and password. If they haven’t set up a verification method, they’re prompted to register one for MFA when they log in. The registration process connects a verification method to the user’s Salesforce account. Each user must complete this step themselves — Salesforce admins can’t do it for them. But you can head off confusion and support tickets but making sure your users understand what they must do.")
- [MFA Verification Methods for Direct Salesforce Login](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods.htm&release=264.0.0&type=5 "The multi-factor authentication (MFA) login process requires users to provide an identity verification method in addition to their username and password. Salesforce MFA functionality supports several types of verification methods, including passkeys (built-in authenticators and security keys) and authenticator apps. You can control which methods are available to your users.")