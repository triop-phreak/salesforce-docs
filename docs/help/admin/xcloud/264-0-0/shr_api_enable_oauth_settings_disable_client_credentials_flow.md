---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 734dce5dd3de5558c66c1250bdd9b002896129c8d4a3f5f2d89afd1da74bdf8c
title: "API (Enable OAuth Settings): Disable Client Credentials Flow Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_disable_client_credentials_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_disable_client_credentials_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4e11c455d48ef8eb2cba5d3e07b7103e640a6a5315ae34c38515c708d37f44e
description: This control involves disabling the insecure "Client Credentials" flows in favor of high-assurance, certificate-based authentication methods like the JWT Bearer Flow or External Client Apps (ECA).
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Disable Client Credentials Flow Control

This control involves disabling the insecure "Client Credentials" flows in favor of high-assurance, certificate-based authentication methods like the JWT Bearer Flow or External Client Apps (ECA).

## Control Name

Connected Apps: API (Enable OAuth Settings): Disable Client Credentials Flow

## Recommended Configuration

Disable Client Credentials Flow.

## Control Overview

This control involves disabling the insecure "Client Credentials" flows in favor of high-assurance, certificate-based authentication methods like the JWT Bearer Flow or External Client Apps (ECA).

## Security Risk If Not Configured

These flows often rely on a static Client ID and Client Secret (and sometimes user passwords) that act as "shared secrets," which are easily compromised if hard-coded in scripts or exposed in configuration files.

## Threat Scenarios

An attacker discovers a hard-coded Client Secret in a public GitHub repository or internal documentation and uses it to programmatically authenticate as a high-privilege service account, gaining full API access to the Org.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The use of insecure credentials leads to persistent, non-interactive account takeover, allowing an adversary to exfiltrate mass quantities of data or modify system configuration without triggering traditional MFA challenges.

## Higher Risk When

If the Client Credentials flow is associated with a user assigned to the "System Administrator" profile or a profile with "Modify All Data" permissions.

## Low Risk When

If the company has implemented strict Login IP Ranges for the integration user and uses real-time API Request Monitoring to detect anomalous high-volume traffic.

## Business and Integration Considerations

Disabling these flows requires migrating existing middleware (for example, MuleSoft, Boomi, or custom Python scripts) to use certificate-based JWT flows, which involves managing X.509 certificates and updating client-side logic.

## Recommended Remediation

Go to the Connected App OAuth Settings, uncheck the "Enable Client Credentials Flow" box, and transition the integration to use the JWT Bearer Flow with a digital certificate.

## Security Health Review Guidance

Security Health Review identifies the removal of legacy, password-based credential flows as a critical step in modernizing identity security and moving toward a Zero Trust architecture for all system-to-system integrations.

#### See Also

- [Configure a Connected App for the OAuth 2.0 Client Credentials Flow](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_client_credentials_setup.htm&type=5&language=en_US)