---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97e7f6264977a9f275e2ebbfd25b2cb159e442f79ef030f555c98fb928e9b52e
title: Agent Tracing and Observability Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_monitor_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_monitor_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e17c34ce70b5a3c0928bbcfb447ed56860cfc1abcdcfb38a2f4c1aebd8eda155
description: Gain insights into your AI solutions using data collected from AI activity.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agent Tracing and Observability Data

Gain insights into your AI solutions using data collected from AI activity.

- **[Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace.htm&release=264.0.0&type=5)**  
    Agentforce session tracing captures detailed agent interaction data in a unified data model on Data 360. Build dashboards, reports, and queries on this data to derive insights into agent behavior and trends. Take data-driven action while testing, debugging, and monitoring agents in sandbox or production environments.
- **[Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&release=264.0.0&type=5)**  
    Collect and store Einstein generative AI audit and feedback data in Data 360 and enhance your generative AI applications with feedback analytics, prompt adjustments, and Einstein Trust Layer functionality such as data masking and toxicity detection.
- **[Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval.htm&release=264.0.0&type=5)**  
    Monitor knowledge retrieval quality scores for your Agentforce and generative AI solutions in production and sandbox environments. Use Agent Analytics and built-in dashboards and reports to track run-time performance, view trends, and identify areas to improve. Retrieval Augmented Generation (RAG) quality metrics help you identify problem patterns, conduct root cause analysis, and fine-tune your RAG-powered solutions.
- **[Agentforce Observability Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model.htm&release=264.0.0&type=5)**  
    Agent Analytics shows you calculated KPIs derived from raw session trace data and log data captured in Data 360. Use these metrics to discover and investigate signals in evals, session traces, intents, large language model (LLM) calls, feedback, and Trust Layer metrics.
- **[Monitor Agentforce Session Log Events](https://help.salesforce.com/s/articleView?id=ai.agentforce_diagnostic_data_model.htm&release=264.0.0&type=5)**  
    Monitor log events captured during AI agent sessions in the AI Agent Session Log data model object (DMO).
- **[Mask Protected Data in Agentforce Session Logs (Beta)](https://help.salesforce.com/s/articleView?id=ai.agentforce_observe_data_mask.htm&release=264.0.0&type=5)**  
    Mask personally identifiable information (PII), such as phone numbers, email addresses, and Social Security numbers, retrieved from Agentforce Session Trace or Audit and Feedback data. When someone queries a protected free-text field, Data 360 Dynamic Data Masking redacts the PII it detects and leaves the surrounding text readable. Users see redactions instead of PII in observability apps, queries, reports, dashboards, and APIs.