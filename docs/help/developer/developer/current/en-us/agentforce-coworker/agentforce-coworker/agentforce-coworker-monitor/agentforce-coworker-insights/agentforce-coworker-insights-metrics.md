---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 674547b5aeedfa5afca7d73c241c9d80f0bff4bbfa23b7592cc1ab2ed946b8ea
title: Insights Dashboard Reference for Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-monitor/agentforce-coworker-insights/agentforce-coworker-insights-metrics.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-insights-metrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b1d42220d9ef4bf32b694a2543f449529698bc82cf9a438608af0439825d289
products:
  - Agentforce
---
# Insights Dashboard Reference for Agentforce Coworker

Use this page for the definition of each Agentforce Coworker Insights metric and how these metrics are computed. Agentforce Coworker Insights requires that Einstein Audit and Feedback Data is enabled. See [Enable Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5).

| REQUIRED EDITIONS | |
| :---------------- | :----------------------------------------------- |
| Available in: | Enterprise, Unlimited, and Agentforce 1 Editions |

Active users, queries, average queries per user, and feedback rate come from usage events. Credits consumed doesn't. It comes from Digital Wallet. For billed credit consumption in Digital Wallet, and for response review, see [Monitor Agentforce Coworker Metrics](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-a-monitor-home.md). To query usage data or build a custom report, see [Query Agentforce Coworker Usage and Adoption Data in Data 360](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-query-usage-data.md). That path uses the AI Agent Generative AI Usage DMO. Agentforce Coworker Insights uses a separate set of telemetry DMOs.

## How usage events become metrics

Agentforce Coworker captures usage events, Data 360 stores and aggregates them, and the dashboards show the results.

1. Agentforce Coworker emits telemetry events as users interact with it. Gathered events are:
   1. Search initiation: the user clicks the search box to interact with Agentforce Coworker or Search.
   2. Query or prompt execution: the user runs a query or prompt.
   3. Answer or search results impression: the answer card and search results are displayed. Answers in Ask mode, the new search page, and the original search page are stored. For search results, only results on the new search page are stored. Search results from the original search page aren't stored.
   4. Interaction: the user interacts with the answer card or the search results.
2. Data 360 stores those events in telemetry DMOs.
3. Calculated insights aggregate the events into metrics.
4. The dashboards display those metrics.

### Agentforce Coworker Events

| Event Name | Fields Used | Notes |
| :--------- | :---------- | :---- |
| afcw_InitiationEvent__dlm | Not used in the SDM | Search initiation events |
| afcw_QueryEvent__dlm | searchQueryEventId, queryInitiationTime, userId, queryString, queryOrigin, applicationName, experience, clientSource | Query events. Includes conversational, new search, and new search typeahead queries. |
| afcw_ResultEvent__dlm | searchImpressionId, resultEventTime, userId, queryId, agentSessionId | Result events. Includes agentic results, new search results, and new search typeahead results. |
| afcw_ResultInteractionEvent__dlm | searchInteractionId, interactionTime, userId, queryId, interactionType, feedbackMessage | The user interacted with the answer card or the search results. Also stores feedback messages. |

Credit consumption doesn't come from the telemetry DMOs. Digital Wallet reports it with the `AgentforceCoworker` feature tag.

## Metric definitions

Headline adoption and usage metrics count activity across all Agentforce Coworker surfaces. Telemetry identifies activity by user ID only. It doesn't store user names.

| Metric | What it measures | Recorded events | How it's computed |
| :----- | :--------------- | :-------------- | :---------------- |
| Active users | Distinct users active in the period, across all surfaces. | Executed queries in `afcw_QueryEvent__dlm`. A user counts when they run at least one query, including a query on the original search page that returns an agentic answer. | Distinct count of user IDs per period. |
| Queries | Volume of query turns in the period. | Executed queries and prompts in `afcw_QueryEvent__dlm`. | Count of query IDs per period. |
| Credits consumed | Credit consumption shown on the Insights dashboard. | Not recorded in a telemetry DMO. Digital Wallet computes it with the `AgentforceCoworker` feature tag, and the dashboard displays that figure. | Sum of credits attributed to the Agentforce Coworker feature tag, per period. |
| Users with the highest credit consumption | Credit consumption by user. | Not recorded in a telemetry DMO. Digital Wallet supplies the credit figure. Token counts used to rank users come from `PromptTotalTokenCount__c` on `AiAgentGenerativeAiUsage_std__dlm` where `PromptTemplate` equals `AiSearch__SearchAgent`. The user is `GenAiGatewayRequest_std__dlm.CreatedById`, trimmed to 15 characters, joined on the session ID with the quotes stripped. Unmatched rows show as Unattributed. | Users with the highest credit consumption in the selected date range. |
| Average queries per user | Average queries per active user per period. | Executed queries and prompts in `afcw_QueryEvent__dlm`. | Count of queries divided by distinct active users, per period (day, week, or month). |
| Median query length | Median number of words in an Ask mode query. | `queryString__c` in `afcw_QueryEvent__dlm`, filtered for `Surface_q` = `Conversational`. | Word count is `LEN(TRIM) − LEN(REPLACE(TRIM,' ','')) + 1`. Empty strings return NULL. The median is taken per period. |
| Feedback rate | Percentage of positive ratings out of all ratings. | Thumbs-up, thumbs-down, and neutral ratings in `afcw_ResultInteractionEvent__dlm`, which also stores clicks, citations, and copies. | Count of thumbs-up ratings divided by the count of all ratings, per period. |
| Feedback messages | Feedback message text, its source, and the user ID of who sent it. | `feedbackMessage__c` from `afcw_ResultInteractionEvent__dlm`. | Written feedback with its source (thumbs-down rating or Feedback button) and date. |

`afcw_ResultEvent__dlm` stores the results and answers returned after a query or prompt runs. No dashboard metric is computed from it.

Credit figures come from Digital Wallet at the feature level, not from the telemetry DMOs. See [Monitor Agentforce Coworker Credit Consumption in Digital Wallet](https://developer.salesforce.com/docs/data/agentforce-coworker/agentforce-coworker-monitor-consumption.md).

## Data freshness

Agentforce Coworker Insights metrics process hourly, so the data is usually available within 1 hour after the activity occurred.
