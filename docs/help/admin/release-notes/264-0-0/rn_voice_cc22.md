---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb3238ac07909f8606ed743c074244c4f2004227e07e407e0e8aa9de9c93d3ae
title: Get the Latest Enhancements for Your Amazon Connect Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_cc22.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_cc22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0d93d0a1c88f95c46b643fed4ddd5e66e5e19d7f0098a3b99e0539e1ad6cd30
description: Update your contact center to version 22.0. This version improves the reliability of real-time transcription, keeps voice call records accurate for calls that never connect, and strengthens security and emergency address validation. To test the updates before they go live in production, deploy them to your sandbox first.
products:
  - Cross Cloud
release: "264"
---
# Get the Latest Enhancements for Your Amazon Connect Contact Center

Update your contact center to version 22.0. This version improves the reliability of real-time transcription, keeps voice call records accurate for calls that never connect, and strengthens security and emergency address validation. To test the updates before they go live in production, deploy them to your sandbox first.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&type=5&language=en_US).

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

[View supported editions for Salesforce Voice.](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US)

**Why:** Contact center version 22.0 includes these key updates.

- Restores reliable real-time transcription, including for multi-org deployments where transcription events arrive from more than one org at the same time. Transcript messages now deliver consistently during calls.
- Adds support for the Amazon Connect `UpdateRoutingProfileConcurrency` API so you can manage the simultaneous interactions a rep handles across voice and other channels directly through their routing profile.
- The `invokeVFSIntegrationApi` integration function is removed, consolidating its capabilities into the `invokeTelephonyIntegrationApi` function.
- Validates E911 emergency addresses reliably for orgs using add-on services, and supports scheduled telephony operations.
- Strengthens security and compliance by resolving library vulnerabilities and adding safeguards that prevent unauthorized changes to trusted access roles.
- Expands AWS operational support and maintenance through updated Service Control Policies and IAM permissions.

#### See Also

- [_Salesforce Help_: Contact Center Version 22.X (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=service.voice_cc22.htm&language=en_US)