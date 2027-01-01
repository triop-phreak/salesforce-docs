---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08067e5e7040408ff38883d36588bd7259be17c5ae8ea83fdfd0708ed3450759
title: "Supported SSO Scenarios: Salesforce as the Service Provider Control (Relying Party)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_sso_scenarios_salesforce_as_the_service_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_sso_scenarios_salesforce_as_the_service_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b274457e60e45c06a8f1e03f58b94062a72c3713ce965039ae27d0c03af1556
description: Enables users to authenticate to Salesforce with an external enterprise identity provider (IdP), centralizing authentication and access controls.
products:
  - Security
release: "264"
---
# Supported SSO Scenarios: Salesforce as the Service Provider Control (Relying Party)

Enables users to authenticate to Salesforce with an external enterprise identity provider (IdP), centralizing authentication and access controls.

## Control Name

Single Sign-On for Salesforce Org Access (Salesforce as Service Provider)

## Control Overview

Enables users to authenticate to Salesforce with an external enterprise IdP, centralizing authentication and access controls.

## Description

Users log in to Salesforce using credentials managed by an external IdP such as Okta, Azure AD, Ping, or other SAML/OpenID Connect-compliant providers.

## Recommended Configuration

Enforce SSO for all users with MFA enabled, minimum 12-character password standards, and conditional access policies where applicable.

## Security Impact

Reduces credential theft, phishing success, and unauthorized access by eliminating reliance on local credentials.

## Business Impact

Improves compliance alignment, reduces security incidents, and strengthens governance over workforce access.

## Security Risk If Not Configured

Local authentication with weaker password policies increases the likelihood of account takeover, especially for privileged users.

## Threat Scenarios

Credential stuffing, phishing-based account takeover, abuse of compromised admin credentials.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk increases for orgs with many admins, API users, or access to sensitive business processes.

## Higher Risk When

MFA is not enforced, direct logins are allowed, or users access Salesforce from unmanaged devices.

## Low Risk When

SSO with MFA, IP restrictions, device trust, and session assurance policies are enforced.

## Business and Integration Considerations

Requires coordination with IAM teams. Salesforce natively supports SAML and OpenID Connect integrations.

## Security Health Review Guidance

Security Health Review identifies missing or weak SSO enforcement and prioritizes remediation for workforce and privileged access.

## Who Is Impacted

Internal employees, administrators, developers, and workforce users accessing Salesforce directly.

#### See Also

- [Salesforce as a Service Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_sp_rp_parent.htm&release=264.0.0&type=5 "Configure single sign-on (SSO) so users can log in to your Salesforce org with their credentials from an identity provider or authentication provider. For this use case, you can define an identity provider with Security Assertion Markup Language (SAML). You can also use a predefined authentication provider, configure an OpenID Connect authentication provider, or create a custom authentication provider.")
- [Salesforce as an Identity Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_idp_parent.htm&release=264.0.0&type=5 "Configure single sign-on (SSO) so users can log in to an external service provider or relying party with their Salesforce credentials. You can enable your Salesforce org as a SAML identity provider and integrate a service provider as a SAML external client app or connected app. You can also use OpenID Connect to integrate a relying party with your org.")
- [Delegated Authentication](https://help.salesforce.com/s/articleView?id=xcloud.sso_delauthentication.htm&release=264.0.0&type=5 "Delegated authentication is similar to single sign-on (SSO), but it offers a slightly different experience to users. With delegated authentication, one system relies on another system to validate user credentials. For example, you can configure your Salesforce org to rely on a Lightweight Directory Access Protocol (LDAP) server to validate credentials. Both SSO and delegated authentication enable users to log in to multiple apps with one set of credentials. However, with delegated authentication, users must log in to each app separately.")