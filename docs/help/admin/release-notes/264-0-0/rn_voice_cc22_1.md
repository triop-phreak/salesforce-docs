---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7d71445df0d9fa0e0d9b75e848ff6b0a4d86db809562fdf9322cf3c5b8fba06
title: Get the Latest Enhancements for Your Amazon Connect Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_cc22_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_cc22_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 119e4b7a6dad7f32aa57f9db015b994bbd384e4654e9553a7f5352753447448f
description: Update your contact center to version 22.1. This version simplifies the setup for authenticating Amazon Connect to Salesforce connections to support Real-Time Streaming for Agentforce Voice.
products:
  - Cross Cloud
release: "264"
---
# Get the Latest Enhancements for Your Amazon Connect Contact Center

Update your contact center to version 22.1. This version simplifies the setup for authenticating Amazon Connect to Salesforce connections to support Real-Time Streaming for Agentforce Voice.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&type=5&language=en_US).

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

[View supported editions for Salesforce Voice.](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US)

**When:** Real-Time Streaming for Agentforce Voice isn't available yet. It becomes available on October 16, 2026.

**Why:** Contact center version 22.1 includes these key updates.

- Adds the JwtTokenRotatorFunction Lambda function to authenticate agent-to-agent connections from Amazon Connect to Salesforce for real-time streaming on Agentforce Voice. The Lambda stores a dedicated JSON Web Token (JWT) in AWS Secrets Manager and auto-rotates it periodically.
- Adds a CloudFormation stack that customers managing their own Amazon Connect instances can deploy manually to set up JWT rotation within their AWS account.

#### See Also

- [_Salesforce Help_: Contact Center Version 22.X (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=service.voice_cc22.htm&language=en_US)
- [Transfer Calls to Agentforce Voice Using Real-Time Streaming](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_voice_realtime_streaming.htm&language=en_US)