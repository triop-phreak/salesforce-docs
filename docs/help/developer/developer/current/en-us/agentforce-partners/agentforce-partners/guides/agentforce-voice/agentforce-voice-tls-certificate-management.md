---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19beb9d77426e949bd85745a860ef686fbef3bae79e73b9f8e8f92fd56ff598f
title: TLS Certificate Management Requirements for Agentforce Voice Platform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-partners/agentforce-partners/guides/agentforce-voice/agentforce-voice-tls-certificate-management.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-partner/guide/agentforce-voice-tls-certificate-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e3c2d66b0c4ca5389616fa5163c713a0cecce50a1b0cdf8ba07be18185cf9c8
products:
  - Agentforce
---
# TLS Certificate Management Requirements for Agentforce Voice Platform

To ensure uninterrupted service for the Agentforce Voice platform, SIP partners must coordinate all TLS certificate updates with our Voice Operations team. Our security architecture requires multi-layered approvals, and unannounced certificate rotations will cause immediate service disruption.

## Notification Requirements

- **Standard Updates:** Require a minimum of 14 days advance notice to provide enough time to perform mandatory testing.

- **Emergency/Risk-Based Updates:** If an immediate rotation is required due to a compromise or expiration, a detailed justification is mandatory. While we will prioritize these requests through our escalation path, we can’t guarantee completion within a few hours due to the required security process and proper validation.

## Notification Process

[Email our Voice Operations team](mailto:thb-voiceops@salesforce.com), and include this information:

- **Partner Name:** Your organization's identifying information.
- **Type of Update:** Specify whether you are completing a standard scheduled rotation or an emergency rotation. For an emergeny rotation, include detailed justification.
- **Target Date:** When you intend to perform the TLS certificate change on your side.
- **Technical Contact:** Best point of contact for your engineering team during the update window and their contact information.
