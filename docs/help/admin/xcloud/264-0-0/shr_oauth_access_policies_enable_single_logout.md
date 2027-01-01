---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f29581f2c0995a3016ae22b9ffb4194b2d89aa2e049cedce8b3820c0702809d
title: OAuth Access Policies - Enable Single Logout Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_oauth_access_policies_enable_single_logout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_oauth_access_policies_enable_single_logout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25e202caf3bc4b7491f6906decda85a2ac53d12c5612d10a21012e4f7c27ebd4
description: Ensures that logging out of one application automatically terminates all associated sessions across the federated identity ecosystem for that connected app.
products:
  - Security
release: "264"
---
# OAuth Access Policies - Enable Single Logout Control

Ensures that logging out of one application automatically terminates all associated sessions across the federated identity ecosystem for that connected app.

## Control Name

OAuth Access Policies - Enable Single Logout

## Control Overview

Ensures that logging out of one application automatically terminates all associated sessions across the federated identity ecosystem for that connected app.

## Description

Configures Salesforce to send and receive logout requests (via SAML or OIDC) to synchronize session termination across different active sessions for the underlying connected app.

## Recommended Configuration

Enable "Single Logout" in the Connected App settings. Provide a valid Single Logout URL and make sure that the SAML Signing Certificate is shared to validate the authenticity of logout requests.

## Security Impact

Closes the orphaned session window where a user believes that they have exited the system but remains logged in to downstream or upstream applications.

## Business Impact

Streamlines the user experience by removing the need for manual logout from multiple tabs and ensures compliance with data privacy standards (for example, GDPR/HIPAA) regarding session destruction.

## Security Risk If Not Configured

Lack of single logout enables unauthorized users to hijack still-active sessions on shared hardware or public terminals after the primary user has logged out of Salesforce from other active sessions.

## Threat Scenarios

Session Hijacking: An attacker uses an open session on a public computer. Insufficient Session Expiration: A user logs out of the IdP but the Salesforce session remains valid for hours.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Risk is amplified in environments with shared workstations where multiple users access the same physical hardware, or environments where inactive session lockout configuration is not enforced.

## Higher Risk When

Inactive session lockout configuration is not enabled, or the Single Logout URL is missing/incorrect, leading to ghost sessions that persist until the timeout period expires.

## Low Risk When

Logging out of the IdP triggers a successful `LogoutRequest` to Salesforce and all other connected service providers.

## Business and Integration Considerations

Requires coordination with business users to ensure that there are no implications of logging out users from all sessions for the connected app causing disruption to daily activities.

## Security Health Review Guidance

Security Health Review identifies Enable Single Lockout configuration enforced at your Salesforce organization.

## Who Is Impacted

Internal employees, administrators, developers, and workforce users accessing connected applications through Salesforce directly.