---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b91fc2a76a94ea55e43f89eb2df88d342496ac4560345ab178ba78dd53ab9ca
title: "Configure OAuth Policies: Stage, Rotate, and Delete OAuth Credentials for an External Client App Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_oauth_policies_stage_rotate_and_delete_oauth_credentials_for_an_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_stage_rotate_and_delete_oauth_credentials_for_an_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51d2800441d8f69201f381cbebfeff95b58e22cc3752035cf04c9b3de5fd83e9
description: This security process uses the Salesforce REST API to programmatically generate, rotate, and retire consumer secrets and consumer keys for External Client Apps without exposing them in the administrative user interface.
products:
  - Security
release: "264"
---
# Configure OAuth Policies: Stage, Rotate, and Delete OAuth Credentials for an External Client App Control

This security process uses the Salesforce REST API to programmatically generate, rotate, and retire consumer secrets and consumer keys for External Client Apps without exposing them in the administrative user interface.

## Control Name

External Client Apps: Configure OAuth Policies: Stage, Rotate, and Delete OAuth Credentials for an External Client App

## Recommended Configuration

Stage, Rotate, and Delete OAuth Credentials for an External Client App.

## Control Overview

This security process uses the Salesforce REST API to programmatically generate, rotate, and retire consumer secrets and consumer keys for External Client Apps without exposing them in the administrative user interface.

## Security Risk If Not Configured

The absence of automated credential management via the API leads to an increased likelihood of secret leakage in system logs or configuration files, eventually resulting in unauthorized API access through long-lived, static credentials.

## Threat Scenarios

A legacy consumer secret is inadvertently captured in a developer log or version control system and exploited by an attacker to establish a persistent connection to the environment because the credential was never rotated.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to implement a structured rotation policy allows a single compromised secret to remain a viable entry point indefinitely, potentially leading to large-scale data exfiltration that remains undetected by standard monitoring.

## Higher Risk When

When credentials are manually handled by multiple administrators or when the same secret is hard-coded across various distributed server environments and high-traffic logging systems.

## Low Risk When

If the company uses a dedicated key management service to consume the API-generated secrets and enforces very short intervals for automated credential invalidation.

## Business and Integration Considerations

Implementing programmatic rotation requires coordination between the Salesforce API and the client application to ensure that the transition to new credentials occurs without causing service downtime or authentication failures.

## Recommended Remediation

Use the External Client App Credential REST API to stage new credentials, update the client application with the new values, and then delete the previous credentials to make sure that only the current set remains active.

## Security Health Review Guidance

Security Health Review identifies the programmatic rotation of secrets as a strongly recommended standard for modern integrations to make sure that sensitive authentication artifacts are never handled in cleartext or retained beyond their necessary lifecycle.

#### See Also

- [Stage, Rotate, and Delete OAuth Credentials for an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.eca_stage_oauth_credentials.htm&type=5&language=en_US)