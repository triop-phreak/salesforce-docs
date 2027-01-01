---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 027f37e440ee487896e1556e3c1f3a93be04c40276cf41c041fddf585a540507
title: Customize the Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agentforce_observability_data_model_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 242cf512cf74c6c84bbb29e982f611caa7dcd80ca2ecaed88a386c034d3fcab4
description: Edit the Service Agent Analytics Extension SDM or Employee Agent Analytics Extension SDM to adapt the standard Agentforce Observability semantic data model to your business process.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Customize the Data Model

Edit the Service Agent Analytics Extension SDM or Employee Agent Analytics Extension SDM to adapt the standard Agentforce Observability semantic data model to your business process.

The measures, dimensions, and formulas on this page describe the standard Agentforce Observability semantic data model. When these definitions don’t fully represent your business process, edit the Service Agent Analytics Extension SDM or Employee Agent Analytics Extension SDM instead of rebuilding the standard model.

1. Open the Service Agent Analytics Extension SDM or the Employee Agent Analytics Extension SDM.
2. In the extension model, make the changes that your business process requires.
    - Override a standard calculated field so an existing metric reflects custom business logic. For example, include support-case creation in Escalation Status and Escalation Rate.
    - Add scorer outputs and use them in calculated fields and metrics.
    - Add synced Data 360 objects and relate them to session data. For example, connect the User object to AI Agent Session Participant to report sentiment and usage by employee.
3. Use the extended model in standard dashboards or build a custom dashboard.

For step-by-step Service Agent and Employee Agent examples, see [Customize Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_observability_customization.htm&release=264.0.0&type=5 "Customize Agentforce Observability to measure agent outcomes and behaviors that standard metrics don't fully represent. Customize scorers for business-specific outcomes, refine metric calculations in the Agent Analytics data model, and display the results in standard or custom dashboards.").

Watch [Define Custom Metrics for Agentforce Agents (English only)](https://salesforce.vidyard.com/watch/RRPtmzsLBpAxTYUxUYFmpu) to see both examples from the semantic model through the finished dashboards.

[](https://salesforce.vidyard.com/watch/RRPtmzsLBpAxTYUxUYFmpu)

[![Define Custom Metrics for Agentforce Agents video, from the semantic model through the finished dashboards.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/video_thumbnail_custom_metrics.png)](https://salesforce.vidyard.com/watch/RRPtmzsLBpAxTYUxUYFmpu)

[](https://salesforce.vidyard.com/watch/RRPtmzsLBpAxTYUxUYFmpu)