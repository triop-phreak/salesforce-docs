---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5530968f03719ac490277ff5c12daef086cc058c2d7f8b0756a1db8c25c84d1d
title: "Configure OAuth Policies: Manage External Client App OAuth Usage Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_oauth_policies_manage_external_client_app_oauth_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_manage_external_client_app_oauth_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c816a42e89b1711c3a0088a8053cc01d4bd19501214bab330533138925a233b
description: This security setting provides Salesforce admins with a centralized interface to monitor, install, and block individual External Client App instances to regulate which third-party integrations can actively access organizational data.
products:
  - Security
release: "264"
---
# Configure OAuth Policies: Manage External Client App OAuth Usage Control

This security setting provides Salesforce admins with a centralized interface to monitor, install, and block individual External Client App instances to regulate which third-party integrations can actively access organizational data.

## Control Name

External Client Apps: Configure OAuth Policies: Manage External Client App OAuth Usage

## Recommended Configuration

Manage External Client App OAuth Usage.

## Control Overview

This security setting provides Salesforce admins with a centralized interface to monitor, install, and block individual External Client App instances to regulate which third-party integrations can actively access organizational data.

## Security Risk If Not Configured

Unmonitored OAuth usage for external client applications leads to unauthorized application activity and data exfiltration that may proceed undetected due to a lack of visibility into active session lifecycles and integration permissions.

## Threat Scenarios

A previously authorized but now insecure third-party application continues to programmatically harvest sensitive records long after its business utility has ended because the admin has no mechanism to audit or revoke its active OAuth footprint.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to actively manage application usage results in an unmanaged attack surface where compromised external services can maintain a persistent connection to the Salesforce environment without being subject to periodic security reviews.

## Higher Risk When

When external applications are granted broad scopes—such as full data access or refresh token capabilities—and are not subject to automated session expiration or IP-based restrictions.

## Low Risk When

If the company uses real-time Event Monitoring to alert on unusual API traffic patterns and enforces a strict approval process before any External Client App can be installed in the production environment.

## Business and Integration Considerations

Implementing usage management to keep the company compliant with data processing agreements, though blocking a widely used integration without prior notice can result in critical business process interruptions.

## Recommended Remediation

Go to the OAuth Usage page for External Client Apps to review active integrations, uninstall unnecessary applications, and block any suspicious or unapproved clients from accessing the org.

## Security Health Review Guidance

Security Health Review identifies the continuous monitoring of OAuth usage as a strongly recommended standard to maintain a hardened security posture, so that all third-party access is explicitly tracked and aligned with current business requirements.

#### See Also

- [Manage External Client App OAuth Usage](https://help.salesforce.com/s/articleView?id=xcloud.manage_external_client_app_usage.htm&type=5&language=en_US)