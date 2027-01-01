---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dd5d94ab61f42b5dc24ae2c8c85d7548514aef4a83ee988c4bd863e3b960c72
title: Process Optimization Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_process_optimization_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6d3571977eb47e5da96645c006eddcbb050850e65692e14d4ded84b29655bb1
description: The process optimization agent is an AI-powered conversational assistant in Apromore. Ask questions about your processes in plain language, and the agent returns insights from your event log.
products:
  - Data 360
release: "264"
---
# Process Optimization Agent

The process optimization agent is an AI-powered conversational assistant in Apromore. Ask questions about your processes in plain language, and the agent returns insights from your event log.

Navigating process mining visualizations to find improvement insights takes time. The process optimization agent turns your transactional data into clear business insights so that you can make faster, data-informed decisions.

## Capabilities

Process analysis and bottleneck identification

Find operational friction, rework loops, and hidden delays that break service levels.

KPI tracking and root-cause diagnosis

Monitor business metrics with natural-language questions. Automated root cause analysis shows the drivers behind missed targets.

Efficiency and compliance improvement

Reduce processing costs by finding unnecessary detours. You can also raise contactless processing rates and confirm standard compliance paths.

Predictive simulation and risk-free testing

Compare what-if scenarios against baseline models before deployment.

## Process Exploration

Ask the process optimization agent about bottlenecks, rework loops, and process variants without setting up manual overlays or filters. The agent analyzes the open event log in Process discoverer. It explores end-to-end execution paths, compares process variants, and identifies deviations across case attributes and timeframes.

## KPI Analysis

The process optimization agent lists the KPIs on an event log and evaluates whether each target is met. It filters the log by attribute or timeframe to compare KPI performance across groups. The agent recognizes a KPI even when you don't type its exact name. For example, `Maverick KPI` matches a KPI named `Maverick Purchases KPI`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note The process optimization agent supports case-level KPIs only. It doesn't support process-level KPIs.

## Security and Data Privacy

The process optimization agent runs on the Einstein LLM Gateway and the Einstein Trust Layer. These services provide enterprise-grade data security and privacy controls. For details on how Apromore AI functionality handles your information, see Large Language Model Support.

## Billing and Salesforce Flex Credits

The process optimization agent draws on your organization's shared Salesforce Flex Credits pool. For details on how prompts consume Flex Credits and which models are used, see [Billing Considerations for Apromore](https://help.salesforce.com/s/articleView?id=data.pi_about_billing.htm&release=264.0.0&type=5 "The process optimization agent in Apromore uses Data 360 as its data lakehouse and query engine. The agent in Apromore uses Flex Credits. Use of Apromore impacts the consumption of credits in the usage types. The process optimization agent is separate from Salesforce Agentforce.").

- **[AI and Data Usage in Apromore](https://help.salesforce.com/s/articleView?id=data.pi_analyze_einstein_data_usage_in_apromore.htm&release=264.0.0&type=5)**  
    Apromore AI features use data to generate responses. Review this table to find out what data each Apromore feature uses to help you make informed decisions about privacy, compliance, and how you work with AI in Apromore.
- **[Use Process Optimization Agent to Analyse an Event Log](https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_analyze.htm&release=264.0.0&type=5)**  
    Open the chat panel in Process discoverer and ask the process optimization agent questions about your event log in plain language.
- **[Analyze KPIs and Run Root Cause Analysis](https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_kpis.htm&release=264.0.0&type=5)**  
    Use the process optimization agent to list KPIs on your event log, evaluate whether targets are met, and run root cause analysis on underperforming KPIs.
- **[Simulate Process Changes](https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_simulate.htm&release=264.0.0&type=5)**  
    Describe a process change in plain language, and the process optimization agent runs a predictive simulation to show the results.
- **[Enable Process Optimization Agent for Users](https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_enable.htm&release=264.0.0&type=5)**  
    The process optimization agent is off by default. Turn it on at the org level and the user level before your users can access it.
- **[Example Prompts for Process Optimization Agent](https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_prompts.htm&release=264.0.0&type=5)**  
    Use these sample prompts to get started with the process optimization agent in Process discoverer.