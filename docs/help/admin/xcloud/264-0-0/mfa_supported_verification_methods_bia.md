---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a4925155d1397900662def27bf3fe8455a4a6f9d2034c825c67be245ea70d4e
title: Troubleshoot Passkey Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_supported_verification_methods_bia.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_bia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b4b14395d42039cfa3f0fd107a12f2672c71c1903b9618dceab70c67bada2a8
description: When employee users log in and register for multi-factor authentication (MFA), passkeys are the default option. Identify and resolve issues with passkey prompts, setup, login, and more.
products:
  - Security
release: "264"
---
# Troubleshoot Passkey Issues

When employee users log in and register for multi-factor authentication (MFA), passkeys are the default option. Identify and resolve issues with passkey prompts, setup, login, and more.

- **[Access Your Account When You Can’t Use a Passkey](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_account_lockout.htm&release=264.0.0&type=5)**  
    Regain access to Salesforce if passkey issues prevent you from logging in.
- **[Recognize Passkey Creation Prompt Behavior](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkeys_prompts_understand.htm&release=264.0.0&type=5)**  
    Users see prompts to create a passkey in several situations, including after a sandbox refresh. The “Waive Multi-Factor Authentication for Exempt Users” permission applies only to customers with an active temporary extension for multi-factor authentication (MFA) enforcement.
- **[Troubleshoot Issues with Passkey Prompts and Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_sso_prompt_after_mfa.htm&release=264.0.0&type=5)**  
    A user logs in through a single sign-on (SSO) identity provider, such as Okta or Microsoft Entra ID, and completes multi-factor authentication. Before the user can access Salesforce, another prompt asks them to create a passkey. Troubleshoot the authentication signals that cause this issue. This guide includes troubleshooting steps for both Security Assertion Markup Language (SAML) and OpenID Connect.
- **[Troubleshoot When a User Can't Create a Passkey](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_troubleshoot_user_os_block.htm&release=264.0.0&type=5)**  
    Help users resolve passkey registration issues with their browser, device, or operating system after they select Create Passkey.
- **[Resolve Issues with Passkeys Across Devices](https://help.salesforce.com/s/articleView?id=xcloud.mfa_use_passkey_across_devices.htm&release=264.0.0&type=5)**  
    Each passkey is either device-bound or available for cross-device use. If you have a device-bound passkey and use multiple devices to log in, you have two options. Disconnect the passkey and set up a cross-device passkey, or set up a separate device-bound passkey on each device.
- **[Passkey Troubleshooting in the Salesforce App](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_mobile_app_issues.htm&release=264.0.0&type=5)**  
    Resolve issues with passkeys in the Salesforce app and apps that use Salesforce Mobile SDK.
- **[Set Up Passkeys for Partner Admin Shared Logins](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_partner_admin_shared_logins.htm&release=264.0.0&type=5)**  
    To set up passkeys across devices for Partner Admin Shared Logins, use a synced passkey stored in a password manager. All Partner Admins can use the synced passkey when they’re logged in to the password manager on their devices.
- **[Experience Cloud Passkey Prompts](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_experience_cloud_prompt.htm&release=264.0.0&type=5)**  
    When an internal user accesses an Experience Cloud site, multi-factor authentication (MFA) is always required. Salesforce doesn't require MFA for external users to access Experience Cloud sites, but you can choose to enable it. Both internal and external users can see prompts to set up a passkey when they log in to an Experience Cloud site, but the prompts are slightly different.
- **[Troubleshoot Integration or API User Account Login Issues After MFA Enforcement](https://help.salesforce.com/s/articleView?id=xcloud.mfa_passkey_integration_api_login_after_enforcement.htm&release=264.0.0&type=5)**  
    An integration or API user account can experience login issues after MFA enforcement. Although API logins don’t require MFA, some integrations use authentication methods that complete a user interface (UI) login, which requires MFA.

#### See Also

- [Register a Third-Party Authenticator App as an Identity Verification Method](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&type=5&language=en_US)
- [MFA Verification Methods for Direct Salesforce Login](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods.htm&release=264.0.0&type=5 "The multi-factor authentication (MFA) login process requires users to provide an identity verification method in addition to their username and password. Salesforce MFA functionality supports several types of verification methods, including passkeys (built-in authenticators and security keys) and authenticator apps. You can control which methods are available to your users.")