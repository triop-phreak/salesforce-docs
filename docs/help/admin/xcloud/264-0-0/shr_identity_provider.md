---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2be4f00c57eb5e0e0d55e9e8ea5c8ceae571d6ec33cfad45abf4403b0b0cff1
title: Identity Provider Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_identity_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_identity_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0f96274829fba95b8fa774555fd7da0baf568ec6b0086abb466354788296f29
description: Configure Salesforce as an Identity Provider (IdP) when you want Salesforce to be the "source of truth."
products:
  - Security
release: "264"
---
# Identity Provider Control

Configure Salesforce as an Identity Provider (IdP) when you want Salesforce to be the "source of truth."

Configuring Salesforce as an IdP allows users to log into Salesforce one time and then access other external applications without logging in again. You can Configure single sign-on (SSO) so users can log in to an external service provider or relying party with their Salesforce credentials. You can enable your Salesforce org as a SAML IdP and integrate a service provider as a SAML external client app or connected app. You can also use OpenID Connect to integrate a relying party with your org.

When properly implemented, your Salesforce org becomes a reliable IdP that helps users to log in to Salesforce one time and then access the other external applications without logging in again. When misconfigured, companies face increased risk of credential compromise, unauthorized access, lateral movement, and reduced visibility into identity posture. Threat Actors don't just have access to your Salesforce org, they are automatically logged into every connected app that trusts Salesforce.

Security Health Review provides information about whether your Salesforce instance is configured as IdP using configuration signals aligned with Salesforce-recommended best practices and highlights gaps that present the highest security and business risk.

## Control Name

Identity Provider Configuration and Validation

## Recommended Configuration

Configure, validate, and regularly review Salesforce Identity Provider setup to make sure that they are correctly scoped and securely integrated.

## Control Overview

Identity Provider setup allows Salesforce to be the IdP allowing users to log in to Salesforce and then access the other external applications listed as Service Providers without logging in again. Proper configuration makes sure that authentication assertions are sent securely through secure signing algorithms, access scopes are configured with the right access control in place.

## Security Risk If Not Configured

Misconfigured IdP setup can allow Salesforce to provide excessive access, incomplete offboarding leading to unauthorized account takeover, or access of the connected Service Providers and also Salesforce through lateral movement.

## Threat Scenarios

Acceptance of forged or replayed authentication tokens, unauthorized user provisioning via misconfigured IdP mappings, trust relationships with deprecated or compromised IdPs, misuse of overly permissive provider configurations.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk severity depends on the number of external applications connected as Service Providers configured, user population size, access privileges granted upon login, and whether providers are externally managed or consumer-facing.

## Higher Risk When

Identity Provider setup is not configured with a strong assertion security algorithm, and excessive permission scopes.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- Periodic Review of Service Providers: Review of applications connected to Salesforce as Service Providers and understand the risks.
- Certificate Management: Periodically review the certificate used to enable your org to communicate with the service provider, use trusted CA for certificate.
- Forced Authentication Configured: Ensuring users who are already logged in to Salesforce to reenter their credentials when they try to access the service provider..
- Secure Attribute Mapping: User attributes and provisioning rules are tightly scoped to enforce least privilege.
- Login timeout: Automatically log users out of the service provider when they log out of Salesforce.
- Metadata Management: Metadata discovery endpoints are kept current and reviewed periodically.
- MFA Enforcement: MFA is enforced for Salesforce users
- IP Login Restriction: IP Login restriction for users with privileges to modify the setup
- Governance Controls: Salesforce setup are centrally governed, documented, and reviewed as part of identity lifecycle management.

## Business and Integration Considerations

Customers should evaluate business justification for each Authentication Provider, especially consumer identity platforms, and ensure alignment with access policies, regulatory requirements, and user experience expectations.

## Recommended Remediation

Review all configured IdP setup, connected Service Providers, disable unused or untrusted providers, validate provider metadata and certificates, restrict attribute mappings, enforce MFA, and establish periodic governance reviews.

## Security Health Review Guidance

Security Health Review identifies an IdP setup configured in Salesforce to help customers reduce identity federation risk, prevent unauthorized access with Salesforce-recommended security baselines and Zero Trust principles by identifying connected Service Providers and IdP setup.

#### See Also

- [Define an Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_predefined_authentication_provider_parent.htm&release=264.0.0&type=5 "To use an authentication provider for single sign-on (SSO), define an authentication provider in Setup by using configuration information from a third-party identity provider. Control security settings, customize the SSO experience with error and logout URLs, and configure registration handler settings. Most authentication providers support single sign-on (SSO) and third-party data access, with the exceptions of GitHub, Microsoft Access Control Service, and X (formerly Twitter).")
- [MFA with an SSO Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.mfa_sso_thirdparty_idp.htm&release=264.0.0&type=5 "With single sign-on (SSO), users log in to Salesforce from another site, like Google (the SSO identity provider). To help prevent unauthorized access to Salesforce accounts, you're required to use multi-factor authentication (MFA) when logging in via SSO. You can set up an SSO flow where users log in to the identity provider and complete MFA before they're redirected to Salesforce. To use this option, Salesforce requires your identity provider to send specific authentication signals that indicate the MFA method.")
- [Salesforce as an Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_parent.htm&release=264.0.0&type=5 "Configure single sign-on (SSO) so users can log in to an external service provider or relying party with their Salesforce credentials. You can enable your Salesforce org as a SAML identity provider and integrate a service provider as a SAML external client app or connected app. You can also use OpenID Connect to integrate a relying party with your org.")
- [Salesforce as a SAML Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_saml_parent.htm&release=264.0.0&type=5 "Set up single sign-on (SSO) by using your Salesforce org or Experience Cloud site as a SAML identity provider for an external service provider, such as Google Apps. In this SSO configuration, users log in to the service provider with their Salesforce credentials. To set up this configuration, enable Salesforce as an identity provider and integrate your service provider using the external client apps framework or the connected apps framework.")
- [Salesforce as an OpenID Connect Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.service_provider_define_oid.htm&release=264.0.0&type=5 "Unlike SAML single sign-on (SSO), when integrating service providers with OpenID Connect, or relying party,you don’t enable Salesforce as an identity provider. You can integrate the service provider, as a connected app with OpenID Connect. Your org can then authenticate users so that they can log in to the relying party.")
- [Integrate Service Providers as Connected Apps with OpenID Connect](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_openid_connect.htm&release=264.0.0&type=5 "To integrate a service provider with your Salesforce org, you can use a connected app that implements OpenID Connect for user authentication. To use this option, the service provider must accept OpenID Connect tokens. Configure a connected app with the OpenID Connect scope for your service provider. The OpenID Connect scope passes user information in an ID token. Users can then log in to the external app with their Salesforce or Experience Cloud credentials.")