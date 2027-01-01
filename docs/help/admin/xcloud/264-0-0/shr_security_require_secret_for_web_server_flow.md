---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e461b2fd18430a36399e17a1000fedf3cf46bc29e56812a91114a9e13bcea225
title: "Security: Require Secret for Web Server Flow Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_security_require_secret_for_web_server_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_security_require_secret_for_web_server_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c7eb02216d098c93eaa1f74587079d35eccda095858a16738ebd6569bba20ee
description: This security setting mandates that the web server or application must provide a unique client secret to Salesforce to complete the exchange of an authorization code for an access token.
products:
  - Security
release: "264"
---
# Security: Require Secret for Web Server Flow Control

This security setting mandates that the web server or application must provide a unique client secret to Salesforce to complete the exchange of an authorization code for an access token.

## Control Name

External Client Apps: Security: Require secret for Web Server Flow

## Recommended Configuration

Require secret for Web Server Flow.

## Control Overview

This security setting mandates that the web server or application must provide a unique client secret to Salesforce to complete the exchange of an authorization code for an access token.

## Security Risk If Not Configured

Without a required secret, the web server flow relies solely on the authorization code, which can be intercepted through browser history, referrer headers, or log files and later exchanged for a session by an unauthorized actor.

## Threat Scenarios

An attacker captures a valid authorization code from a user's redirect URI and successfully impersonates the application to request an access token because the Salesforce endpoint does not require secondary server-side authentication.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Permitting secret-less web server flows allows for widespread session hijacking and unauthorized data access, as the identity of the requesting application is never cryptographically or administratively verified during the token exchange.

## Higher Risk When

If the application is hosted on a shared domain or uses an unencrypted redirect URI, providing multiple vectors for an attacker to observe and steal the authorization code in transit.

## Low Risk When

If the application already enforces Proof Key for Code Exchange (PKCE) for every transaction, as this binds the authorization code to a high-entropy verifier that is unknown to the attacker.

## Business and Integration Considerations

Enabling this requirement makes sure that secrets remain protected on the back-end server, but it requires that the application architecture is capable of securely storing and transmitting the secret without exposing it to the client-side browser.

## Recommended Remediation

Go to the OAuth settings of the External Client App and select the checkbox to require the client secret for the web server flow.

## Security Health Review Guidance

Security Health Review identifies the mandatory use of a client secret for server-side flows as a fundamental defense-in-depth standard, so that sensitive authorization codes cannot be weaponized without a secondary, private credential.

#### See Also

- [Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5&language=en_US)