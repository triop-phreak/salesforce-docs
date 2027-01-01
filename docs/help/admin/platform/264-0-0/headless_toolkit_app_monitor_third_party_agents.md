---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4ce1eee4f3f807f64d77f8d0ced194753bde23b6733d08bdfba9c138f27e0c9
title: "Quickstart: Manage and Monitor Your Third-Party Agent in the Headless Toolkit App (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_monitor_third_party_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_monitor_third_party_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f282e086fb83c4a6bb5e5326a5e17c697a46861c8415e320ab36c9faca970c74
description: Check how your third-party agents behave in your org, spot problems early, and trace an error to its cause.
products:
  - Salesforce Platform
release: "264"
---
# Quickstart: Manage and Monitor Your Third-Party Agent in the Headless Toolkit App (Beta)

Check how your third-party agents behave in your org, spot problems early, and trace an error to its cause.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

Before you begin, [prepare your org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents."), then [register and scope your first agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&release=264.0.0&type=5 "Register your first third-party agent and limit what it can access in the Headless Toolkit App."). From there, [verify and test your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_test_third_party_agents.htm&release=264.0.0&type=5 "Test your third-party agent to confirm it sees only what the user can see, can’t act outside its scope, and leaves a trace you can review.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note Agent Tracing is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement, if executed by Customer, and the Non-GA Credit Consumption terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service consumes credits and is at the Customer's sole discretion. By clicking Install, you agree to the aforementioned terms.

From the Headless Toolkit App, go to **Observe**, and then select **Agent Tracing (Beta)**. Start with the summary tiles, use the breakdowns to narrow down the activity, and then open a trace.

## Read the Summary Tiles

The tiles show the last 30 days of traces by default.

  
| Tile | What It Shows | What to Look For |
| --- | --- | --- |
| **Active Agents** | The number of agents that sent traces in the last 24 hours. This count includes only spans that carry an agent ID, so calls from an external client app (ECA) without one aren’t counted. | The number matches the agents you expect. If an agent is missing, check its registration in **Agent Identity**. |
| **Request Rate** | The average number of traces per minute over the last 30 days. | A steady rate that fits how your team uses the agent. |
| **P95 Latency** | The time, in milliseconds, that 95% of traces take to finish over the last 30 days. This measures the duration of the whole trace, not the latency of each span. | A stable time across days. A rising time suggests slower responses for your users. |
| **Error Rate** | The percentage of traces that ended with an error over the 30-day window. | A low, stable rate. A rising rate means it's time to review the errors. |

## Narrow Down the Activity

- **Service breakdown**: Shows which services your agents' traces ran in. A trace can run in more than one service, so the counts can add up to more than the total. Select a service to filter traces. The available services are:
    - Apex
    - API
    - Atlas Reasoning Engine
    - atlas-service
    - Flow
    - InvocableAction
    - PromptTemplate
    - SalesforceHostedMCPServers
    - agent-svc-gsm
- **Status breakdown**: Shows the share of traces that finished OK and the share that ended in an error. Select **Error** to see only the failed traces.
- **Top Trace Generators**: Lists the five agents or users that generate the most traces. Use the Top Agents and Top Users tabs to switch between them. Select a name to filter. Look for an agent or user with far more traces than the others, or a name you don’t expect.
- **Filters**: Use the filter bar to narrow traces by timeframe, user, agent, service, operation, or errors. To find a single trace, search by trace ID.

## Review Individual Traces

The traces table shows the **Trace ID, **Start Time**, **Agent**, **User**, **Service**, **Operation**, **Spans**, **Duration (ms)**,** and ****Errors**** for each trace**.** Select ****View**** to open a trace and see its service spans.

Look for these signs:

- **Errors:** Filter **Status** to **Error**, and open the newest trace first.
- **Unexpected users:** An agent acting for a user who isn't approved to use it. Check the **Assigned User** column, and then review who has the agent's permission set.
- **Long durations:** A trace with a much longer **Duration** than similar traces.
- **Blocked requests:** Requests that your scope blocked appear as errors.

## Tips for Monitoring Agent Activity

- Check **Agent Tracing (Beta)** on a regular schedule, such as weekly.
- Compare the tiles from week to week instead of reading one day alone. A trend tells you more than a single number.
- When the error rate rises, start with the status breakdown, and then open the newest failed traces.
- After you change an agent's scope, check for new errors.
- Ask your AI assistant to help you read the results. For example, paste a few error traces or take a screenshot, and ask: `Summarize what these errors have in common, and suggest what to check first`. Remove sensitive data, such as customer records, before you paste.

You're ready when:

- You can see metrics in the summary cards and trace details in the dashboard.
- You can use the filter to see just the traces with errors and open a failed trace.
- You know your baseline for request rate, latency, and error rate, so you can spot changes.