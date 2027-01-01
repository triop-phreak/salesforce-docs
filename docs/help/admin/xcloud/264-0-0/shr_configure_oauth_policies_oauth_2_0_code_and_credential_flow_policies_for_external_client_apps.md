---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ca3df0c67dc694926f476004ac9306a59488e5b1996fd47549326d164478790
title: "Configure OAuth Policies: OAuth 2.0 Code and Credential Flow Policies for External Client Apps Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_oauth_policies_oauth_2_0_code_and_credential_flow_policies_for_external_client_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_oauth_2_0_code_and_credential_flow_policies_for_external_client_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d74b079ec0421647ed1b00bdc8c4c61767b449b08ad528377c8a0066cc2f8f6
description: This security setting defines the specific operational parameters and authorization constraints for both interactive authorization code exchanges and automated machine-to-machine client credential flows.
products:
  - Security
release: "264"
---
# Configure OAuth Policies: OAuth 2.0 Code and Credential Flow Policies for External Client Apps Control

This security setting defines the specific operational parameters and authorization constraints for both interactive authorization code exchanges and automated machine-to-machine client credential flows.

## Control Name

External Client Apps: Configure OAuth Policies: OAuth 2.0 Code and Credential Flow Policies for External Client Apps

## Recommended Configuration

Configure OAuth 2.0 Code and Credential Flow Policies for External Client Apps.

## Control Overview

This security setting defines the specific operational parameters and authorization constraints for both interactive authorization code exchanges and automated machine-to-machine client credential flows to regulate how tokens are issued.

## Security Risk If Not Configured

The absence of flow-specific policies leads to a heightened risk of authentication artifact theft and unauthorized session acquisition because the system lacks the granular barriers necessary to prevent the exploitation of intercepted codes or credentials.

## Threat Scenarios

An attacker intercepts a transient authorization code or a static client secret and successfully exchanges it for a high-privilege access token because the endpoint does not enforce secondary validation or strict execution user isolation.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to implement these policies facilitates the weaponization of stolen authentication artifacts, potentially allowing unauthorized actors to maintain persistent access to the organizational data tier without being detected by standard identity monitoring.

## Higher Risk When

The integration uses a broad scope of data permissions and lacks supplemental controls like Proof Key for Code Exchange (PKCE) or source-based network restrictions.

## Low Risk When

If the company mandates the use of the JWT bearer flow with digital certificates and enforces strict IP address filtering for all incoming token requests.

## Business and Integration Considerations

Configuring these policies ensures that third-party integrations adhere to corporate security standards, though it requires a detailed inventory of application architectures to make sure that the chosen flow matches the technical capabilities of the client.

## Recommended Remediation

Go to the OAuth Policies for the External Client App and explicitly turn on the required flows while assigning a dedicated, minimally privileged execution user for any automated processes.

## Security Health Review Guidance

Security Health Review identifies these policies as strongly recommended depending on the integration use case, as these controls help make sure that backend automated processes and interactive sessions operate with restricted identities to prevent large-scale data abuse.

#### See Also

- [Configure OAuth 2.0 Code and Credential Flow Policies for External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.policies_configure_authorization_code_credentials_flow_for_external_client_apps.htm&type=5&language=en_US)