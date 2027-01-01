---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 430b93872c08f13c9e6c17ac117fe11c5e46dbc3ecddef03d53949df49d8a637
title: "Web App: SAML Policy Strengthening, Single Logout, Signature Verification, and Encrypting Response"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_web_app_saml_policy_strengthening_single_logout_signature_verification_and_encrypting_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_web_app_saml_policy_strengthening_single_logout_signature_verification_and_encrypting_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06bd37d9196b6c1fd077aac40bd060f7e3add9f88e5f62dfc62471754d646c52
description: This suite of security policies terminates SAML-based sessions globally upon logout, that all incoming authentication requests are cryptographically verified for authenticity.
products:
  - Security
release: "264"
---
# Web App: SAML Policy Strengthening, Single Logout, Signature Verification, and Encrypting Response

This suite of security policies terminates SAML-based sessions globally upon logout, that all incoming authentication requests are cryptographically verified for authenticity.

## Control Name

External Client Apps: Web App (Enable SAML Settings): SAML Policy Strengthening

## Recommended Configuration

After enabling SAML, configure the required policies:

- Enable single logout - Select
- Verify request signatures - Select
- Verify request signatures - Select
- Encrypt SAML response - Select

## Control Overview

This suite of security policies terminates SAML-based sessions globally upon logout, that all incoming authentication requests are cryptographically verified for authenticity, and that user identity data is encrypted during transit.

## Security Risk If Not Configured

Without these policies, a company is vulnerable to session abandonment where an application remains active after a user logs out, as well as SAML assertion wrapping or injection attacks where an attacker forges identity data to gain unauthorized access.

## Threat Scenarios

An attacker intercepts a plaintext SAML assertion containing sensitive user attributes or replays a previously captured authentication request to bypass login requirements because the system does not enforce request signatures or response encryption.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to implement these controls lead to the exposure of personally identifiable information (PII) during the authentication handshake and allows for persistent unauthorized access to the service provider through abandoned or hijacked sessions.

## Higher Risk When

If the service provider handles regulated data (such as HIPAA or PCI-compliant records) or if users frequently access the application from public or unmanaged networks where session hijacking is more prevalent.

## Low Risk When

If the SAML integration is strictly limited to an internal, isolated network where all traffic is already encrypted via mutual TLS and physical access to devices is tightly controlled.

## Business and Integration Considerations

Enabling these features requires the service provider to support advanced SAML 2.0 capabilities, including the ability to store private keys for decryption and the technical logic to process global logout signals.

## Recommended Remediation

Go to the SAML 2.0 Settings of the External Client App and select the checkboxes to turn on single logout, verify request signatures, and encrypt the SAML response.

## Security Health Review Guidance

Security Health Review identifies the combination of signature verification and assertion encryption as a mandatory standard for federated identity, to maintain the integrity and confidentiality of user data across diverse trust boundaries.

#### See Also

- [Configure the External Client App's SAML 2.0 Settings and Policies](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5&language=en_US)