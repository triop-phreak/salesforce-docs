---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2db1f4ae10563c585da3c0fae48ac122d99dbc30b0a441275ebc1552e388a0e9
title: Pass Outputs Between Actions in Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_prompt_builder_prompt_template_data_piping.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_prompt_template_data_piping.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d586a964ce662208a02dd51198810d31c2323dd09bfa8094db2e3a923879526
description: Pass data between actions in Prompt Builder to create dynamic and flexible workflows. Use data from prompt templates, flows, Apex, or retrievers to drive downstream actions and generate more contextual responses.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Pass Outputs Between Actions in Prompt Builder

Pass data between actions in Prompt Builder to create dynamic and flexible workflows. Use data from prompt templates, flows, Apex, or retrievers to drive downstream actions and generate more contextual responses.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations.

**When:** This feature is available starting the week of April 6, 2026.

**Why:** Previously, actions could only accept static or manually entered inputs, which limited how data flowed between steps. This update enables you to pass outputs between actions, reducing manual configuration and allowing prompts to respond dynamically based on generated or retrieved data.

**How:** In Prompt Builder, configure an action to use the output of another action as its input. For example, use the output of a prompt template as input to a retriever or pass retrieved data into another prompt. When the prompt runs, actions execute in sequence, and each action can use data generated from earlier steps. You can view performance insights, including latency and token usage, for each action in the Performance Insights panel.

#### See Also

- [_Salesforce Help_: Pass Data Between Actions in Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_configure_data_piping.htm&language=en_US)