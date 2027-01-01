---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06cfea85ea52e9b4bfe2c5a0c9ab8aad8e4729bb1ae1ecf1fe4634da764de194
title: Shape Test Conversations with Custom Persona Descriptions in Testing Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_testing_center_personas.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_testing_center_personas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1a996b7e9dc424e53a25e28914f0f8750d9476c0b1798509dae65930e10c6da
description: Test your agent against users who sound like your customers. Edit the description of any persona in Testing Center in Agentforce Studio (Beta) to change how the simulated user talks and behaves during test conversations.
products:
  - Cross Cloud
release: "264"
---
# Shape Test Conversations with Custom Persona Descriptions in Testing Center

Test your agent against users who sound like your customers. Edit the description of any persona in Testing Center in Agentforce Studio (Beta) to change how the simulated user talks and behaves during test conversations.

**Where:** This change applies to Testing Center in Agentforce Studio in Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of November 2, 2026.

**How:** From Testing Center in Agentforce Studio, create a new test suite. When you create a conversation-level test, in the **Data** step, select a persona, then edit its description in the **Customize Persona Prompt** field.

![Persona selector and Customize Persona Prompt field in the test suite wizard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_agentforce_testing_custom_persona.png)

Your description replaces the default, and Testing Center adds it to each test case that you generate.

#### See Also

- [_Salesforce Help_: Select Your Test Data](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_add_data.htm&type=5&language=en_US)