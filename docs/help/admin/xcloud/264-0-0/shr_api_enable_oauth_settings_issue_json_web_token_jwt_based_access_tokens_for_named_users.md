---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8abe97e252301d59b731588cf70a4ea6dcbc1bc14f4dbeed3358e9b933684a6
title: "API (Enable OAuth Settings): Issue JSON Web Token (JWT)-based Access Tokens for Named Users Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_issue_json_web_token_jwt_based_access_tokens_for_named_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_issue_json_web_token_jwt_based_access_tokens_for_named_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91c104b4613b127019c246118871899247b304cf11cc1cc4e2921922d08a75a3
description: This security setting transitions the Salesforce authorization server from issuing opaque, reference-based access tokens to issuing self-contained, cryptographically signed JSON Web Tokens.
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Issue JSON Web Token (JWT)-based Access Tokens for Named Users Control

This security setting transitions the Salesforce authorization server from issuing opaque, reference-based access tokens to issuing self-contained, cryptographically signed JSON Web Tokens.

## Control Name

Connected Apps: API (Enable OAuth Settings): Issue JSON Web Token (JWT)-based access tokens for named users

## Recommended Configuration

Issue JSON Web Token (JWT)-based access tokens for named users.

## Control Overview

This security setting transitions the Salesforce authorization server from issuing opaque, reference-based access tokens to issuing self-contained, cryptographically signed JSON Web Tokens that include user identity and permission claims.

## Security Risk If Not Configured

The absence of properly enforced JWT access tokens for connected app sessions leads to a vulnerability where legacy token formats are more susceptible to forgery and unauthorized internal resource access through intercepted session identifiers.

## Threat Scenarios

An attacker intercepts an unencrypted session identifier and attempts to replay it against the API tier because the system does not require a structured, signed token that can be validated against a specific public key and expiration timestamp.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to use signed JWTs prevents the external application from locally validating the authenticity and integrity of the token, increasing the reliance on the authorization server for every validation request and potentially delaying the detection of compromised sessions.

## Higher Risk When

When the integration uses long-lived refresh tokens or when the org metadata is exposed via the token payload without sufficient cryptographic protection.

## Low Risk When

If the org mandates short token lifecycles and uses unique digital certificates for every distinct external client application to ensure isolation of the signing keys.

## Business and Integration Considerations

Implementing JWT-based tokens requires the consuming application to possess a JWT library capable of parsing the header, payload, and signature to verify the claim set before processing data.

## Recommended Remediation

Go to the OAuth Policies for the Connected App and select the option to Issue JSON Web Token (JWT)-based access tokens for named users.

## Security Health Review Guidance

Security Health Review identifies the use of JWT-based access tokens as a strongly recommended standard to make sure that all session assertions are signed and verifiable to prevent token forgery and unauthorized resource access.

#### See Also

- [Configure a Connected App to Issue JWT-Based Access Tokens](https://help.salesforce.com/s/articleView?id=xcloud.jwt_connectedapp_enable.htm&type=5&language=en_US)