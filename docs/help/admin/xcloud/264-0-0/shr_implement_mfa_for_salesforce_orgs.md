---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fe8cf17c55bd9730e44cb4624229ac3726a72494a7c7051de5524237a442a26
title: Implement Multi-Factor Authentication for Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_implement_mfa_for_salesforce_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_implement_mfa_for_salesforce_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f2626853e6ffea9c32a6838ca4ede038d02fea4a773e61f62a75503eb5874a4
description: Multi-factor authentication (MFA) adds a verification factor beyond passwords, significantly reducing the risk of account compromise.
products:
  - Security
release: "264"
---
# Implement Multi-Factor Authentication for Salesforce Orgs

Multi-factor authentication (MFA) adds a verification factor beyond passwords, significantly reducing the risk of account compromise.

## Control Name

Multi-Factor Authentication (MFA) Enforcement for Salesforce Orgs

## Recommended Configuration

Enforce MFA for all user authentication paths, including direct logins, single sign-on (SSO), and API access. For step-by-step configuration instructions, see [Configure the MFA Verification Methods Available to Your Users for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.mfa_config_available_verifiers.htm&release=264.0.0&type=5 "Salesforce supports four identity verification methods for multi-factor authentication (MFA) and device activation: built-in authenticators, physical security keys, Salesforce Authenticator, and third-party authenticator apps. As a security best practice, require users to use phishing-resistant methods: built-in authenticators or security keys. In orgs created before Summer ’25, Salesforce Authenticator and third-party apps are automatically available to users, but a Salesforce admin must enable the options to use passkeys (built-in authenticators and physical security keys). In orgs created in Summer ’25 and later, all verification methods are allowed by default. For external users only, you can allow the use of one-time passcodes delivered via SMS text messages.").

## Control Overview

MFA adds a factor beyond passwords, significantly reducing the risk of account compromise. Salesforce supports MFA enforcement for direct logins, SSO-based authentication, and API access to protect users, integrations, and sensitive data across environments.

## Security Risk If Not Configured

Without MFA, accounts are protected only by passwords, which can be stolen, guessed, or reused. This significantly increases the likelihood of unauthorized access, which is especially true for privileged users and API integrations.

## Threat Scenarios

Phishing-based credential theft, brute-force password attacks, compromised credentials reused across systems, unauthorized API access using stolen credentials or tokens.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk severity depends on the authentication method, user privilege levels, exposure of the org, and whether access occurs via UI, SSO, or APIs.

## Higher Risk When

MFA isn't enforced for production orgs, sandbox or developer orgs, when SSO provider sessions lack MFA, or when allowing API access without additional authentication requirements.

## Low Risk When

- Direct Login MFA: MFA is enabled for all direct user logins across production, sandbox, trial, and developer orgs.
- SSO MFA Enforcement: MFA is enforced at the SSO provider or via Salesforce high-assurance authentication policies.
- API MFA Protection: MFA for API Logins permission is enabled to protect API-based access and client applications.
- Privileged User Coverage: MFA is enforced for all admin and high-privilege users without exception.

## Business and Integration Considerations

Customers should assess MFA compatibility with user populations, automation tools, and integrations. API-based workflows can require service accounts or permission-based exceptions that still maintain strong security controls.

## Recommended Remediation

Mandate MFA for all direct logins, SSO, and API access. Regularly audit policies and ensure coverage for privileged users. Start with [Multi-Factor Authentication for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_2fa.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password. To protect users from security threats like phishing, credential stuffing, and account takeovers, Salesforce requires MFA for all logins to Salesforce products. MFA is both technically and contractually required. These requirements apply equally to direct logins with a Salesforce username and password and to logins via single sign-on (SSO). Salesforce provides MFA functionality for all Salesforce products.") for setup guidance across all login paths.

## Security Health Review Guidance

Security Health Review assesses MFA enforcement across login methods, helping customers minimize credential-based risks and meet Salesforce security baselines and Zero Trust standards.

#### See Also

- [Multi-Factor Authentication Glossary](https://help.salesforce.com/s/articleView?id=xcloud.mfa_glossary.htm&release=264.0.0&type=5 "Familiarize yourself with common terminology related to multi-factor authentication (MFA) and the contractual MFA requirement.")
- [Multi-Factor Authentication for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_2fa.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) is a secure authentication method that requires users to verify their identity with a second piece of evidence (or factor) in addition to their password. To protect users from security threats like phishing, credential stuffing, and account takeovers, Salesforce requires MFA for all logins to Salesforce products. MFA is both technically and contractually required. These requirements apply equally to direct logins with a Salesforce username and password and to logins via single sign-on (SSO). Salesforce provides MFA functionality for all Salesforce products.")
- [Configure the MFA Verification Methods Available to Your Users for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.mfa_config_available_verifiers.htm&release=264.0.0&type=5 "Salesforce supports four identity verification methods for multi-factor authentication (MFA) and device activation: built-in authenticators, physical security keys, Salesforce Authenticator, and third-party authenticator apps. As a security best practice, require users to use phishing-resistant methods: built-in authenticators or security keys. In orgs created before Summer ’25, Salesforce Authenticator and third-party apps are automatically available to users, but a Salesforce admin must enable the options to use passkeys (built-in authenticators and physical security keys). In orgs created in Summer ’25 and later, all verification methods are allowed by default. For external users only, you can allow the use of one-time passcodes delivered via SMS text messages.")
- [Support Your Multi-Factor Authentication Implementation for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.mfa_support_users.htm&release=264.0.0&type=5 "After multi-factor authentication (MFA) is enabled, it introduces some new admin responsibilities to support users and maintain operations. Common tasks involve helping users solve verification method or authentication issues, including account lockouts. It’s also valuable to monitor MFA usage patterns over time for insights such as the most and least used verification methods, or recurring login problems. And consider MFA optimizations that can improve the user experience. Need help? You can assign MFA management permissions to trusted users.")