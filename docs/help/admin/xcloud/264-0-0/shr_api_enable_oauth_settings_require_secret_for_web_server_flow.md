---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a45cbc727214978025a97e9d2b48699c8d68bb0648d248c47376b9d867362c38
title: "API (Enable OAuth Settings): Require Secret for Web Server Flow Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_require_secret_for_web_server_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_require_secret_for_web_server_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ca0411e1a518ccd6f035f9a91c78ebe801fd95891cf81019798e34e93e6dc21
description: This control mandates that the client application provides its cryptographically strong Client Secret during the exchange of an authorization code for an access token to verify the client's identity.
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Require Secret for Web Server Flow Control

This control mandates that the client application provides its cryptographically strong Client Secret during the exchange of an authorization code for an access token to verify the client's identity.

## Control Name

Connected Apps: API (Enable OAuth Settings): Require Secret for Web Server Flow

## Recommended Configuration

Require Secret for Web Server Flow.

## Control Overview

This control mandates that the client application provides its cryptographically strong Client Secret during the exchange of an authorization code for an access token to verify the client's identity.

## Security Risk If Not Configured

The Web Server Flow (Authorization Code Grant) may allow an attacker who intercepts a temporary authorization code to successfully trade it for a long-lived access token without proving they control the authorized backend server.

## Threat Scenarios

An adversary intercepts an authorization code via a browser redirect or log leakage and immediately executes a token exchange from their own infrastructure, successfully impersonating the legitimate application to gain access to the user's data.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Failure to require a secret facilitates unauthorized session establishment and data exfiltration, effectively turning a temporary, one-time code into a persistent gateway for account takeover.

## Higher Risk When

When the application is hosted on a shared server or uses a custom URI scheme that increases the likelihood of authorization code interception by malicious local apps or network proxies.

## Low Risk When

If the company has implemented PKCE (Proof Key for Code Exchange) as a compensating control, which adds a secondary dynamic layer of verification to the code exchange process.

## Business and Integration Considerations

Enabling this requirement may break existing integrations if the third-party client was incorrectly configured to bypass the secret exchange or if the client-side code does not have secure access to the secret.

## Recommended Remediation

Go to the Connected App OAuth Settings in Setup and select the checkbox for "Require Secret for Web Server Flow."

## Security Health Review Guidance

Security Health Review identifies this as a foundational "Confidential Client" requirement so that sensitive CRM data is only released to verified, server-side applications that can protect their credentials.

#### See Also

- [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm&type=5&language=en_US)