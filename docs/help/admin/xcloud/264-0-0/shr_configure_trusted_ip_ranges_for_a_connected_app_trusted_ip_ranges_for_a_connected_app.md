---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7feb8adf17a56f6516bb1ba9ef79b0040c9998c4a15bc8c2d05ada1584bb4900
title: "Configure Trusted IP Ranges for a Connected App: Trusted IP Ranges for a Connected App Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_trusted_ip_ranges_for_a_connected_app_trusted_ip_ranges_for_a_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_trusted_ip_ranges_for_a_connected_app_trusted_ip_ranges_for_a_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 586bc7a2fff1c3e4f02e46249a584c25938b6831e959d6ff8fb0a32a6012a100
description: This control restricts access to a Connected App so that it only accepts authentication requests originating from a specific list of verified, "allow-listed" IP addresses.
products:
  - Security
release: "264"
---
# Configure Trusted IP Ranges for a Connected App: Trusted IP Ranges for a Connected App Control

This control restricts access to a Connected App so that it only accepts authentication requests originating from a specific list of verified, "allow-listed" IP addresses.

## Control Name

Connected Apps: Configure Trusted IP Ranges for a Connected App: Trusted IP Ranges for a Connected App

## Recommended Configuration

Specify the trusted IP ranges from which a user can log in.

## Control Overview

This control restricts access to a Connected App so that it only accepts authentication requests originating from a specific list of verified, "allow-listed" IP addresses.

## Security Risk If Not Configured

Without IP restrictions, a compromised OAuth token or Client Secret can be used from any location in the world, allowing an attacker to bypass your corporate network perimeter entirely.

## Threat Scenarios

An attacker steals an integration's Client Secret and uses it from a rogue server in a different country to programmatically scrape data, which would have been blocked if the app only accepted traffic from your known Data Center IP.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The absence of IP fencing leads to a significantly larger attack surface, making it nearly impossible to stop automated, geography-based brute force or token-replay attacks.

## Higher Risk When

A Connected App is associated with a "System Administrator" or a high-privilege integration user that has "Modify All Data" permissions.

## Low Risk When

The scenario is lower risk when the integration user is also restricted by Profile-Level IP Ranges, creating a "double-wall" that requires the attacker to be on your VPN or corporate network.

## Business and Integration Considerations

Implementing IP ranges requires maintaining an accurate list of static IPs from third-party vendors (like MuleSoft, Workday, or AWS), as any change in their infrastructure could inadvertently break the integration.

## Recommended Remediation

Go to the Connected App, click Edit Policies, and under the IP Relaxation section, select "Enforce IP restrictions" while ensuring the specific ranges are defined in the User Profile or Org-Wide settings.

## Security Health Review Guidance

Security Health Review identifies IP Trusted Ranges as a critical "Network Gatekeeper," so that even with valid credentials, an integration is only "trusted" when it calls from a pre-approved and managed location.

#### See Also

- [Configure Trusted IP Ranges for a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_edit_ip_ranges.htm&type=5&language=en_US)