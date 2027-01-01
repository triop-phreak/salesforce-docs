---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfc30f55cc1fe9f192f31e49e490a46f284d7374145394155fbfeb4785abb901
title: About Agentforce Observability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_analytics_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fa46c4dc2e7afef0d3ffed5e8860ff88fef90d564be212ca83659d48caad2e3
description: Agentforce Observability shows how your AI agents perform across sessions. Use it to monitor, customize metrics, explore Agent Analytics dashboards and sessions, and resolve setup and data issues.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# About Agentforce Observability

Agentforce Observability shows how your AI agents perform across sessions. Use it to monitor, customize metrics, explore Agent Analytics dashboards and sessions, and resolve setup and data issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

Agentforce Observability brings Agent Analytics, session tracing, and intent clustering and tagging together. Session tracing records every turn and event in agent sessions on the unified Session Tracing Data Model (STDM). Agent Analytics turns that activity into metrics and dashboards. In Agentforce Studio, use those results to review performance and open specific sessions to check agent performance against your guidelines.

The data foundation is the Analytics Foundation data model.

## Work with Agentforce Observability

The topics in this section follow that workflow.

- [Set Up Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&release=264.0.0&type=5 "Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.") turns the feature on from one setup page. Enable the toggles you need, such as session tracing, insights, feedback, and dashboards.
- [Customize Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_observability_customization.htm&release=264.0.0&type=5 "Customize Agentforce Observability to measure agent outcomes and behaviors that standard metrics don't fully represent. Customize scorers for business-specific outcomes, refine metric calculations in the Agent Analytics data model, and display the results in standard or custom dashboards.") refines metrics when the standard set doesn't match your business processes. Use scorer results and the analytics semantic data model, and then surface the metrics on dashboards.
- [Explore Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_use.htm&release=264.0.0&type=5 "Review agent KPIs in the Agent Analytics dashboards in Agentforce Studio to see how your agents perform across sessions.") monitors performance in Agent Analytics dashboards. Open Sessions & Intents to review transcripts, compare intents, and address low-quality sessions.
- [Troubleshoot Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_troubleshoot.htm&release=264.0.0&type=5 "Agentforce Observability brings Agent Analytics, sessions and intents, and session tracing together in one place. Use this page to fix missing dashboards, apps, permission sets, and data, resolve sandbox and consumption differences, and restore intent generation and clustering.") fixes missing dashboards, apps, permission sets, and data. It also covers sandbox and consumption differences, and restoring intent generation and clustering.

#### See Also

- [Billing Considerations for Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_usage_types.htm&release=264.0.0&type=5 "Agentforce Session Tracing consumes Data 360 credits for storage used over the allocated amount.")
- [Implement Data Governance Permissions for Agentforce Session Tracing Objects](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_data_governance.htm&release=264.0.0&type=5 "Use Data Cloud Data Governance to protect sensitive data by setting up dynamic data masking and field-specific data exclusion policies. Grant access to the impacted Data 360 objects according to an access policy.")
- [_Release Notes_: Analyze Sessions with Percentile Latency, Feedback, and Connected-Agent Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_observability_feedback_soma.htm&release=262&type=5&language=en_US)