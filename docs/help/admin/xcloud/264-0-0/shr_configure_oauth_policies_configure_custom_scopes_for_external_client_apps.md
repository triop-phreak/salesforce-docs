---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bd6fe816cbae1a785ab5e23d045865871acdeea5676ebe72d710643bdbebf95
title: "Configure OAuth Policies: Configure Custom Scopes for External Client Apps Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_oauth_policies_configure_custom_scopes_for_external_client_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_configure_custom_scopes_for_external_client_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26c871b87494aae16f390cb2df2986880dd5839362b78f7edb7cbba8b601c6fb
description: This security setting enables Salesforce admins to define specific, limited access permissions that allow external applications to interact only with designated protected resources.
products:
  - Security
release: "264"
---
# Configure OAuth Policies: Configure Custom Scopes for External Client Apps Control

This security setting enables Salesforce admins to define specific, limited access permissions that allow external applications to interact only with designated protected resources.

## Control Name

External Client Apps: Configure OAuth Policies: Configure Custom Scopes for External Client Apps

## Recommended Configuration

Configure Custom Scopes for External Client Apps.

## Control Overview

This security setting enables Salesforce admins to define specific, limited access permissions that allow external applications to interact only with designated protected resources rather than the entire organizational dataset.

## Security Risk If Not Configured

Overly broad custom scopes for connected clients lead to a vulnerability where integrated applications gain excessive control and unauthorized functional capabilities via over-privileged access tokens.

## Threat Scenarios

An external application with an unrestricted custom scope is compromised by an attacker who then uses the elevated token privileges to execute administrative commands or access sensitive data beyond the original business requirement.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to implement granular custom scopes results in a lack of least-privilege enforcement, potentially allowing a single vulnerability in a third-party tool to escalate into a full-scale compromise of the Salesforce environment.

## Higher Risk When

When custom scopes are mapped to global or wildcard permissions that grant the external client the ability to read, write, or delete records across all objects without restriction.

## Low Risk When

If the company uses a robust OAuth scope validator and enforces strict internal code reviews to ensure that each integration only requests the absolute minimum functional claims required for its operation.

## Business and Integration Considerations

Defining precise custom scopes improves the company security posture but requires developers to explicitly update application logic to request and handle restricted tokens for specific API calls.

## Recommended Remediation

Go to the OAuth Settings for the External Client App to define specific Custom Scopes and then assign these scopes to the relevant policies to ensure restricted access for all client requests.

## Security Health Review Guidance

Security Health Review identifies the use of granular custom scopes as a strongly recommended standard to enforce the principle of least privilege and prevent third-party integrations from obtaining excessive control over the Salesforce instance.

#### See Also

- [Configure Custom Scopes for External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.custom_scopes_for_external_client_apps.htm&type=5&language=en_US)