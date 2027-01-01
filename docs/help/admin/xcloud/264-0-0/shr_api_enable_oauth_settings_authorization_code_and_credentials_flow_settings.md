---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2e306f7ad5eed55d39d394c80303a6e018f68faf213f98e4ca8fdcb1c3d5ace
title: "API (Enable OAuth Settings): Authorization Code and Credentials Flow Settings Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_authorization_code_and_credentials_flow_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_authorization_code_and_credentials_flow_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 972c28839c9d771c5dbddfd2f6ce525c0a0c185d3836bd6fdc5b3aba61275244
description: This control configures the specific security requirements for the "Authorization Code and Credentials Flow".
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Authorization Code and Credentials Flow Settings Control

This control configures the specific security requirements for the "Authorization Code and Credentials Flow".

## Control Name

Connected Apps: API (Enable OAuth Settings): Authorization Code and Credentials Flow Settings

## Recommended Configuration

Enable Authorization Code and Credentials Flow.

Do Not Require or Deselect Require Secret For Web Server Flow and Require Secret for Refresh Token Flow.

## Control Overview

This control configures the specific security requirements for the "Authorization Code and Credentials Flow," determining whether a Client Secret must be validated based on whether the application is a "Private Client" (server-side) or a "Public Client" (browser/mobile).

## Security Risk If Not Configured

Incorrectly requiring a secret for public clients forces the hard coding of credentials into front-end code where they are easily stolen, while failing to require a secret for private clients allows attackers to exchange intercepted codes without needing the application's private key.

## Threat Scenarios

An attacker decompiles a mobile app to extract a hard-coded Client Secret or intercepts an authorization code from a server-side app and successfully trades it for a high-privilege access token because no secret was required for the exchange.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Misconfiguration leads to either the compromise of client credentials or the enablement of unauthorized session hijacking, both of which result in persistent, unauthenticated access to sensitive data.

## Higher Risk When

When the flow is used for high-privilege integrations that lack PKCE (Proof Key for Code Exchange) as a secondary defense or when secrets are stored in plain-text client-side repositories.

## Low Risk When

When "Private Clients" strictly enforce secrets stored in secure server-side vaults and "Public Clients" use PKCE to secure the exchange without needing a vulnerable shared secret.

## Business and Integration Considerations

Implementing this correctly requires a clear architectural distinction between backend-driven and frontend-driven applications to make sure that the appropriate "Secret" policy is applied without breaking the authentication handshake.

## Recommended Remediation

For private/server-side clients, select both "Require Secret for Web Server Flow" and "Require Secret for Refresh Token Flow"; For public/mobile clients, deselect these options and implement PKCE instead.

## Security Health Review Guidance

Security Health Review highlights that the security of a secret depends entirely on the client's ability to protect it, and mandates that no shared secrets ever be exposed to the browser or mobile environment.

#### See Also

- [Configure a Connected App for the Authorization Code and Credentials Flow](https://help.salesforce.com/s/articleView?id=xcloud.authorization_code_credentials_configure.htm&type=5&language=en_US)