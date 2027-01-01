---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea0813cc0f19efb640cd008977149b6bfe85eddbb28e8c7b8f782931b05563d4
title: Monitor Token Usage and Response Time in Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_prompt_builder_performance_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_performance_insights.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b8221c6cbc5f23ca0c822ec1c9a9f6bd0553e238d1bc8ab29ff51b8349f1852
description: Understand how your prompt runs with the centralized Performance Insights panel. View generation metrics such as response time, token usage, and masked values in one place while testing your prompt templates.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Monitor Token Usage and Response Time in Prompt Builder

Understand how your prompt runs with the centralized Performance Insights panel. View generation metrics such as response time, token usage, and masked values in one place while testing your prompt templates.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-on.

**When:** This change is available starting the week of March 9, 2026.

**Why:** Use the panel to analyze latency, review total token usage (input and output), and see which fields are masked before sending data to the model. You can also drill into metrics like response time to see a breakdown of the steps contributing to overall generation time, including data retrieval, prompt hydration, summarization, masking, and response generation. This visibility helps you optimize performance and better estimate token-related costs.

**How:** In Prompt Builder, run Preview on a prompt template. Then open the Performance Insights panel to Preview settings to view response time, token usage, and masked values. Click a metric to see a detailed breakdown within the panel.

![view of Performance Insights in Prompt Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_260_prompt_builder_perf_insights.png)

#### See Also

- [_Salesforce Help_: Evaluate Prompts with Performance Insights](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_performance_insights_metrics.htm&language=en_US)