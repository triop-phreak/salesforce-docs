---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60d1375087478741c95adcc9ec0fb7bc351f63c298118f33cebf3710407ad0f7
title: Monitor Agent Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_monitor_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a5401aaf04bcf764bdca50f82788618e4a01602c8179d8599e40e76921a77a2
description: Agent Health Monitoring detects and notifies you of silent agent failures—like spiking error rates or high latency—in near-real time across your AI agents. Rapidly respond to agent performance issues to mitigate customer impact.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Monitor Agent Health

Agent Health Monitoring detects and notifies you of silent agent failures—like spiking error rates or high latency—in near-real time across your AI agents. Rapidly respond to agent performance issues to mitigate customer impact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Health Monitoring is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations, or <strong>Agentforce 1</strong> Editions. Agent Health Monitoring is available in sandbox and DC1 organizations.</td></tr></tbody></table>

## Manage the Health of Your Agents

Built on the data foundation of [Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace.htm&release=264.0.0&type=5 "Agentforce session tracing captures detailed agent interaction data in a unified data model on Data 360. Build dashboards, reports, and queries on this data to derive insights into agent behavior and trends. Take data-driven action while testing, debugging, and monitoring agents in sandbox or production environments."), Agent Health Monitoring gives your team visibility into agent performance.

- Create alerts and get notified when agent performance breaches alert thresholds.
- Observe agent health status and trends with Tableau Next visualizations.
- Rapidly investigate and resolve agent performance issues.
- Drill into detailed Agentforce session traces to debug conversation flows and identify root causes quickly.
- Implement agent improvements as needed. Then test, deploy and continue to monitor your agent.

## Limitations and Considerations

- Alert email notifications are sent only to the user who creates the alert. You can't configure additional recipients or distribution lists.
- Currently, the custom metric drill-down page supports only time-based filtering, lacking the specific criteria-based filters needed to isolate the sessions that triggered an alert.
- Alerts created previously during the Agent Health Monitoring (Beta) program aren’t supported in this GA release. You must create new alerts by using the GA release.
- By shifting the alert evaluation frequency from 1 to 10 minutes, we reduce infrastructure load while maintaining compliance with our service-level agreements. This change results in a slight increase in expected alert latency, with customer notifications now arriving between 3 and 7 minutes.

- **[Set Up Agent Health Monitoring](https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health_setup.htm&release=264.0.0&type=5)**  
    Set up Agent Health Monitoring so you can create alerts and get notified when agent performance breaches alert thresholds. Observe agent health status and trends. Rapidly investigate and resolve agent performance issues.
- **[Manage Alerts for Agent Health Monitoring](https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health_alert.htm&release=264.0.0&type=5)**  
    Set up an alert to monitor a metric for a particular agent. You receive an email notification when a performance data breaches an alert threshold.
- **[Investigate Notifications](https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health_notification.htm&release=264.0.0&type=5)**  
    Manage the notifications that you received from monitoring alerts that you created. The system sends a notification to your email inbox whenever agent data for a monitored metric breaches an alert threshold.