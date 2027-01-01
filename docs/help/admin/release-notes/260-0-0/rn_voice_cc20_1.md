---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94d079fdb4d4831c65e0d1ae6fc7770d5d67c69deb93c4c8b2c08b3f96bc302c
title: Get the Latest Amazon Connect Contact Center Version 20.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_voice_cc20_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_cc20_1.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a5dd929a842f4f0adfc49faf9635a3b8619101cba04c8a5d767e5728c547d0b
description: Update your contact center to version 20.1 to unlock the latest Service Cloud Voice features. This version automatically refreshes JSON Web Tokens (JWTs) every five minutes to ensure uninterrupted transcriptions during long calls and provides optimized resource management during stack updates. You also gain improved security updates and advanced health diagnostics for your contact center environment. To test the updates before they go live in production, deploy them to your sandbox first.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Get the Latest Amazon Connect Contact Center Version 20.1

Update your contact center to version 20.1 to unlock the latest Service Cloud Voice features. This version automatically refreshes JSON Web Tokens (JWTs) every five minutes to ensure uninterrupted transcriptions during long calls and provides optimized resource management during stack updates. You also gain improved security updates and advanced health diagnostics for your contact center environment. To test the updates before they go live in production, deploy them to your sandbox first.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions. Available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&type=5&language=en_US).

- Service Cloud Voice with Amazon Connect
- Service Cloud Voice with Partner Telephony from Amazon Connect

Service Cloud Voice is available in Agentforce Sales (formerly Sales Cloud), Agentforce Service (formerly Service Cloud), and Government Cloud with the Service Cloud Voice add-on license. It’s also available in Agentforce for Industries built from Sales or Service. [View supported editions](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US).

**Why:** Contact center version 20.1 includes several key capabilities:

- Automatically refreshes JWTs every five minutes for continuous transcription during long calls.
- Provides updated Lambda packages to strengthen system security.
- Optimizes concurrent operations in the configuration bucket during stack updates for easier deployments.
- Supports JWT authentication for Session Initiation Protocol (SIP) transfers for seamless data exchange between telephony systems.
- Refines contact center health diagnostics with an updated Health Check Lambda and dedicated reporting roles.

#### See Also

- [_Salesforce Help:_ Contact Center Version 20.1](https://help.salesforce.com/s/articleView?id=service.voice_cc20.htm&type=5&language=en_US)