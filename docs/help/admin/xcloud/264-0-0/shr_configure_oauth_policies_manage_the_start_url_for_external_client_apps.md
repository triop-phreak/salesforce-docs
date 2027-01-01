---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 989d7c2cd4d322ccf1996ffbb036c330e9b2787353cdce93784a74e261b0c69d
title: "Configure OAuth Policies: Manage the Start URL for External Client Apps Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_oauth_policies_manage_the_start_url_for_external_client_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_manage_the_start_url_for_external_client_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bc03e07f5b7b162afe11b99ac7a7f867d501309ddbb327b742a7e233b6587f6
description: This security setting lets Salesforce admins define and validate the specific landing page URL where users are directed after completing the OAuth authorization process for an External Client App.
products:
  - Security
release: "264"
---
# Configure OAuth Policies: Manage the Start URL for External Client Apps Control

This security setting lets Salesforce admins define and validate the specific landing page URL where users are directed after completing the OAuth authorization process for an External Client App.

## Control Name

External Client Apps: Configure OAuth Policies: Manage the Start URL for External Client Apps

## Recommended Configuration

Manage the Start URL for External Client Apps.

## Control Overview

This security setting lets Salesforce admins define and validate the specific landing page URL where users are directed after completing the OAuth authorization process for an External Client App.

## Security Risk If Not Configured

Unvalidated start URLs for external client apps lead to a vulnerability to open-redirect phishing attacks where legitimate Salesforce entry points are manipulated to forward users to malicious external domains.

## Threat Scenarios

An attacker crafts a specially formatted login link that includes a rogue start URL parameter, leading an authenticated user to a spoofed credential-harvesting site immediately after a successful Salesforce login.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to restrict redirection targets facilitates sophisticated social engineering campaigns that leverage the trust of the Salesforce domain to compromise user credentials or distribute malware.

## Higher Risk When

When the External Client App is used by high-privilege admins or when the company lacks global blocklists for known malicious domains.

## Low Risk When

If the company has already configured restricted redirect allowlists within the Salesforce CSP and CORS settings to prevent unauthorized outbound navigation.

## Business and Integration Considerations

Implementing a fixed start URL ensures a consistent and branded user experience, though it requires updating if the target application’s internal directory structure changes.

## Recommended Remediation

Go to the Settings for the External Client App and define a specific, validated Start URL to ensure all post-authorization traffic is routed to a trusted destination.

## Security Health Review Guidance

Security Health Review identifies the management of redirection targets as a strongly recommended standard to prevent the abuse of trusted identity flows for phishing and to maintain the integrity of the user’s navigation path.

#### See Also

- [Manage the Start URL for External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.manage_eca_start_url.htm&type=5&language=en_US)