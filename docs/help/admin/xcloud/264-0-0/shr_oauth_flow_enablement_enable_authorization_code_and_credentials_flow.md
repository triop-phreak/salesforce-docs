---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2eafe3ede27fb2dcf9cf66957f4b18733a9f6f8ed9a0dd01aa296836fd2f41f
title: "OAuth Flow Enablement: Enable Authorization Code and Credentials Flow Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_oauth_flow_enablement_enable_authorization_code_and_credentials_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_oauth_flow_enablement_enable_authorization_code_and_credentials_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2f98b5971d9b2e787480df9c345333f12f5db93a30e18b0f2b63140fa2fd5f9
description: This security setting activates a modern OAuth 2.0 extension that lets an application securely exchange a temporary authorization code for access tokens while maintaining a strict link to the application's unique credentials.
products:
  - Security
release: "264"
---
# OAuth Flow Enablement: Enable Authorization Code and Credentials Flow Control

This security setting activates a modern OAuth 2.0 extension that lets an application securely exchange a temporary authorization code for access tokens while maintaining a strict link to the application's unique credentials.

## Control Name

External Client Apps: OAuth Flow Enablement Enable Authorization Code and Credentials Flow

## Recommended Configuration

Enable Authorization Code and Credentials Flow.

## Control Overview

This security setting activates a modern OAuth 2.0 extension that lets an application securely exchange a temporary authorization code for access tokens while maintaining a strict link to the application's unique credentials.

## Security Risk If Not Configured

Without this modernized flow, applications often rely on legacy or less secure methods that do not provide the same level of cryptographic binding between the user's authorization and the specific client application, increasing the risk of token interception.

## Threat Scenarios

An attacker attempts to use a stolen authorization code to gain access to a protected resource, but the attempt fails because the system requires the specific client application's credentials to complete the handshake.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failing to implement this integrated flow can result in a more fragmented security architecture where tokens are easier to spoof or replay across different sessions.

## Higher Risk When

For public-facing web applications or mobile apps that must handle high-volume user traffic across untrusted networks where the interception of a simple authorization code is more likely.

## Low Risk When

If the application already uses the Proof Key for Code Exchange (PKCE) extension to add an additional layer of protection to the standard authorization code flow.

## Business and Integration Considerations

Implementing this flow requires developers to update their application logic to handle both the user authorization response and the subsequent server-side credential verification simultaneously.

## Recommended Remediation

Go to the OAuth settings of the External Client App and select the checkbox to turn on the authorization code and credentials flow.

## Security Health Review Guidance

Security Health Review identifies this flow as a critical security upgrade for complex integrations, so that every token exchange is verified against the identity of the specific application requesting access.

#### See Also

- [Headless Identity APIs: Configure an External Client App for the Authorization Code and Credentials Flow](https://help.salesforce.com/s/articleView?id=xcloud.eca_authorization_code_credentials.htm&type=5&language=en_US)