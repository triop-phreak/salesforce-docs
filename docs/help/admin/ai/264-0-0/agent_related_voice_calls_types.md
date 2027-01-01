---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 566e324c38f3d2261e635131f925a57517a2f3049317f24216469fdce3d720d1
title: Types of Voice Call Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_related_voice_calls_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_related_voice_calls_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da14561f571883b74a719dae2c4c77a8e5fe311bfa8689c91da6b6da20f786e7
description: For each incoming call, you can have these types of related voice call records.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Types of Voice Call Records

For each incoming call, you can have these types of related voice call records.

 
| Voice Call Record Type | Description |
| --- | --- |
| Initial voice call record (VC1) | The telephony provider, usually an IVR, creates this voice call record for each incoming call. |
| Agent voice call record (VC2) | When the call is transferred to an Agentforce agent, by default, Salesforce creates this voice call record and automatically links it to the initial voice call record (VC1). |
| Rep voice call record (VC3) | If the call is then escalated to a human rep and the initial voice call record (VC1) can’t be transferred, a separate rep voice call record (VC3) can be created for that leg of the call. To ensure all three voice call records are connected, VC3 must be linked to either VC1 or VC2. This linking is effective because VC1 and VC2 are already connected automatically. |