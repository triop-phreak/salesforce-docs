---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b8503781fb5d5b9d7dc464d518b13d8ff3aa62751877ba2042d41746069d7be
title: Help Users Register MFA Verification Methods for Direct Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_register_verification_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85ce2f1cdabdae884777f5b1457f2b7cf9e75121983fd84311419143a554fbc0
description: Multi-factor authentication (MFA) is required to access production and sandbox orgs. To log in, users must have at least one registered identity verification method that they provide in addition to their username and password. If they haven’t set up a verification method, they’re prompted to register one for MFA when they log in. The registration process connects a verification method to the user’s Salesforce account. Each user must complete this step themselves — Salesforce admins can’t do it for them. But you can head off confusion and support tickets but making sure your users understand what they must do.
products:
  - Security
release: "264"
---
# Help Users Register MFA Verification Methods for Direct Login

Multi-factor authentication (MFA) is required to access production and sandbox orgs. To log in, users must have at least one registered identity verification method that they provide in addition to their username and password. If they haven’t set up a verification method, they’re prompted to register one for MFA when they log in. The registration process connects a verification method to the user’s Salesforce account. Each user must complete this step themselves — Salesforce admins can’t do it for them. But you can head off confusion and support tickets but making sure your users understand what they must do.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

Make sure your users understand the verification method options that are available to them. Then refer them to these help topics for step-by-step guidance as they complete the in-app registration prompts.

It can be an urgent situation if a user isn’t able to log in. With MFA in the equation, remove the risk of access problems by having all users —especially Salesforce admins— register at least two verification methods. This way everyone has a backup available if they lose or forget their primary method. With Salesforce, users can register one method in each of the supported categories. That means they can set up Salesforce Authenticator, a third-party one-time password authenticator app, a physical security key, and a built-in authenticator.

- [Register a Built-In Authenticator (Passkey) as an Identity Verification Method](https://help.salesforce.com/s/articleView?id=xcloud.register_built_in_authenticator.htm&language=en_US)
- [Register a Security Key (passkey) as an Identity Verification Method](https://help.salesforce.com/s/articleView?id=xcloud.security_u2f_register_security_key.htm&language=en_US)
- [Register Salesforce Authenticator as an Identity Verification Method](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_authenticator_add_account.htm&language=en_US)
- [Register a Third-Party Authenticator App as an Identity Verification Method](https://help.salesforce.com/s/articleView?id=xcloud.add_time-based_token.htm&language=en_US)

#### See Also

- [Verification Method Selection During MFA Registration](https://help.salesforce.com/s/articleView?id=xcloud.security_optimize_verification_method_registration.htm&release=264.0.0&type=5 "With MFA enforcement, Salesforce prompts employee users who don't have a registered verification method to set up passkeys, also known as built-in authenticators. Salesforce requires passkeys for direct login for users with privileged permissions. Users who don't have these privileged permissions (non-privileged users) can choose to set up another verification method for direct login, such as Salesforce Authenticator. But passkeys are still the first option that all users see in the MFA registration flow, regardless of their permissions.")
- [Disconnect Identity Verification Methods that are Lost, Replaced, or Not Working (Salesforce Orgs)](https://help.salesforce.com/s/articleView?id=xcloud.security_disconnect_verification_methods.htm&release=264.0.0&type=5 "When addressing multi-factor authentication (MFA) access issues, there are situations where a Salesforce admin must disconnect a user’s current verification method from their Salesforce account. This step is necessary if a user has lost their method, or has acquired a replacement method that they want to use instead of their current one. If a user’s method stops working, disconnecting it allows the user to re-register the method and restore its connection to their account. It’s also a good practice to disconnect all of a user’s verification methods if they leave your company.")