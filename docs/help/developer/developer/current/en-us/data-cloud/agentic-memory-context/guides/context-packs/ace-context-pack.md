---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 097cd09e1ff7c251f1fbba555fb3991d5b7f384ec041042d65d7730e24397f40
title: Context Packs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/context-packs/ace-context-pack.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c48b025a3c5eb452c4700d0804a7e5b227defd9027468e98aeaaa85615c8986b
products:
  - Data 360
---
# Context Packs

Give your agents only the data they need for each task, so they answer accurately, consistently, and quickly at a lower token cost. A context pack tells Agent Memory (formerly Agent Context Engine) what data a task needs. Agent Memory retrieves that data for the agent and returns only the context that the task requires.

**REQUIRED EDITIONS**

Available in: All Editions supported by Data 360.

## Why Use Context Packs

Without a context pack, an agent queries data directly. Each query returns large amounts of data, and the agent must sift through it to find what answers the request. This work makes the agent slow and less accurate, and its answers can change from one turn to the next.

With a context pack, Agent Memory queries the data for the agent. Agent Memory returns the minimum context that the agent needs for the task at hand. Because the agent works with less data, it answers more accurately and consistently, responds faster, and uses fewer tokens.

## How Agent Memory Uses a Context Pack

You can tell an agent what data to query, for example in an agent skill. A context pack tells Agent Memory what data to query instead. When the agent sends a context request, Agent Memory uses efficient retrieval techniques to assemble the context and returns it to the agent in the response.

## What a Context Pack Contains

You define a context pack in a Markdown file or in a form in Data 360. A context pack has these parts.

| Part       | Description                                                                                                                                                                                                                                                          |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose    | What the context pack helps an agent do. The agent uses the purpose to understand when to use the pack.                                                                                                                                                              |
| Data needs | A plain-language description of one piece of information that the agent needs for the task, such as a customer's recent orders. Data 360 matches each data need to data in your data space, and Agent Memory returns the matching records or documents to the agent. |
| Parameters | Optional. Values that the agent asks for or receives at runtime to narrow what it retrieves.                                                                                                                                                                         |

Write each data need in plain language. You don't need to know object or field names, because Data 360 matches the data need to data in your data space. Naming objects and fields helps Data 360 find a better match. To use a parameter value in a data need, put a colon before the parameter name. To set the maximum number of items that a data need returns, add a limit that fits the task. A data need can also use memories and conversation data. See [Context Pack Annotations](#context-pack-annotations).

This example context pack helps customers with questions about their orders. It has two data needs that use the `customer_id`, `months`, and `orderNumber` parameters, and each data need has a limit. The `{profile}` annotation marks `customer_id` as the parameter that identifies the customer.

```markdown
# Order_Help

## Purpose

This context pack helps customers with questions about their orders. Example questions: "What did I order in the last 3 months?", "What is in order 00012345?"

## Data Needs

### Order_Details

Get all the order details for orders that :customer_id placed in the last :months months, newest first.

Limit: 50

### Order_Items

The products in order :orderNumber for :customer_id, with the quantity and price of each item.

Limit: 50

## Parameters

- customer_id {profile}: The customer who chats with the agent. The agent passes this value from the signed-in session.
- months: Number of months of order history the customer asks about
- orderNumber: Order number the customer gives in the conversation
```



To get started faster, copy a Salesforce-verified template from the [public template repository](https://github.com/forcedotcom/ace-context-pack) and customize it.

## Context Pack Annotations

Use annotations in a context pack file to pass values at runtime, limit results, identify the person that the context pack is about, and add memories and conversation data.

| Annotation             | Where to Use It                                                                         | Example                                                                  | What It Does                                                                                                              |
| ---------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `:name`                | Inside a data need, or in the sentence after `{runtimeFacts}` or `{runtimePreferences}` | `The products in order :orderNumber`                                     | Inserts a value that the agent passes at runtime. Declare the parameter under Parameters.                                 |
| `Limit:`               | On its own line at the end of a data need                                               | `Limit: 50`                                                              | Sets the maximum number of items that the data need returns. The default is 20.                                           |
| `{profile}`            | After the name of one parameter                                                         | `- customer_id {profile}: The customer who chats with the agent`         | Marks the parameter that identifies the person. Use it on one parameter at most.                                          |
| `{facts}`              | At the start of a data need, before a sentence                                          | `{facts} Facts the customer shared about their orders.`                  | Returns facts that the user shared, filtered by the sentence. The sentence is required.                                   |
| `{preferences}`        | At the start of a data need, before a sentence                                          | `{preferences} How the customer likes to get order updates.`             | Returns preferences that the user shared, filtered by the sentence. The sentence is required.                             |
| `{summary}`            | Alone in a data need                                                                    | `{summary}`                                                              | Returns a summary of the conversation so far.                                                                             |
| `{messages}`           | Alone in a data need                                                                    | `{messages}`                                                             | Returns the conversation transcript.                                                                                      |
| `{runtimeFacts}`       | At the start of a data need, before a sentence with a parameter                         | `{runtimeFacts} Delivery dates the customer confirmed for :orderNumber.` | Returns facts that the user shared, filtered by a value that the agent passes at runtime. The sentence is required.       |
| `{runtimePreferences}` | At the start of a data need, before a sentence with a parameter                         | `{runtimePreferences} Delivery preferences for :shippingMethod.`         | Returns preferences that the user shared, filtered by a value that the agent passes at runtime. The sentence is required. |

Use one memory annotation in each data need. Only `{runtimeFacts}` and `{runtimePreferences}` take a parameter. Declare the parameter under Parameters. In the starter context pack, Agent Memory fills the `{profile}` parameter with the current user's ID. In other context packs, the agent passes the value in the context request, like any other parameter.

## Context Pack Lifecycle

Before you create a context pack, set up the prerequisites listed in [Create a Context Pack](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-create-context-pack.md).

To build a context pack, write its purpose, data needs, and parameters in a Markdown file, or start from a [Salesforce-verified template](https://github.com/forcedotcom/ace-context-pack). Upload the file, review the purpose and data needs, and save the context pack as a draft in a data space.

Next, check the data catalog. Data 360 matches each data need to an asset in the data catalog of the pack's data space. Each data need gets one of these results.

| Result  | Description                                                                                                                          |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Ready   | Data 360 found data that meets the data need.                                                                                        |
| Warning | The data need isn't ready. The results show the problem and how to fix it, for example, by editing the description of the data need. |

Review the results before you activate the context pack. You can activate a context pack after at least one of its data needs is ready, but agents get data only for the ready data needs.

A template is only a starting point. An agent can use a context pack only after you activate it and associate it with the agent.

A context pack supplements the starter context pack, which provides facts, preferences, and conversation summaries. Agent Memory returns a context pack's data only when a turn needs it, with one entry for each data need.

## Starter Context Pack

Every agent that you register gets a starter context pack, so your agents get useful context from Agent Memory before you create any context packs of your own. The starter context pack gives an agent what it needs to know about returning customers. It provides these defaults.

- Facts and preferences from past conversations
- Summaries of past conversations

To see the starter context pack, open the agent's Context Packs tab and look for the **Starter** label. You can select another context pack as the starter.



The starter context pack doesn't include a custom profile data graph. To retrieve data from a custom profile data graph, set up an additional real-time data graph. See [Additional Real-Time Data Graphs for GetContext](https://developer.salesforce.com/docs/data/agentic-memory-context/set-up-agentic-memory/agentic-memory-rtdg-getcontext.md).

## Data Spaces and Agents

Each context pack belongs to one data space. To see a context pack's data space, open the context pack and look under **Additional Details**.

An agent can use only context packs in its context data space, which you choose when you register the agent. After you register an agent, you associate one or more context packs with it on the agent's Context Packs tab. The agent uses those packs to find the data it needs. See [Associate a Context Pack with an Agent](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-associate-context-pack.md).

## Context Pack Audience

Each context pack serves one audience, employees or customers. The two audiences use different profile records, so an agent can use only context packs for the audience that its agent type serves.

| Audience  | Profile Records                  | Agent Type       |
| --------- | -------------------------------- | ---------------- |
| Employees | User                             | User Agent       |
| Customers | Individual or Unified Individual | Enterprise Agent |

When Data 360 checks a context pack for matching data, it uses a large language model (LLM) to read the purpose and set the audience. A purpose that describes employees or workers sets the audience to employees. A purpose that describes customers, members, or patients sets the audience to customers. If the purpose doesn't make the audience clear, Data 360 sets the audience to customers.

If an agent requests a context pack for a different audience, the request returns a 404 error.

This example context pack serves employees. Its purpose says that it helps employees, so Data 360 sets the audience to employees, and only User Agents can use the pack.

```markdown
# IT_Helpdesk

## Purpose

This context pack helps employees with questions about their IT support requests. Example questions: "What's the status of my laptop request?", "Which of my tickets are still open?"

## Data Needs

### Open_Cases

The open IT support cases for :employee_id, with the case number, subject, status, and priority of each case, newest first.

Limit: 20

### Case_Details

The description, status, and latest comments for case :caseNumber for :employee_id.

Limit: 10

## Parameters

- employee_id {profile}: The employee who chats with the agent. The agent passes this value from the signed-in session.
- caseNumber: Case number the employee gives in the conversation
```

## Context Pack Status

A context pack has one of these statuses.

| Status | Description                                                                                                                                                                              |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Draft  | Agents can't use the context pack yet. You can edit a draft and check its data needs as many times as you need.                                                                          |
| Active | The context pack is available to agents in its data space. You can activate a context pack after at least one of its data needs is ready. Agents get data only for the ready data needs. |

## How Agents Use a Context Pack

At runtime, the agent requests a context pack by name in a context request and passes values for the pack's parameters. Agent Memory returns one entry for each data need, labeled with the data need's name.

A successful response can contain partial results. Agent Memory can trim entries that reach an item limit or run out of time, and entries can fail when the data isn't available. Design your agent to check the status of each entry and to not invent data that's missing.



## Considerations

- You can activate a context pack when only some of its data needs are ready. Data needs that aren't ready don't return data until you set up the data that they need.
- Agent Memory runs each context request with the user's identifier, so the context that it retrieves doesn't include data for other users. Have your agent take the user's identifier from the authenticated session, not from the AI model.
- Agent Memory filters results by the access of the identity that sends the context request.

## See Also

- [Create a Context Pack](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-create-context-pack.md)
- [Associate a Context Pack with an Agent](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-associate-context-pack.md)
- [Context](https://developer.salesforce.com/docs/data/agentic-memory-context/agentic-context/agentic-memory-agentic-context.md)
- [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/set-up-agentic-memory/agentic-memory-agent-registration.md)
