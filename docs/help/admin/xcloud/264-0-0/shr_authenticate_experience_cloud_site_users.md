---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc03c297e0e59573b4048cee878ee1f661dc76d7ee1e167bcee0d581f2aea32a
title: Authenticate Experience Cloud Site Users Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_authenticate_experience_cloud_site_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_authenticate_experience_cloud_site_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7796afb099b855197d4e1382c62172fec05f33f848188ed2c86d41ec77f5a83
description: The control objective of enabling SAML-based SSO for Experience Site users is to centralize external identity management.
products:
  - Security
release: "264"
---
# Authenticate Experience Cloud Site Users Control

The control objective of enabling SAML-based SSO for Experience Site users is to centralize external identity management.

## Control Name

Experience Cloud Site Users Authentication

## Recommended Configuration

Enable centralized SSO integrated with SAML authentication using an enterprise Identity Provider (IdP), enforce strong authentication policies.

## Control Overview

The control objective of enabling SAML-based SSO for Experience Site users is to centralize external identity management, making sure that partners and customers authenticate against a single, managed corporate directory. This setup allows for real-time access revocation and consistent enforcement of enterprise security policies, such as Multi-Factor Authentication (MFA), preventing unauthorized access from orphaned or weak local credentials.

## Security Risk If Not Configured

The primary security risk is a credential management gap where external users maintain active, unmonitored access via weak local passwords that are not synchronized with your corporate identity store. This lack of centralized control prevents real-time de-provisioning, allowing terminated partners or customers to retain access to proprietary documents and sensitive data long after their professional relationship has ended.

## Threat Scenarios

An attacker exploits a weak or reused password on a partner's personal account to gain unauthorized entry into your Experience Site, silently harvesting proprietary pricing or customer data. Because the account is managed locally rather than through a centralized SSO, your IT team remains unaware of the breach and cannot instantly revoke access across the entire ecosystem.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk severity depends on user privilege levels, sharing rules, and the authentication mechanisms used.

## Higher Risk When

Lack of strict roles and permissions of object access defined for users and profiles.

## Low Risk When

This control can be considered low risk when one or more compensating controls are implemented, including:

- Multi-Factor Authentication: MFA is enforced at the IdP or via Salesforce high-assurance authentication policies.
- Login IP Allowlist: Restrict the IP address of the user profile to ensure it is from a trusted network.

## Business and Integration Considerations

Customers should consider their business process, users permission and roles, and user experience for configuring the authentication process for experience site users.

## Recommended Remediation

Configure Experience Site Users to authenticate using SAML.

## Security Health Review Guidance

Require SAML authentication for experience site users.

#### See Also

- [Authentication Provider SSO](https://help.salesforce.com/s/articleView?id=xcloud.sso_authentication_providers.htm&release=264.0.0&type=5 "With authentication providers, your users can log in to your Salesforce org or Experience Cloud site with single sign-on (SSO) using credentials from a third party. Authentication providers also give your users access to protected third-party data. Salesforce offers several ways to configure authentication providers, such as with OpenID Connect or with a custom OAuth 2.0 configuration. Which protocol you can use depends on the third party.")
- [Configure SAML SSO Between Salesforce Orgs or Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=xcloud.sso_between_multiple_orgs.htm&release=264.0.0&type=5 "If your company deploys more than one Salesforce org or Experience Cloud site, set up SAML single sign-on (SSO) so users can easily move between them. In this SSO configuration, a single org or site acting as the identity provider authenticates users for one or more orgs or sites in the service provider role. Users can log in to all orgs or sites with a single set of credentials.")
- [SAML for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_auth_configure_saml.htm&type=5&language=en_US)