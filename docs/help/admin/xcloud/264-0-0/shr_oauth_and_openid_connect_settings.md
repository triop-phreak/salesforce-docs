---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cc591705c08bbbb30d4c2ade8c47a7cdf050b2f51e25f2e837d6cc0a4d6a448
title: OAuth and OpenID Connect Settings Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_oauth_and_openid_connect_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_oauth_and_openid_connect_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca5524d05696a4884416053237cd35ce8ec34f35593aea1fbdafe68e3b4cee16
description: OAuth is primarily used to provide secure, delegated access to the platform's data for external applications.
products:
  - Security
release: "264"
---
# OAuth and OpenID Connect Settings Control

OAuth is primarily used to provide secure, delegated access to the platform's data for external applications.

## Control Name

OAuth and OpenID Connect Settings

## Recommended Configuration

Enforce secure OAuth settings and disable weak OAuth flows.

## Control Overview

OAuth is primarily used to provide secure, delegated access to the platform's data for external applications—such as mobile apps, third-party integrations, or custom web portals—without requiring users to share their Salesforce credentials directly with those apps. Secure configuration of the OAuth settings or flow helps secure OAuth secrets are protected.

## Security Risk If Not Configured

An insecure OAuth setup in Salesforce creates a backdoor vulnerability where stolen or over-privileged tokens allow attackers to bypass standard security controls like Multi-Factor Authentication (MFA) and password prompts.

## Threat Scenarios

Compromised external app or Supply Chain Compromise allowing attacker targets a widely used third-party integration rather than Salesforce itself. Because these tokens are "pre-authorized" by a Salesforce admin, the attacker can replay them to gain instant, high-privilege access to sensitive CRM data without ever needing a username, password, or Multi-Factor Authentication (MFA).

## Estimated CVSS Score Range

Critical (9.0–10.0) or High (7.0–8.9), depending on the OAuth setup.

## Risk Impact Considerations

Risk severity depends on the settings and flow configured, API scope, and the OAuth client endpoint security.

## Higher Risk When

Session controls are not enforced for production orgs, sandbox or developer orgs: Full Access Scope API Lack of IP allow list Single Logout configuration.

## Low Risk When

This control can be considered low risk when one or more of the following are implemented:

- Limited API Scope: The API scope of the integration user is restricted based on least privilege
- Periodic Token Refresh: Token is refreshed periodically and enforce secret validation when token is refreshed
- Login IP Allowlist: Restrict the IP address of the connected app to ensure it is from a trusted network.
- Require Proof Key for Code Exchange (PKCE): Ensuring that only the exact client that requested the login can actually use the resulting code.
- Single Logout: Terminate all sessions when a user logs out.

## Business and Integration Considerations

Customers should assess the OAuth settings compatibility with the external application, automation tools, and integrations.

## Recommended Remediation

Enable secure OAuth flow for connected apps, restrict the connection to trusted networks, and limit the API scope.

## Security Health Review Guidance

Security Health Review evaluates OAuth settings by inspecting the type of flows enabled, token rotation settings, single logout, API scope, and IP Allow List login methods to help customers reduce credential-based attack risk and align with Salesforce-recommended security baselines and Zero Trust principles.

#### See Also

- [OAuth 2.0 Username-Password Flow Blocked by Default](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_username-password_flow_blocked_by_default.htm&release=244&type=5&language=en_US)
- [Oauth 2.0 User-Agent Flow Settings](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_user_agent_flow.htm&type=5&language=en_US)
- [Block Authorization Flows to Improve Security](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_disable_username_password_flow.htm&type=5&language=en_US)
- [Enable Oauth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm&type=5&language=en_US)