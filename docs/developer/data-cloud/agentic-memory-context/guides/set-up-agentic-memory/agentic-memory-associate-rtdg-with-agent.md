---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 206cdd4492045e202764f1f45e31630fc0bf7fb2a90122948433f9169a91cb6f
title: Configure an Additional Real-Time Data Graph During Agent Registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/set-up-agentic-memory/agentic-memory-associate-rtdg-with-agent.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-associate-rtdg-with-agent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 324b3043721f2f83f88bafc559dcf23eaefc6638fcf5717f4ed3561bfbdeb82b
products:
  - Data 360
---
# Configure an Additional Real-Time Data Graph During Agent Registration

Associate additional real-time data graphs with an agent when you register it, so the GetContext API includes structured data from your data space for that agent. Configure them on the Register Agent page or through the agent registration API.

Before you start, verify these requirements.

- Each data graph that you reference is deployed in the same data space as the agent.
- You associate no more than two additional real-time data graphs with a single agent.
  - Up to one with root User, for employees.
  - Up to one with root Individual or Unified Individual, for external users.

## Configure Data Graphs in the UI

1. In the Agent Memory app, click **Agents**, and then click **Register Agent**.
2. Expand the **Additional Context Data Sources** section.
3. To include structured data rooted in Individual or Unified Individual, select a data graph from the **External User Real-Time Data Graph** dropdown.
4. To include structured data rooted in User, select a data graph from the **Employee Real-Time Data Graph** dropdown.

Each dropdown lists the deployed real-time data graphs in the agent's data space. To skip a dropdown, select **None**.

To change the data graph for an agent that you already registered, edit its registration. See [Edit an Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-agent-registration.md#edit-an-agent-registration).

## Configure Data Graphs with the API

In the agent's `configuration` object, include the `contextDataSources.dataGraphs` array at registration time. Each entry specifies the developer name of a deployed data graph in the agent's data space.

For the registration fields and request format, see [Agent Configuration](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Agent-Configuration).

## How GetContext Uses the Data Graphs

When the GetContext API is called for the agent, Data 360 queries all the data graphs associated with it, along with the out-of-the-box data graphs.

## See Also

- [Additional Real-Time Data Graphs for GetContext](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-rtdg-getcontext.md)
- [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-agent-registration.md)
- [_Salesforce Developer_: Agent Configuration](https://developer.salesforce.com/docs/data/connectapi/references/spec#tag/Agent-Configuration)
