---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b09995d274276c3a8716115b1989970584a92141ff641614e2c7125b4f29a293
title: Learn What MFA Is and Why It's So Important
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfa_learn_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfa_learn_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e014708522e470ea9c039fec02e5d94afbd3ea452db59b8d3ceb0185841d18e
description: As security threats grow more common, it's increasingly important to implement strong measures to protect your Salesforce data, your business, and ultimately, your customers. Usernames and passwords alone are no longer sufficient for guarding against unauthorized account access. Multi-factor authentication (MFA) is one of the simplest, most effective ways to enhance the security of your login process because it requires multiple pieces of evidence to prove a user is who they say they are. Salesforce requires MFA for all internal users, such as employees, who access your Salesforce org. Users with privileged access to Salesforce, such as admins, are required to use phishing-resistant verification methods to complete MFA.
products:
  - Security
release: "264"
---
# Learn What MFA Is and Why It's So Important

As security threats grow more common, it's increasingly important to implement strong measures to protect your Salesforce data, your business, and ultimately, your customers. Usernames and passwords alone are no longer sufficient for guarding against unauthorized account access. Multi-factor authentication (MFA) is one of the simplest, most effective ways to enhance the security of your login process because it requires multiple pieces of evidence to prove a user is who they say they are. Salesforce requires MFA for all internal users, such as employees, who access your Salesforce org. Users with privileged access to Salesforce, such as admins, are required to use phishing-resistant verification methods to complete MFA.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Salesforce enforces MFA requirements in the summer of 2026. See these articles for more information and detailed rollout timelines.

- [Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US).
- [Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US).

## How MFA Works

Check out this video for a visual tutorial of how MFA works.

MFA ensures a user's identity by requiring multiple "factors" during the login process.

- The first factor is something that a user knows — their username and password.
- After that, the user is prompted for a second factor that's in their possession — an identity verification method such as an authenticator app or security key.

By tying user access to several different types of factors, it's harder for a bad actor to gain entry to your Salesforce org. Even if a user's password is compromised, the odds are low that an attacker can guess or impersonate a factor that a user physically possesses.

Each user must spend a few minutes registering at least one verification method so that it's connected to their Salesforce account. The first time a user logs in after MFA is turned on, they're asked to complete this task. On-screen prompts guide users through the simple process.

- **[Understand MFA Requirements](https://help.salesforce.com/s/articleView?id=xcloud.mfa_understand_requirements.htm&release=264.0.0&type=5)**  
    To protect users from security threats such as phishing, credential stuffing, and account takeovers, Salesforce requires multi-factor authentication (MFA) for all employee logins to Salesforce products. Understand MFA requirements based on the type of org, the type of user, and the user's level of access.
- **[Phishing-Resistant MFA Requirement for Privileged Users](https://help.salesforce.com/s/articleView?id=xcloud.mfa_phishing_resistant.htm&release=264.0.0&type=5)**  
    Salesforce requires multi-factor authentication (MFA) for all employee logins to Salesforce products. For internal user accounts that have a higher level of access, such as admin accounts, Salesforce requires extra security: users must complete MFA using a phishing-resistant method, such as a passkey or security key. This requirement applies to direct and single sign-on (SSO) logins for active production and sandbox orgs.
- **[MFA Verification Method Tiers](https://help.salesforce.com/s/articleView?id=xcloud.mfa_security_tiers.htm&release=264.0.0&type=5)**  
    The multi-factor authentication (MFA) login process requires users to provide an identity verification method in addition to their username and password. Salesforce supports several types of verification methods, including passkeys (built-in authenticators and security keys) and authenticator apps. Some verification methods are stronger than others. Salesforce requires users with privileged permissions, such as admins, to use more secure methods.
- **[Products That Support MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_products.htm&release=264.0.0&type=5)**  
    All products that are built on the Salesforce Platform provide multi-factor authentication (MFA) functionality at no additional cost. If you aren’t sure, use this topic to verify that your product is built on the Salesforce Platform.
- **[Determine Business and User Needs for MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_evaluate_requirements.htm&release=264.0.0&type=5)**  
    Even though multi-factor authentication (MFA) is required to access production orgs and sandboxes, we recommend that you look for ways to optimize the experience for your users. If your company accesses Salesforce via single sign-on (SSO), understanding your business and user needs gives you insights to help define your MFA implementation. To help determine the most suitable MFA verification methods for your users, review potential requirements and important considerations.
- **[Prepare Your Users for MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_prepare_users.htm&release=264.0.0&type=5)**  
    Most people these days are familiar with some form of multi-factor authentication (MFA). But don't assume your users are going to intuitively appreciate the value of MFA, or feel comfortable completing MFA registration when they log in, without some advance awareness and preparation. Whether you're launching a new production org where MFA is on by default, turning on MFA in an org that didn't previously use it, or adding MFA to your single sign-on (SSO) process, ensure that your users are trained for MFA ahead of time. A simple change management plan goes a long way in delivering a smooth onboarding experience.
- **[Test Your MFA Implementation for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.mfa_test.htm&release=264.0.0&type=5)**  
    If you test MFA ahead of time, you gain experience with the MFA registration process and can assist users with login issues. Even if Salesforce automatically enabled MFA for your existing org, it’s beneficial to evaluate how things work in a test environment.

#### See Also

- [Products That Support MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_products.htm&release=264.0.0&type=5 "All products that are built on the Salesforce Platform provide multi-factor authentication (MFA) functionality at no additional cost. If you aren’t sure, use this topic to verify that your product is built on the Salesforce Platform.")
- [Configure the MFA Verification Methods Available to Your Users for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.mfa_config_available_verifiers.htm&release=264.0.0&type=5 "Salesforce supports four identity verification methods for multi-factor authentication (MFA) and device activation: built-in authenticators, physical security keys, Salesforce Authenticator, and third-party authenticator apps. As a security best practice, require users to use phishing-resistant methods: built-in authenticators or security keys. In orgs created before Summer ’25, Salesforce Authenticator and third-party apps are automatically available to users, but a Salesforce admin must enable the options to use passkeys (built-in authenticators and physical security keys). In orgs created in Summer ’25 and later, all verification methods are allowed by default. For external users only, you can allow the use of one-time passcodes delivered via SMS text messages.")
- [Help Users Register MFA Verification Methods for Direct Login](https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) is required to access production and sandbox orgs. To log in, users must have at least one registered identity verification method that they provide in addition to their username and password. If they haven’t set up a verification method, they’re prompted to register one for MFA when they log in. The registration process connects a verification method to the user’s Salesforce account. Each user must complete this step themselves — Salesforce admins can’t do it for them. But you can head off confusion and support tickets but making sure your users understand what they must do.")