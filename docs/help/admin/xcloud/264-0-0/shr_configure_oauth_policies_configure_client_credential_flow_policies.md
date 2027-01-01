---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5a2bceb9e5dc6426536f6ce8cd7be0e7742d154d8de5c29965db5a20c510098
title: "Configure OAuth Policies: Configure Client Credential Flow Policies Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_oauth_policies_configure_client_credential_flow_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_configure_client_credential_flow_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 053dace32e6840425f7b2a3aa309c4dbb020dbd648bba2973e8b6b3bd434d522
description: This security posture discourages the use of the Client Credentials flow in favor of more secure, user-context-based authentication methods.
products:
  - Security
release: "264"
---
# Configure OAuth Policies: Configure Client Credential Flow Policies Control

This security posture discourages the use of the Client Credentials flow in favor of more secure, user-context-based authentication methods.

## Control Name

External Client Apps: Configure OAuth Policies: Configure Client Credential Flow Policies

## Recommended Configuration

Configure Client Credential Flow Policies.

## Control Overview

This security posture discourages the use of the Client Credentials flow in favor of more secure, user-context-based authentication methods to make sure that all data access is tied to a specific identifiable individual. The Client Credentials flow manages the ability of External Client Apps to authenticate and obtain access tokens using a Client ID and secret without human intervention.

## Security Risk If Not Configured

Using this flow creates a high risk of data abuse because it bypasses user-level authorization, allowing backend service accounts to operate with persistent, autonomous access to the entire organizational dataset.

## Threat Scenarios

A compromised external server uses its stored client credentials to programmatically exfiltrate massive volumes of records or modify critical system configurations without any interactive login or multi-factor authentication challenge.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

The use of over-privileged service identities results in a lack of individual accountability and can lead to a full-scale data breach if the static credentials associated with the external client app are intercepted or leaked.

## Higher Risk When

The client credential flow is mapped to an execution user with broad administrative permissions or when the integration lacks IP address restrictions and request rate limiting.

## Low Risk When

If the company replaces the client credentials flow with a JWT bearer flow using a unique digital certificate or restricts the service account to a highly narrowed permission set and specific network ranges.

## Business and Integration Considerations

While this flow is easier to implement for automated server-to-server processes, it requires a rigorous internal governance process to manage the lifecycle of the service account and its associated permissions.

## Recommended Remediation

Evaluate the integration architecture to transition from the client credentials flow to a more secure method like the JWT Bearer flow and make sure that any remaining service accounts are assigned to a dedicated execution user with the absolute minimum-required access.

## Security Health Review Guidance

Security Health Review identifies these policies as strongly recommended depending on the integration use case, as avoiding or strictly hardening these automated processes helps make sure that backend systems operate with a restricted identity to prevent large-scale data abuse.

#### See Also

- [Configure Client Credential Flow Policies for External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.policies_configure_client_credentials_flow_for_external_client_apps.htm&type=5&language=en_US)