---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15430303f22aaed50f4b28e388634722cbfe9dab0f209fce93cdf5ce24862997
title: Additional Real-Time Data Graphs for GetContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/set-up-agentic-memory/agentic-memory-rtdg-getcontext.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-rtdg-getcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6be05a05c6ed3ada818a1bc60fcd71a3d43417475c0b29c7509e9cfb7321ebc6
products:
  - Data 360
---
# Additional Real-Time Data Graphs for GetContext

The GetContext API retrieves memories, conversation history, and profile data from real-time data graphs and returns a composed context payload to your agents. By default, GetContext retrieves from three out-of-the-box data graphs: Conversation, Individual, and User.

Additional real-time data graphs extend this baseline by including structured data from your data space in context assembly. This includes customer records, opportunity data, case histories, and any other data model objects relevant to your agents. See [Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_real_time_data_graphs.htm&type=5).

## Out-of-the-Box Data Graphs

When you register an agent, Data 360 creates three real-time data graphs for your data space. These data graphs are shared across all agents in the data space and provide the baseline data for the GetContext API.

| Data Graph                               | Root Entity                      | Purpose                                                                                                               |
| ---------------------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Conversation DG                          | Conversation                     | Conversation-centric access that retrieves all data related to a specific conversation.                               |
| Individual DG (or Unified Individual DG) | Individual or Unified Individual | Profile-centric access that retrieves all conversations and memories for a specific person.                           |
| User DG                                  | User                             | User-centric access that is the same structure as the Individual data graph but scoped to internal users (employees). |

## When to Create Additional Real-Time Data Graphs

Create an additional real-time data graph when your agents need context from structured data that's not included in the three out-of-the-box data graphs.

- Sales agents need real-time access to opportunity pipeline data, account details, and recent activity during customer conversations.
- Support agents need case history, product entitlements, and SLA information to contextualize incoming requests.
- Account management agents need contract renewal dates, usage metrics, and relationship maps.
- Employee agents need HR records, benefits information, or organizational structure data.

## See Also

- [_Salesforce Help_: Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_real_time_data_graphs.htm&type=5)
