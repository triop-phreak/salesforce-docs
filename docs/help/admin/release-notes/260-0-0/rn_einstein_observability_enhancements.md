---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 246268a9073c20ae2473e52c3437602be86fa74dc9ed45f9965df25e6433df91
title: "Observability Enhancements: Optimization Breadcrumb Navigation, UI Enhancements, and Additional Analytics Metrics"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_observability_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_observability_enhancements.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54e1531d22b1167d7705e209305c9027d6e26c80a59bc020ded92eb29093a1b1
description: Introducing more granular visibility into user behavior with new user interruption events. Navigate between sessions easily from within the session page, and inspect session data with a 3-layer drill-down view. New breadcrumb navigation, bulk transcript downloads, and standardized date filters align Optimization and Analytics dashboards.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Observability Enhancements: Optimization Breadcrumb Navigation, UI Enhancements, and Additional Analytics Metrics

Introducing more granular visibility into user behavior with new user interruption events. Navigate between sessions easily from within the session page, and inspect session data with a 3-layer drill-down view. New breadcrumb navigation, bulk transcript downloads, and standardized date filters align Optimization and Analytics dashboards.

**Optimization and Voice Agent Observability**

- **Track User Interruptions:** Gain insight into conversation flow with interruption visibility at both the session and interaction levels. Currently available for Agentforce Voice Sessions.
- **Agent processing time:** The session page now includes the agent's reasoning and acting time in response to the user's request.
- **Seamless Navigation:** Use the new breadcrumb view to easily drill down from the session view into its intents and granular interactions. Use the Previous/Next buttons to move between sessions directly from the session view. The navigation order is defined by your active filters from the Sessions & Intents tables.
- **Bulk Transcript Downloads:** The CSV transcript export limit has been removed. You can download all of your filtered sessions from the Sessions & Intents table.
- **Global filter addition:** Filter sessions according to channel type (for example, Agent Builder or Testing Center).

![Sessions and Intents page showing breadcrumb navigation and interaction-level drill-down view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/260_einstein_analytics_interaction_level.png)

**Analytics**

- **Standardized date filter between Analytics and Optimization:** Click a topic or intent from the Analytics dashboard to jump into the Optimization view with the applied date filter.
- **New metrics added to the Semantic Data Model (SDM):** Interruption Rate and Interruption Count (for voice agents) capture how often users talk over or interrupt the agent during the session. Stickiness Rate gives insight into the share of users with repeated daily use of the agent.

**Where:** These changes apply to Agentforce in Lightning Experience in Enterprise and Unlimited editions with the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** These features are available starting March 16, 2026.

**Why:** These enhancements provide visibility into user interruptions and conversational friction. The new breadcrumb navigation and synchronized analytics filters allow seamless transition from high-level session view to granular interaction data and align the view between the different dashboards.

**Who:** To access Agent Optimization and the new metrics, users need the Access Agentforce Optimization and Data Cloud User permission sets. To view and drill down from the Analytics dashboard, users also require the CRM Analytics User or Einstein Analytics Plus permission set.

**How:** Navigate to Agentforce Studio and in the Optimization dashboard go to the Sessions & Intents page. Use the improved UI to drill into sessions granularly and inspect their different levels.

SEE ALSO | _Salesforce Help_: [About Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_about.htm&language=en_US), [Set Up Agent Optimization](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_setup.htm&language=en_US), [Set Up Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&language=en_US), [Data Model and Calculated Fields for Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_data_model.htm&language=en_US)