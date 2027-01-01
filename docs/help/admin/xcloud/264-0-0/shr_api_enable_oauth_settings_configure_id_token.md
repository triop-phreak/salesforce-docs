---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 464e6158f0c9da66c2a20c9dbb2ee4fabaa426bdbde91b0dc6f7a40b6f3abf60
title: "API (Enable OAuth Settings): Configure ID Token Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_configure_id_token.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_configure_id_token.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f871f137747240579c1ac9e82e58a24b25c6baf86cbccd8e0f04fb11a818ba31
description: This security setting defines the cryptographic lifespan and data structure of the OpenID Connect ID token.
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Configure ID Token Control

This security setting defines the cryptographic lifespan and data structure of the OpenID Connect ID token.

## Control Name

Connected Apps: API (Enable OAuth Settings): Configure ID token

## Recommended Configuration

Configure ID token - Token duration in minutes (2mins) | ID Token Audiences | Include Standard Claims | Include Custom Permissions | Custom Attributes.

## Control Overview

This security setting defines the cryptographic lifespan and data structure of the OpenID Connect ID token by specifying the expiration interval, target audience identifiers, and the inclusion of specific user-level metadata.

## Security Risk If Not Configured

Weak ID token duration and improperly managed attributes for application sessions lead to a prolonged identity theft risk where stale tokens containing sensitive user identifiers remain valid for unauthorized reuse.

## Threat Scenarios

An attacker intercepts a long-lived ID token and extracts persistent user metadata or uses the active session to impersonate the victim across multiple downstream integrated systems that share the same audience claim.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to implement short token lifecycles and restricted attribute sets facilitates the unauthorized harvesting of personal identifiers and increases the likelihood of successful replay attacks against the organizational identity layer.

## Higher Risk When

When the ID token includes broad custom attributes containing sensitive business logic or when the audience claim is set to a global value that permits token acceptance by unintended external service providers.

## Low Risk When

If the organization enforces a minimal two-minute expiration window and uses unique audience identifiers to make sure that tokens are cryptographically bound to a single, verified client.

## Business and Integration Considerations

Implementing restrictive ID token policies ensures compliance with data privacy regulations by minimizing the transmission of unnecessary user data, though it requires the consuming application to support frequent token refresh cycles.

## Recommended Remediation

Go to the OAuth Policies for the Connected App, set the ID Token Validity to two minutes, define the ID Token Audiences, and select only the necessary standard and custom claims.

## Security Health Review Guidance

Security Health Review identifies the use of short-lived, claim-restricted ID tokens as a strongly recommended standard to minimize the window of opportunity for credential misuse and to prevent the exposure of persistent user metadata.

#### See Also

- [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_api_integration.htm&type=5&language=en_US)