---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b43be4ba60468a42e5a5a111f09eb77ec90895c40555d7a591e90eb128d2bc2
title: "API (Enable OAuth Settings): Require Secret for Refresh Token Flow Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_require_secret_for_refresh_token_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_require_secret_for_refresh_token_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dc08e33c948e9ca72b5371042745a18f7b45acb6366cab41d77e23ce1518bb9
description: This control mandates that a confidential client application must provide its Client Secret when exchanging a refresh token for a new access token to verify the client's identity.
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Require Secret for Refresh Token Flow Control

This control mandates that a confidential client application must provide its Client Secret when exchanging a refresh token for a new access token to verify the client's identity.

## Control Name

Connected App: API (Enable OAuth Settings): Require Secret for Refresh Token Flow

## Recommended Configuration

Require Secret for Refresh Token Flow.

## Control Overview

This control mandates that a confidential client application must provide its Client Secret when exchanging a refresh token for a new access token to verify the client's identity.

## Security Risk If Not Configured

An attacker who steals a refresh token can obtain new access tokens indefinitely without needing the application's private credentials, effectively bypassing a critical authentication factor.

## Threat Scenarios

An attacker extracts a refresh token from a compromised mobile device or log file and uses it from a separate, unauthorized server to maintain persistent, "headless" access to the user's Salesforce data.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The failure to require a secret enables long-term, undetected persistence within the environment, significantly extending the duration of a data breach beyond the life of the initial session.

## Higher Risk When

Refresh tokens have no expiration date or when the connected app is associated with high-privilege integration users that can access sensitive PII or system metadata.

## Low Risk When

If Refresh Token Rotation is enabled, as this makes sure that any stolen refresh token is rendered useless immediately after its first unauthorized use.

## Business and Integration Considerations

Enforcing this requirement may break legacy integrations or mobile apps that were not designed to store or transmit a client secret during the background refresh process.

## Recommended Remediation

Go to the OAuth Settings of the Connected App and select the checkbox for "Require Secret for Refresh Token Flow."

## Security Health Review Guidance

Security Health Review identifies this control as a vital defense against session persistence, so that a stolen token alone is insufficient to maintain a permanent backdoor into the org.

#### See Also

- [Require the Client Secret during the Refresh Token Flow](https://help.salesforce.com/s/articleView?id=release-notes.rn_identity_require_client_secret_refresh_token_flow.htm&release=230&type=5&language=en_US)
- [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm&type=5&language=en_US)