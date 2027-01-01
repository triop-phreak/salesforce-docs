---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ccb2130c77fc8764f7ea82176fe6ca9b802f091b89e30e7cd78878673799f56
title: Single Sign-On Settings Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_single_sign_on_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_single_sign_on_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ecf899133cc63fdec0e0e3212353913f2c1523451cbbde59cd843a9ccedae9e
description: Single Sign-On centralizes authentication by allowing users to access Salesforce and integrated applications using a trusted identity provider.
products:
  - Security
release: "264"
---
# Single Sign-On Settings Control

Single Sign-On centralizes authentication by allowing users to access Salesforce and integrated applications using a trusted identity provider.

## Control Name

Single Sign-On (SSO) Configuration and Identity Architecture

## Recommended Configuration

Enable centralized SSO using an enterprise Identity Provider (IdP), enforce strong authentication policies, and avoid legacy authentication mechanisms.

## Control Overview

Single Sign-On centralizes authentication by allowing users to access Salesforce and integrated applications using a trusted IdP. Salesforce supports multiple SSO models, including acting as a Service Provider, Identity Provider, or both, and legacy Delegated Authentication. Proper SSO configuration ensures consistent identity enforcement, improved security posture, and reduced credential risk.

## Security Risk If Not Configured

Without properly configured SSO, authentication relies on fragmented or legacy controls, increasing exposure to credential theft, weak passwords, inconsistent MFA enforcement, and unauthorized access to Salesforce and connected systems.

## Threat Scenarios

Weak local passwords exploited through phishing, credential reuse across applications, insecure cross-org SAML trust enabling unintended access, legacy LDAP credential interception.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk severity depends on user population size, privilege levels, exposure of the org to the internet, and the authentication mechanisms used across integrated systems.

## Higher Risk When

Local Salesforce authentication is used with weak password standards, MFA is not enforced, IdP chaining is overly permissive, or Delegated Authentication relies on legacy LDAP.

## Low Risk When

This control can be considered low risk when one or more compensating controls are implemented, including:

- Enterprise Identity Provider: Salesforce is integrated with a centralized IdP that enforces strong password policies and user lifecycle management.
- Multi-Factor Authentication: MFA is enforced at the IdP or via Salesforce high-assurance authentication policies.
- Modern Authentication Standards: SAML or OpenID Connect is used instead of legacy Delegated Authentication.
- Secure Identity Provider Chaining: Cross-org SAML and Experience Cloud trust relationships are explicitly scoped, documented, and periodically reviewed.
- Legacy Authentication Retirement: Delegated Authentication via LDAP is deprecated or tightly controlled with additional protections.

## Business and Integration Considerations

Customers should consider user experience, integration compatibility, partner access, and migration planning when implementing or modernizing SSO. Legacy systems can require phased transition to modern identity platforms.

## Recommended Remediation

Implement centralized SSO using a trusted IdP, enforce MFA and strong password policies, review and restrict IdP chaining, migrate away from Delegated Authentication, and regularly review authentication logs and access patterns.

## Security Health Review Guidance

Security Health Review highlights SSO and identity architecture controls to help customers strengthen authentication, reduce identity-related risk, and align with Salesforce-recommended security baselines and Zero Trust principles.

#### See Also

- [Single Sign-On Terminology](https://help.salesforce.com/s/articleView?id=xcloud.sso_terminology.htm&release=264.0.0&type=5 "Do you want to configure single sign-on (SSO) for your org? Get acquainted with some key terminology first.")
- [Single Sign-On Use Cases](https://help.salesforce.com/s/articleView?id=xcloud.sso_use_cases.htm&release=264.0.0&type=5 "When you want users to move seamlessly between Salesforce orgs and applications without logging in repeatedly, set up single sign-on (SSO). Depending on the use case, you can configure SSO so users log in to your Salesforce org from a third-party application, such as a corporate portal. You can also set up SSO to allow users to log in to another application from your Salesforce org. You can even configure an SSO chain where users log in to a third-party application to access Salesforce and then use Salesforce to access another org. Or configure a less centralized login experience, where users can log in to multiple apps with the same user credentials.")
- [Salesforce as an Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_parent.htm&release=264.0.0&type=5 "Configure single sign-on (SSO) so users can log in to an external service provider or relying party with their Salesforce credentials. You can enable your Salesforce org as a SAML identity provider and integrate a service provider as a SAML external client app or connected app. You can also use OpenID Connect to integrate a relying party with your org.")
- [Salesforce as a Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_sp_rp_parent.htm&release=264.0.0&type=5 "Configure single sign-on (SSO) so users can log in to your Salesforce org with their credentials from an identity provider or authentication provider. For this use case, you can define an identity provider with Security Assertion Markup Language (SAML). You can also use a predefined authentication provider, configure an OpenID Connect authentication provider, or create a custom authentication provider.")
- [Salesforce as Service Provider and Identity Provider for SSO](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_both_sp_idp.htm&release=264.0.0&type=5 "Depending on your authentication needs, you can create an identity provider chain, configure SAML single sign-on (SSO) across multiple orgs or Experience Cloud sites, or use the predefined Salesforce authentication provider. If you want users to log in to Salesforce from a third-party identity provider and immediately have access to a client app, set up an identity provider chain. If you want users to access several orgs or sites with one set of credentials, set up SAML SSO between multiple orgs or sites. You can also set up SSO between two orgs with the Salesforce authentication provider, which authenticates users and authorizes access to protected data.")