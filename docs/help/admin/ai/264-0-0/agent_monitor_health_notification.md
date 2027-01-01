---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1354acbf7b8fa2a588d2fb0659a9aace2bc0361d342487eced9a58271b1d2f76
title: Investigate Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_monitor_health_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 801d377ba9db74785db07a24fe9adfb2d35fc9592a2674e3edab2f3f20d93cbb
description: Manage the notifications that you received from monitoring alerts that you created. The system sends a notification to your email inbox whenever agent data for a monitored metric breaches an alert threshold.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Investigate Notifications

Manage the notifications that you received from monitoring alerts that you created. The system sends a notification to your email inbox whenever agent data for a monitored metric breaches an alert threshold.

## View Notifications

1. In Agentforce Studio, click **Agents**.
2. In the Explorer under Observe & Optimize, click **Alerts**.
    
    The Notifications subtab shows a list of notifications that you’ve received from your alerts. Each row shows details about the notification: name, applicable metric, agent, and timestamp when the data triggered the alert.
    
    ![Received notifications under the Notifications tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_list.png)

## Explore Sessions Associated with a Notification

On the Notifications subtab, click a notification name to see its associated sessions. Each row shows relevant session details for this alert, including the session ID, Agent API name, first user message, subagents involved, and other information.

![Received notifications under the Notifications tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_sessions.png)

## Explore Conversations in a Session

On the Associated Sessions page, click the session ID name to see the conversation flow in a given session. The left side shows the turn-by-turn session log. Click an agent response to see the interaction trace details on the right side.

![Received notifications under the Notifications tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_conversation.png)

## Snooze Notifications

1. Trigger an alert.
    
    Example: The "High Response Time" alert fires on the Service Agent SDM because the average response time exceeded the 5-second threshold.
2. Observe behavior during the snooze window.
    
    During the snooze window (for example, at the 15-minute mark), performance data can still breach the alert condition but no alert fires. Notifications are suppressed until the snooze expires.
3. Evaluate the condition when the snooze period ends.
    
    When the snooze period ends (for example, after 30 minutes), the alert evaluates the alert condition. If the performance data continues to breach the condition, the alert fires a notification immediately. Otherwise, the alert doesn’t fire a notification.

## Debug Alerts in Scale Center

Use the Scale Center to help you debug alerts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

- For this release, you can investigate in Scale Center only agents that invoke Apex.
- Access to Scale Center is enabled by default for all SysAdmins. SysAdmins can optionally assign access to standard users. See [Enable Scale Center for Standard Users](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.scale_center_enable_standard_users&type=5)).

1. On the Sessions page, find a notification and select **Scale Center** from the drop-down.
    
    ![Start a New Analysis in Scale Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_scale_center.png)
2. Click **Submit** to start a new analysis.
    
    ![Analysis in progress in Scale Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_scale_center_progress.png)
3. Wait until the status changes to Available.
    
    Refresh the page to check.
4. Click the Analysis Name link to open it.
    
    The Apex Summary Analysis shows the comprehensive performance analysis of overall Apex executions for your org. Agentforce Apex Actions trigger many of these Apex executions. The first section has key takeaways and recommendations on how to optimize Apex execution time. It also shows a view of where the Apex execution time occurs across Apex code, database, and so on.
    
    ![Apex Performance summary in Scale Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_scale_center_summary.png)
    
    The next section provides a view of the slowest Apex classes, along with run-time telemetry, organized by Critical, Major, and Minor. You can also optimize some of these Apex classes by fixing Apex AntiPatterns identified by ApexGuru Insights within Scale Center.
    
    ![Top Slow Apex Classes in Scale Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_scale_center_slowest.png)
    
    The next section shows the top Apex errors that occurred during this spike, along with the count and description of the Apex errors.
    
    ![Apex errors in Scale Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_scale_center_errors.png)
    
    Finally, the investigation also shows the top SOQLs triggered by Apex actions, which typically lead to slow overall Apex execution time. It's important to optimize these slow-performing SOQLs to optimize database performance and overall Apex execution times.
    
    ![Top 5 Expensive SOQLs in Scale Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_monitor_health_notification_scale_center_factors.png)

Tips for investigating in Scale Center:

- Escalation Rate (%): If the rate is high, look for overall Apex performance, including the slowest Apex classes and Apex errors.
- Agent Response Latency (ms): If latency is high, look for the slowest Apex classes and the most expensive SOQLs in the report. To help with prioritization, focus on the Critical classes first.
- Agent Interaction Error Rate (%): If the rate is high, look for the top Apex errors.