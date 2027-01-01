---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28aa0c688c77da984ffff4b44478cf06e4c3d2a7393c6826fe71ca1df38420e4
title: Configure the MFA Verification Methods Available to Users for Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_the_mfa_verification_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_the_mfa_verification_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b71a709a0a4c734aac2dcd1a42dca1f064fec2faf5dcc1b17c4cd7ada421939b
description: Salesforce supports multiple MFA verification methods so users can verify their identity during login or device activation.
products:
  - Security
release: "264"
---
# Configure the MFA Verification Methods Available to Users for Salesforce Orgs

Salesforce supports multiple MFA verification methods so users can verify their identity during login or device activation.

## Control Name

Multi-Factor Authentication (MFA) Verification Methods Configuration

## Recommended Configuration

Enable phishing-resistant MFA verification methods, prioritizing built-in authenticators, hardware security keys, and certificate-based authentication.

## Control Overview

Salesforce supports multiple MFA verification methods to allow users to verify their identity during login or device activation. These methods range from phishing-resistant authenticators, such as biometrics and hardware security keys, to weaker methods such as SMS-based passcodes. Selecting strong verification methods significantly reduces the risk of credential theft and social engineering attacks.

## Security Risk If Not Configured

If strong MFA verification methods are not enabled, users can rely on weaker or less phishing-resistant options. This increases susceptibility to phishing, credential replay, SIM-swapping, and social engineering attacks that can lead to unauthorized access.

## Threat Scenarios

Phishing attacks capturing one-time passcodes, SIM swap attacks targeting SMS-based MFA, session hijacking due to lack of origin-bound authentication, impersonation of users or systems without certificate validation.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk severity depends on user type (internal vs external), access privilege levels, exposure of Experience Cloud sites, and whether authentication methods are phishing-resistant.

## Higher Risk When

Only SMS-based MFA is available, phishing-resistant authenticators are not enabled, hardware security keys are not supported, or system-to-system authentication lacks certificate-based validation.

## Low Risk When

This control can be considered low risk when implementing one or more of the following:

- Built-In Authenticators: Device-based biometric authenticators such as Touch ID, Face ID, or Windows Hello are enabled.
- Hardware Security Keys: WebAuthn (FIDO2) or U2F security keys are supported and adopted by users.
- Certificate-Based Authentication: Mutual certificate validation is enforced for secure user or system authentication.
- Limited SMS Usage: SMS-based MFA is restricted to external users only and supplemented with additional safeguards where possible.
- Require User Verification During MFA Verification: During MFA verification, user verification is configured to be enforced to verify the user.

## Business and Integration Considerations

Customers should consider user experience, device compatibility, external user populations, and regulatory requirements when selecting MFA methods. External-facing Experience Cloud sites can require phased adoption of stronger authentication methods.

## Recommended Remediation

Enable built-in authenticators and hardware security keys, configure certificate-based authentication where applicable, limit or phase out SMS-based MFA, and regularly review MFA method adoption and usage.

## Security Health Review Guidance

Security Health Review evaluates MFA verification methods to help customers adopt phishing-resistant authentication, reduce identity-based attack risk, and align with Salesforce-recommended security baselines and Zero Trust principles.

#### See Also

- [Enable Passkeys for Identity Verification in Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_enable_builtin_authenticator.htm&release=264.0.0&type=5 "With passkeys, users can log in and complete multi-factor authentication (MFA) with Touch ID or Face ID, Windows Hello, a device password, or password managers. With MFA enforcement, Salesforce automatically enables passkeys (also known as built-in authenticators) as an available verification method for all employee users. When MFA is enforced in your org, you can't turn off this setting. If MFA isn't enforced yet in your org, turn on passkeys to test them. Passkeys satisfy the phishing-resistant MFA requirement for privileged users. Users can also use security keys to complete other identity verification challenges, such as device activation.")
- [Security Keys (Passkeys) for MFA](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods_securitykey.htm&release=264.0.0&type=5 "Security keys are physical passkeys. They're small, USB or NFC devices that are easy to use for multi-factor authentication (MFA) logins because there's nothing to install and no codes to enter. This type of method is a great option if users don't have a mobile device or if phones aren't allowed where your users work (such as a PCI-compliant service center). Security keys require a supported browser to act as an intermediary between the key and your Salesforce product. Popular security keys include the YubiKey from Yubico and the Titan Security Key from Google. Security keys satisfy the phishing-resistant MFA requirement for privileged users.")
- [Use SMS as an MFA Verification Method for External Users](https://help.salesforce.com/s/articleView?id=xcloud.security_mfa_sms_for_external_users.htm&release=264.0.0&type=5 "If you enable multi-factor authentication (MFA) for your customer or partner Experience Cloud sites, external users can log in using one-time passcodes delivered via SMS text messages. Users need only a verified mobile number and access to their device when they log in. This option is available for external users only. External users can also verify their identity with other supported MFA verification methods such as Salesforce Authenticator built-in authenticators, security keys, and third-party authenticator apps.")
- [Help Users Register MFA Verification Methods for Direct Login](https://help.salesforce.com/s/articleView?id=xcloud.security_register_verification_methods.htm&release=264.0.0&type=5 "Multi-factor authentication (MFA) is required to access production and sandbox orgs. To log in, users must have at least one registered identity verification method that they provide in addition to their username and password. If they haven’t set up a verification method, they’re prompted to register one for MFA when they log in. The registration process connects a verification method to the user’s Salesforce account. Each user must complete this step themselves — Salesforce admins can’t do it for them. But you can head off confusion and support tickets but making sure your users understand what they must do.")