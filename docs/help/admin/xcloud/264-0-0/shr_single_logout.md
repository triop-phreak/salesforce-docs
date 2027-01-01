---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce45d4e7674846e5c6639596b391c6dc6276a60a59de6ed85fd0b901c58a626e
title: Single Logout Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_single_logout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_single_logout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b8a5e493b472eb74bc81007eff3f5fb70c7d8430c45b229efd88e92460280dd
description: Configure Single Logout on applicable user cases for connections with external applications or identity providers.
products:
  - Security
release: "264"
---
# Single Logout Control

Configure Single Logout on applicable user cases for connections with external applications or identity providers.

Salesforce Single Logout is a security configuration that ensures a user's session is terminated across all connected applications simultaneously. Without SLO, logging out of Salesforce might leave other integrated apps active, creating a significant security gap.

Salesforce supports SLO through two primary protocols: SAML and OpenID Connect (OIDC). The settings available depend on whether Salesforce is acting as the Identity Provider (IdP) or the Service Provider (SP).

Security Health Review provides information whether your Salesforce instance is configured for Single Logout using configuration signals aligned with Salesforce-recommended best practices and highlights gaps that present the highest security and business risk.

## Control Name

Single Logout

## Recommended Configuration

Configure, validate, and regularly review Salesforce Single Logout setup to make sure that they are correctly configured for each of the applicable use cases in the company, where Salesforce is the Service Provider, Relying Party, or Identity Provider.

## Control Overview

Configure Single Logout on applicable user cases for connections with external applications or identity providers.

## Security Risk If Not Configured

An open active orphan session, which can lead to session hijacking from a lateral movement between applications by a threat actor to access sensitive data without needing an authentication.

## Threat Scenarios

If a user forgets to log out of every app individually, an attacker can use an active "orphan" session to access sensitive data without needing an authentication, using the session.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk severity depends on the user population size and access privileges granted upon login.

## Higher Risk When

Session is not configured with session controls to limit session, which include:

- Ineffective Session Timeout Policy
- Overly Permissive Access Scope
- Overly Permission Login IP Restriction

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- Periodic Review of Service Providers: Review of applications connected to Salesforce as Service Providers and understand the risks.
- Certificate Management: Periodically review the certificate used to enable your org to communicate with the service provider, use trusted CA for certificate.
- Forced Authentication Configured: Ensuring users who are already logged in to Salesforce to reenter their credentials when they try to access the service provider..
- Login timeout: Automatically log users out of the service provider when they log out of Salesforce.
- MFA Enforcement: MFA is enforced for Salesforce users
- IP Login Restriction: IP Login restriction for users based on profiles

## Business and Integration Considerations

Customers should evaluate business justification for external connected apps that require continuous connection in alignment with access policies, regulatory requirements, and user experience expectations.

## Recommended Remediation

Review all configured Service Provider and Identity Provider setup, configure single logout or rotate the credentials periodically.

## Security Health Review Guidance

Security Health Review identifies Single Logout configured in Salesforce to help customers reduce identity federation risk, and prevent unauthorized access with Salesforce-recommended security baselines and Zero Trust principles.

#### See Also

- [MFA with an SSO Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_thirdparty_idp.htm&release=264.0.0&type=5 "With single sign-on (SSO), users log in to Salesforce from another site, like Google (the SSO identity provider). To help prevent unauthorized access to Salesforce accounts, you're required to use multi-factor authentication (MFA) when logging in via SSO. You can set up an SSO flow where users log in to the identity provider and complete MFA before they're redirected to Salesforce. To use this option, Salesforce requires your identity provider to send specific authentication signals that indicate the MFA method.")
- [Configure SAML Single Logout with Salesforce as the Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_saml_sp_configuring.htm&release=264.0.0&type=5 "Configure single logout (SLO) for a SAML identity provider. With SAML SLO, users can log out of either Salesforce or the identity provider to log out of both of them.")
- [Configure OpenID Connect Single Logout with Salesforce as the Relying Party](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_oidc_rp_configuring.htm&release=264.0.0&type=5 "Configure single logout (SLO) for an authentication provider acting as the OpenID Connect provider. With OpenID Connect SLO, users can log out of either Salesforce or the OpenID Connect provider to log out of both of them.")
- [Configure SAML Single Logout with Salesforce as the Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_saml_idp_configuring.htm&release=264.0.0&type=5 "Configure single logout (SLO) for a SAML service provider. With SAML SLO, users can log out of either Salesforce or the service provider to log out of both of them.")
- [Configure OpenID Connect Single Logout with Salesforce as the OpenID Connect Provider](https://help.salesforce.com/s/articleView?id=xcloud.security_auth_slo_oidc_idp_configuring.htm&release=264.0.0&type=5 "Configure single logout (SLO) for an existing connected app acting as the OpenID Connect relying party. With OpenID Connect SLO, users can log out of either Salesforce or the relying party to log out of both of them.")