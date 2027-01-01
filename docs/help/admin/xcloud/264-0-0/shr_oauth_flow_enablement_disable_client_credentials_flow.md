---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 576f68bca47093369bd0edfce004ee34be245fcd6328e296b303f6e224e7d88b
title: "OAuth Flow Enablement: Disable Client Credentials Flow Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_oauth_flow_enablement_disable_client_credentials_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_oauth_flow_enablement_disable_client_credentials_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 415d0f4bbee12fd32b9e48638305de68720ad55dcdb4a59c7e6e8d906034098e
description: This security setting deactivates the OAuth 2.0 grant type that lets an application authenticate and access data using only its own credentials without any user intervention or presence.
products:
  - Security
release: "264"
---
# OAuth Flow Enablement: Disable Client Credentials Flow Control

This security setting deactivates the OAuth 2.0 grant type that lets an application authenticate and access data using only its own credentials without any user intervention or presence.

## Control Name

External Client Apps: OAuth Flow Enablement: Disable Client Credentials Flow

## Recommended Configuration

Disable Client Credentials Flow.

## Control Overview

This security setting deactivates the OAuth 2.0 grant type that lets an application authenticate and access data using only its own credentials without any user intervention or presence.

## Security Risk If Not Configured

When this flow is enabled, the compromise of a single set of client credentials grants an attacker persistent, autonomous access to the entire org’s data at a high privilege level, completely bypassing multi-factor authentication.

## Threat Scenarios

A malicious actor gains access to a plaintext client secret stored in a configuration file and uses it to programmatically exfiltrate sensitive records through a background process that never expires.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Permitting unattended machine-to-machine authentication increases the probability of long-term data breaches because the access remains active even if individual user passwords are changed or accounts are deactivated.

## Higher Risk When

If the associated integration user has been granted administrative permissions or the ability to modify all data across multiple objects.

## Low Risk When

If the company enforces strict IP address filtering for the specific integration and uses certificates instead of shared secrets for the authentication handshake.

## Business and Integration Considerations

Disabling this flow will immediately break any automated back-end integrations, scheduled data synchronizations, or server-side applications that do not support a user-driven authorization process.

## Recommended Remediation

Go to the OAuth settings of the External Client App and make sure that the checkbox for the client credentials flow is deselected.

## Security Health Review Guidance

Security Health Review identifies the elimination of static, unattended credentials as a mandatory step in a defense-in-depth strategy, favoring interactive or certificate-based authentication methods that provide superior visibility and continuous verification.

#### See Also

- [Configure an External Client App for OAuth 2.0 Client Credentials Flow](https://help.salesforce.com/s/articleView?id=xcloud.meta_configure_client_credentials_flow_for_external_client_apps.htm&type=5&language=en_US)