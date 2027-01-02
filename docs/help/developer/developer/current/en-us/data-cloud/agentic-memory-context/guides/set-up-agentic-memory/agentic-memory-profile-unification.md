---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7afdd7bc1ca06b73348ab4fc7fcfaeee2db37752282a56164f2f2f6af2355139
title: Profile Unification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/set-up-agentic-memory/agentic-memory-profile-unification.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-profile-unification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6445c48020ff2a26e6ccec506aa913c8efd354ca8849dd725abfc24a775b009b
products:
  - Data 360
---
# Profile Unification

Configure profile unification to anchor all agent memories to a single resolved identity per data space. Profile unification uses Identity Resolution to link multiple source individual records to one Unified Individual. This ensures that memories from different conversations, channels, and agents associate with the same person.

**REQUIRED EDITIONS**

Available in: All Editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

## How Profile Unification Works

When you enable profile unification for Agent Memory (formerly Agent Context Engine), Data 360 performs these operations.

1. You select a Profile DMO (Unified Individual DMO) for your data space during agent registration.
2. When a conversation is ingested, Data 360 identifies the individual using the owner ID from the Conversation API.
3. Identity Resolution maps that individual to a Unified Individual, a single resolved profile that represents multiple source records.
4. Data 360 links extracted memories to the Unified Individual through the Individual record.
5. The GetContext API traverses from the Unified Individual through all linked individuals to assemble the complete memory picture.

For example, if a customer contacts support via chat and later calls sales via phone, both interactions resolve to the same Unified Individual. The sales agent accesses profile facts and preferences learned during the support conversation.

## Configure the Profile DMO

Set the Profile DMO at the data space level. The configuration applies to all agents in that data space.

### Using the UI

Select the Profile DMO when you register the agent.

1. In the Agent Memory app, click **Agents**, and then click **Register Agent**.
2. In the **User Profile Object** field, select the Unified Individual DMO for your identity resolution ruleset.
3. Complete the other registration fields, and then click **Save**. See [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-agent-registration.md).

> **Note:** This field appears only if your data space has an Identity Resolution ruleset configured.

### Using the API

Include the Profile DMO in the agent configuration when you register via the API. Provide the DMO developer name. See [Agent Memory API Reference](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Agent-Configuration) on Salesforce Developer.

## Considerations

- You can't change the Profile DMO after you register the agent. To use a different Profile DMO, deregister the agent and register it again.
- The Profile DMO selection applies to the entire data space. All agents in the same data space use the same profile unification logic.
- Agent Memory supports only the default data space. In the default data space, you can have only one active identity resolution ruleset.

## See Also

- [_Salesforce Developer_: Agent Memory API Reference](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Agent-Configuration)
