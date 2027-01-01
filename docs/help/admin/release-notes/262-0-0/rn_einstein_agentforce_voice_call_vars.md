---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 994a075b01b3606e6a20ec0565ade1828b887faa70a7ff59c777789f38446588
title: Personalize Voice Interactions Faster with Voice Call Variables in Canvas View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_agentforce_voice_call_vars.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_voice_call_vars.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9790ca02aaead3d5ebd2a064f74aaecd982a0bb73381784b5ad2a15be93cde96
description: Give your voice agents access to call details so that they can respond with more context. After you add the Telephony connection to your agent, you can add voice call variables to it on the Variables page in Canvas view and use the variables throughout your agent’s reasoning and interactions. Previously, you could only use voice call variables with Agent Script.
products:
  - Cross Cloud
release: "262"
---
# Personalize Voice Interactions Faster with Voice Call Variables in Canvas View

Give your voice agents access to call details so that they can respond with more context. After you add the Telephony connection to your agent, you can add voice call variables to it on the Variables page in Canvas view and use the variables throughout your agent’s reasoning and interactions. Previously, you could only use voice call variables with Agent Script.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting the week of July 13, 2026.

**How:** Open a Service agent in Agentforce Builder and add the Telephony connection to it. Then select **Variables** from the Explorer panel. The VoiceCallId context variable appears in the Variables table. To add more voice call variables, click **Add** and then select **Add Voice Call Variable**. Select the variables that you want to add and then click **Add to Agent**.

Similar to messaging session variables, voice call variables are context variables that are mapped to object fields and only hold a value during a conversation.

#### See Also

- [_Salesforce Help_: Variables](https://help.salesforce.com/s/articleView?id=ai.agent_builder_variables.htm&type=5&language=en_US)