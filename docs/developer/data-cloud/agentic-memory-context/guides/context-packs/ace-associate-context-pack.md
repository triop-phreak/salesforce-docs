---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19f2014b15c0a0174d85ef5a47a7ad50b15364f9709d334f7bfb792b6d959946
title: Associate a Context Pack with an Agent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/context-packs/ace-associate-context-pack.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-associate-context-pack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c59d83e7fa40c43ef86c88caeae8a807cf95c90ca503752e8211f9f37a58c2e
products:
  - Data 360
---
# Associate a Context Pack with an Agent

Choose which context packs a registered agent uses to find the data it needs to answer requests. Add active context packs from the agent's context data space on the agent's Context Packs tab.

| User Permissions Needed                    |                                     |
| ------------------------------------------ | ----------------------------------- |
| To associate a context pack with an agent: | Data Cloud Architect permission set |

## Before You Begin

- Register the agent. See [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/set-up-agentic-memory/agentic-memory-agent-registration.md).
- Activate the context packs that you want to add. See [Create a Context Pack](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-create-context-pack.md).

## Add Context Packs to an Agent

1. In the Agent Memory app, click **Agents**, and then select the agent.
2. Click the **Context Packs** tab, and then click **Add Context Packs**.
3. Click **Select** for each context pack that you want to add. To find a context pack, search by name. To create a context pack, click **New Context Pack**.
4. Click **Save**.

The Context Packs tab lists the context packs that the agent uses.

## Set the Starter Context Pack

To use a different context pack as the agent's starter context pack, first add it to the agent.

1. In the Agent Memory app, click **Agents**, and then select the agent.
2. Click the **Context Packs** tab.
3. In the row of the context pack that you want to use, click the dropdown arrow, and then select **Set as Starter**.

The context pack shows the **Starter** label.

## Considerations

- The Add Context Packs window lists only context packs that are active in the agent's context data space.
- Add only context packs for the audience that the agent serves. A User Agent uses context packs for employees, and an Enterprise Agent uses context packs for customers. See [Context Pack Audience](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.md#context-pack-audience).
- When you register an agent, Data 360 associates the starter context pack with it. The Context Packs tab shows the starter context pack with a **Starter** label.
- To remove the starter context pack from an agent, first select another context pack as the starter. You can't delete the starter context pack.



## See Also

- [Context Packs](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.md)
- [Create a Context Pack](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-create-context-pack.md)
- [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/set-up-agentic-memory/agentic-memory-agent-registration.md)
