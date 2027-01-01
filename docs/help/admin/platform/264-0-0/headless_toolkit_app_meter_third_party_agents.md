---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1157f595f5117ade40f4a64ecf60ac66e099fb668bbcf28bbd15ab062cacd46
title: How Third-Party Agents Are Metered
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_meter_third_party_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e241f6a2b73f566e2654b8eb46dcafa1826a4edac557d1df6c23e2f0ea73eb5
description: An Agent Action is one metered action that a registered third-party agent performs in your org, such as reading a record, updating a record, or running a flow or Apex action. Learn how Salesforce counts the work that registered third-party agents perform as an Agent Action, how included Agent Actions and Flex Credits cover it, and how Flex Credits apply to Agent Tracing (Beta) data.
products:
  - Salesforce Platform
release: "264"
---
# How Third-Party Agents Are Metered

An Agent Action is one metered action that a registered third-party agent performs in your org, such as reading a record, updating a record, or running a flow or Apex action. Learn how Salesforce counts the work that registered third-party agents perform as an Agent Action, how included Agent Actions and Flex Credits cover it, and how Flex Credits apply to Agent Tracing (Beta) data.

## What Counts as an Agent

An agent is software in which a large language model works toward a goal and decides which API requests to make or which MCP tools to use. Salesforce treats any automated use of its APIs, including MCP, by such software as agent use, and these agents must be registered in the Headless Toolkit App whether they connect through Salesforce MCP servers or call Salesforce APIs directly. A traditional integration, such as a data pipeline or a fixed-script automation, remains an integration. It connects through an external client app and counts against your standard API request limits.

## How Agent Actions Differ from API Calls

An Agent Action is the platform work that a registered third-party agent performs under its own agent identity. The identity is what sets it apart from a traditional API call. It lets the agent use Headless Toolkit capabilities, such as Salesforce Hosted MCP Servers and Metadata Grounding, that a non-agentic API call can’t use. Most requests that a registered third-party agent makes, directly or over MCP, are Agent Actions. Some aren’t metered, such as requests that Salesforce blocks, work in sandboxes, scratch orgs, and Developer Edition orgs, and handoffs to Salesforce agents such as Agentforce.

Salesforce counts the work an agent performs, not the API call itself. When a registered third-party agent makes a request, directly or through a Salesforce MCP server, Salesforce counts that request as one Agent Action. The request doesn’t also count against your org’s Core API request limits. This is the only usage that Salesforce doesn’t count a second time.

Other usage that the request triggers still meters on its own terms. For example, a request that analyzes data in Data 360 is also a Standard Agent Action, and Data 360 meters its own usage. To see how Salesforce combines an Agent Action with this downstream usage, see [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US).

Agent Tracing (Beta) usage doesn’t count as an Agent Action. Because agent trace and span data is captured and stored in Data 360, Salesforce applies it to your Data 360 storage allocation. Accessing span data through Agent Tracing (Beta) consumes Flex Credits. To see this usage, see Digital Wallet.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note If you use Salesforce APIs for non-agent use cases, such as custom apps or system integrations, nothing changes. Salesforce doesn't change how these APIs behave, and it doesn't count them as an Agent Action. They continue to count against your standard API request limits.

## Third-Party Agents and Agent Actions

A third-party agent, registered in the Headless Toolkit App as a **personal agent**, acts for one licensed user and works within that user's permissions. Every Agent Action that a third-party agent performs counts toward your org's Agent Action usage, and your org's included allocation of Agent Actions cover that work first before Flex Credits are consumed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note All purchasing decisions should be based on products and features that are currently available.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note

Salesforce doesn't meter Agent Actions at the initial December 2026 release. Salesforce will give you 30 days' written notice before metering begins, and until that time registered agents' usage stays unmetered. After metering begins, only Agent Actions in active production orgs consume Flex Credits. Sandboxes, scratch orgs, and Developer Edition orgs incur no metering. Until metering begins, you can review registered agents' activity with Agent Tracing (Beta) in the Headless Toolkit App. For details, see [Understand Agent Actions in Headless Use Cases](https://help.salesforce.com/s/articleView?id=005360285&type=1&language=en_US).

For example, a sales rep connects a personal agent to Salesforce and asks it to update their opportunities and pull their pipeline. The agent can see only the records the rep can see. Each action it performs, such as reading a record or updating an opportunity, is one Agent Action. Those Agent Actions come out of your org's included Agent Actions first.

- **Every licensed user gets Agent Actions.** Your org receives a monthly allocation of included Agent Actions for each licensed user. The amount per user depends on your edition. For details, see [Billing Considerations for AIforce Agent Actions](https://help.salesforce.com/s/articleView?id=platform.aif_billing.htm&language=en_US).
- **Included Agent Actions form a shared pool.** One user's personal agent can use Agent Actions that another user didn't need. They reset monthly. Unused Agent Actions expire at the end of each calendar month and don't carry out to subsequent months.
- **Flex Credits cover the rest.** After your org uses its included Agent Actions within any calendar month, additional Agent Actions during the remainder of that month use Flex Credits.

To check your org's Flex Credits consumption, from the App Launcher, find and select **Digital Wallet**. On the **Digital Wallet** home page, look for the Flex Credits consumption card. Then check which of these applies:

- **If your org has included Agent Actions left,** the agent uses included Agent Actions and nothing is charged.
- **If your org runs out of included Agent Actions,** any overage draws down on your purchased Flex Credits for the balance of the calendar month. You can always [purchase additional Flex Credits](https://www.salesforce.com/agentforce/pricing/) if you run out. This applies only after metering starts.
- **If your org lacks Flex Credits**, you need [Salesforce Foundations](https://www.salesforce.com/crm/foundations/) that includes a Flex Credits entitlement, or another SKU that includes Flex Credits. Foundations is a no-cost suite of sales, service, marketing, and commerce capabilities on your existing CRM. To learn more about Salesforce Foundations, see [Discover Salesforce Foundations](https://help.salesforce.com/s/articleView?id=xcloud.base_discover.htm&language=en_US&type=5).

## How Agent Actions in the Headless Toolkit App Differ from Agent Actions in Agentforce

Agent Actions in the Headless Toolkit App are different from Agentforce agent actions, which are the actions that first-party Agentforce agents run. When a third-party agent hands a request to an Agentforce agent, Salesforce doesn't count the handoff as an Agent Action. Agentforce meters the Agentforce agent's actions separately.

[Agentforce agent actions usage types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US) also consume Flex Credits, but are metered separately from Headless Toolkit App Agent Actions. To see Agentforce agent action usage, see Digital Wallet.

Agentforce agent actions usage types include a Standard Action and a Standard Voice Action type. Within Agentforce, standard agent actions are [agent actions available out of the box](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&type=5&language=en_US) from the Agentforce Asset Library. These are distinct from Headless Toolkit App Standard Agent Actions.

## How Agent Actions Differ from Agentic Work Units

An Agentic Work Unit (AWU) counts AI activity in your production environment: each LLM call and each action an agent runs, plus Slack AI calls. It measures work performed, not tokens consumed. Agent Actions are separate. Every API request that a registered third-party agent makes, directly or over MCP, is an Agent Action. Included Agent Actions cover that work first, and then Flex Credits cover the rest.

## How Agent Actions Are Billed

Every Agent Action, Standard or Advanced, uses one Agent Action from your org's included Agent Actions. Standard and Advanced rates apply only after the included Agent Action allocation runs out, when Flex Credits pay for the work. Enterprise agents have no included allocation and draw Flex Credits from their first action.

When Flex Credits pay for the work, the rate depends on the type of action the third-party agent performs:

- **Standard Agent Actions** read or change data in a single request, or read or change your org’s configuration.
- **Advanced Agent Actions** run business logic or analytics, such as Apex, Flow, record-triggered flows, Apex triggers, or reports, and they cost more.

For rates and how Salesforce classifies each action, see [Billing Considerations for AIforce Agent Actions](https://help.salesforce.com/s/articleView?id=platform.aif_billing.htm&language=en_US).

## See Your Agent Action Usage

To see some of the activity your third-party agents perform, use the **Event Log File Browser**. The logs don’t classify each action as Standard or Advanced, so you can’t use them to calculate your charges.

1. From Setup, in the **Quick Find** box, search for and select **Event Log File Browser**.
2. Select a start date and an end date.
3. For **Event Type**, select _API Total Usage_.
4. Select your **Interval**.
5. Click **Apply**.

You can then download a CSV file of your log data and analyze it using your preferred AI tool. For details about the fields in these logs, see [API Total Usage](https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-apitotalusage.html). To focus on the API requests that a third-party agent or integration makes directly, filter out events where `countsAgainstApiLimit` is false.