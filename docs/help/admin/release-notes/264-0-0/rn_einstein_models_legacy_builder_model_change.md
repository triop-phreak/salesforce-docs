---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c535192d21dd146919dbb88d7e930908d92862edca124bb6e55df0e03f00039
title: Prepare for Legacy Agent Builder Change to GPT-5.6 Luna
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_models_legacy_builder_model_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_legacy_builder_model_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5845cc005cf3f84011e9a85261f621e3b9b5873fbea57d32d87eb727d8751adc
description: OpenAI is retiring GPT-4.1 near March 2027. Legacy agents in Sandbox orgs will be changed January 4, 2027. Legacy agents in production orgs are planned to be changed in early February.
products:
  - Cross Cloud
release: "264"
---
# Prepare for Legacy Agent Builder Change to GPT-5.6 Luna

OpenAI is retiring GPT-4.1 near March 2027. Legacy agents in Sandbox orgs will be changed January 4, 2027. Legacy agents in production orgs are planned to be changed in early February.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note If your org has **Enable In-Region Model Requests Only** turned on and is in a region where GPT-5.6 Luna is not available, your agents will continue to use GPT-4o for the time being.

For production agents, we recommend upgrading early using the process below. Changing the engine model requires thorough testing to ensure continued functionality and expected behavior in your agents.

To avoid extra testing in the future, we recommend upgrading to the new Agentforce Builder to unlock enhanced features, ensure long-term support, and avoid extra testing. To learn more, see [Upgrade an Agent from the Legacy Builder to the New Builder](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create_upgrade.htm&language=en_US).

If you don't want to upgrade to the new builder, we recommend changing the legacy builder engine to GPT-5.6 Luna early and test extensively before the mandatory change:

1. From the App Launcher, enter `agentforce agents`, and then select **Agentforce Agents**.
2. Click the name of the agent you want to change, then click the edit icon next to **Description**.
3. At the end of the agent description, add the following text: `#agent_new_gpt_model:on#`. If this text is not in the description, the agent will continue to use GPT-4o.
4. Click **Save**.
5. Test your agent in Preview, then on a sandbox org, then move the change to production when you're ready.

![Add #agent\_new\_gpt\_model:on# to the agent description to change the reasoning model to GPT-5.6 Luna.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/agentforce/rn_264_agentforce_legacy_upgrade_1.png)

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations or Agentforce 1 editions.

**When:** Legacy agents in Sandbox orgs will be upgraded on a rolling basis starting the week of January 4th. Legacy agents in production orgs will be upgraded on a rolling basis starting in early February.

**Why:** This change is in preparation for OpenAI GPT-4o’s deprecation.

#### See Also

- [_Salesforce Help_: Upgrade an Agent from the Legacy Builder to the New Builder](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create_upgrade.htm&language=en_US)