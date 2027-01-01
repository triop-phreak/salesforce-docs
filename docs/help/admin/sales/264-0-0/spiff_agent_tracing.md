---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a57aad08aa8db56b7d04b209ad330ddfc1b0db1da2b260bd575df84f56d767ad
title: Set Up Data Cloud for Spiff Agent Tracing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_agent_tracing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_agent_tracing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e61d7665510c08b63e7be3dc7f935201709881a99139aa724a862f66d2cbc96
description: Store Spiff Compensation Agent conversation traces in Data 360 so you can inspect the actions it took for your sales reps, and turn on session tracing and confirm a test conversation in Agentforce Studio. Spiff agent tracing is optional and will be available in January 2027.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up Data Cloud for Spiff Agent Tracing

Store Spiff Compensation Agent conversation traces in Data 360 so you can inspect the actions it took for your sales reps, and turn on session tracing and confirm a test conversation in Agentforce Studio. Spiff agent tracing is optional and will be available in January 2027.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Before You Start

- Confirm that your Salesforce edition and licenses include Data 360, Session Tracing, and Agent Optimization.
- Verify **Salesforce Standard Data Model version 1.130 or later** under **Setup** | **Installed Packages**.
- Use a Salesforce admin with the **View Setup** and **Customize Application** permissions. For the Platform Integration User, turn on **View Setup and Configuration** in the **Data Cloud Salesforce Connector** permission set.
- Decide who reads traces. Traces contain commission data, personal information, and action inputs and outputs.

For licensing and environment details, see [Session Tracing requirements](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&language=en_US&type=5) .

## Provision Data 360

Skip provisioning if Data 360 is active in Salesforce.

1. From Setup, in the Quick Find box, enter Data Cloud, and then select **Data Cloud Setup Home**.
2. Check whether an instance is already connected.
3. If Data 360 isn't connected, select **Get Started** under **Set Up Data Cloud** and complete the guided setup.
4. Wait for setup and initialization to finish before you turn on tracing.

Creating the instance doesn't mean that Data 360 finished initializing. If setup fails, or if no setup option appears, ask your Data 360 admin or Salesforce Support to check provisioning and entitlement.

For this entry point, see [Build your Data 360 connection](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_build_data_cloud_connection.htm&language=en_US&type=5).

## Turn On Session Tracing

1. From Setup, in the Quick Find box, enter Einstein Audit, and then select **Einstein Audit, Analytics, and Monitoring Setup**.
2. Confirm that **Data Cloud Status** is **Enabled**.
3. If **Agentforce Session Tracing** is off, turn it on.
4. If prompted, select the data space for tracing. Record the data space name.
5. Wait while Salesforce provisions the tracing data model and starts collection.

Agentforce turns on tracing automatically. Keep the current setting when tracing is working. Changing the data space doesn't move previously collected history.

Salesforce provisions the standard tracing objects automatically. Follow the [session tracing setup](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&language=en_US&type=5). Don't deploy or map the tracing objects manually.

## Grant Access to Trace Viewers

1. Assign **Access Agent Optimization** and **Data Cloud User** to users who view sessions.
2. Grant those users access to the data space selected for tracing.
3. Grant **Data Cloud Query Access** to users who query trace data directly.

Agent Optimization turns on with Session Tracing. Review the Agent Optimization requirements for the model provider and the data processing location before you assign Agent Optimization to more users. Data Cloud One companion orgs and refreshed sandboxes require additional setup. Follow the [Agent Optimization instructions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_setup.htm&language=en_US&type=5).

Use [Data Cloud governance controls](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_data_governance.htm&language=en_US&type=5) to restrict trace access. Agree on retention, deletion, and export rules with your data owner. Review storage allocation and [usage charges](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_usage_types.htm&language=en_US&type=5).

## Verify a Real Spiff Conversation

Use an authorized test user and a month with known statement data.

1. Open the Spiff Compensation Agent in Salesforce.
2. Enter What are my September 2026 commission statements?
3. Ask for a breakdown of one returned statement.
4. Ask for the contributing deals or line items on that statement.
5. Finish the conversation and record the time and time zone. Keep the original chat for comparison.
6. After Salesforce collects the data, refresh the page. Salesforce collects data every 5 minutes. A complete trace takes longer.
7. Go to **Agentforce Studio** | **Observe & Optimize** | **Sessions & Intents**.
8. Select the Compensation Agent and a time frame that covers the test.
9. Open the matching session and copy the session ID.
10. To inspect the interaction trace, the action results, and the execution times, select an agent response.

Actions include `GetCommissionData`, `ListStatements`, `ExplainStatement`, and `GetFullStatement`. The request determines which actions run. Some follow-ups reuse context and don't call another action.

For the visual explorer, see [Investigate agent sessions and intents](https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/investigate-agent-sessions-and-intents).

## Confirm the Records in Data Cloud

Go to **Data Cloud** | **Query Editor** and select the tracing data space. Replace `<SESSION_ID>` in this query with the ID copied from Studio.

```
SELECT "ssot__StartTimestamp__c" AS "started",
       "ssot__Name__c" AS "step",
       "ssot__ErrorMessageText__c" AS "error"
FROM "ssot__AiAgentInteractionStep__dlm"
WHERE "ssot__AiAgentInteractionId__c" IN (
  SELECT "ssot__AiAgentInteractionId__c"
  FROM "ssot__AiAgentInteractionMessage__dlm"
  WHERE "ssot__AiAgentSessionId__c" = '<SESSION_ID>'
)
ORDER BY "ssot__StartTimestamp__c";
```

This read-only query returns the recorded steps for the conversation, including the action steps. The query uses the default data space API names. If your data space uses different names, confirm the names in Query Editor.

Use data model objects (DMOs) for ongoing queries. For the relationships between the objects, see the [Session Tracing data model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_data_model.htm&language=en_US&type=5). Users who query trace data need [Data Cloud Query Access](https://help.salesforce.com/s/articleView?id=005389127&language=en_US&type=1).

Confirm that the same conversation has stored messages, recorded Spiff actions, and a working visual trace. A successful chat answer alone doesn't verify tracing.

## If Validation Fails

- **No session appears.** Check the agent filter, the time frame, the time zone, the data space, and the viewer permissions.
- **Messages appear without steps.** Recheck the same session after further collection cycles. Messages and steps can arrive separately.
- **Provisioning remains incomplete.** Check the reported error. A scheduled deployment isn't a successful deployment.
- **The replay omits a table.** Compare the replay with the original chat. Stored message text omits some rich tables.

If the issue persists, contact Salesforce Support with the org ID, session ID, test time and time zone, data space, and exact error. Preserve the existing data and configuration while you investigate.

Repeat validation after a sandbox refresh, a data space change, or a significant agent configuration change.