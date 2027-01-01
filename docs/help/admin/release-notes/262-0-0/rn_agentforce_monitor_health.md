---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8caca09b70378893bcbfc4943ce61437e9cc42e2696edb37e7582b674c19a28
title: Proactively Monitor Agent Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_monitor_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_monitor_health.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: affb14f7e7356304f3257ba0018350119898915a8d5d851114e1c7c8f18d9fa6
description: Agent Health Monitoring detects silent agent failures—like spiking error rates or high latency—in near-real time across your AI agents. Create alerts for standard or custom metrics, then get notified when thresholds are breached. Use session traces to debug conversation flows and identify root causes. Address issues quickly so you can mitigate customer impact.
products:
  - Cross Cloud
release: "262"
---
# Proactively Monitor Agent Health

Agent Health Monitoring detects silent agent failures—like spiking error rates or high latency—in near-real time across your AI agents. Create alerts for standard or custom metrics, then get notified when thresholds are breached. Use session traces to debug conversation flows and identify root causes. Address issues quickly so you can mitigate customer impact.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** Agent Health Monitoring is available starting the week of August 3, 2026.

**How:** In Setup, turn on Agent Health Monitoring. In Agentforce Studio, click **Agents** and, in the Explorer under **Observe & Optimize**, click **Alerts**. Click **Create Alert**, select the metric and agent you want to monitor, and specify a threshold value.

![Create an alert in Agentforce Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_monitor_health_create.png)

Select **Notifications** to see notifications from alerts you created.

![Agent health monitoring alert notifications in Agentforce Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_monitor_health_notifications.png)

Click a notification name to investigate sessions associated with the notification.

![Sessions associated with the selected alert notification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_monitor_health_sessions.png)

From the Sessions page:

- Select the agent API name to view the agent in Agent Builder.
- Select the session ID to investigate what happened during an individual conversation.![Conversation in a session associated with the selected alert notification.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_monitor_health_conversation.png)
- Select **Scale Center** from the drop-down to investigate the notification in Scale Center. Select **Submit** to begin the analysis and then review the results.![Analyze notification in Scale Center.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_monitor_health_scale.png)

#### See Also

- [_Salesforce Help_: Monitor Agent Health](https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health.htm&type=5&language=en_US)