---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8822889fc799621e9dd4bc667e2baea0661e215f700881a27edb15fef3c18160
title: Data Masking Limitations in Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_trust_data_masking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_trust_data_masking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7985c44b6d397b019b8bfdcf54c3819b54aea9aff415d29d7fa6215e72989bc
description: In Einstein Trust Layer, pattern-based and field-based data masking for large language models (LLMs) is disabled for agents.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Data Masking Limitations in Agentforce

In Einstein Trust Layer, pattern-based and field-based data masking for large language models (LLMs) is disabled for agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Although masking can help protect sensitive and personally identifiable information from exposure to the LLMs, in some cases, it can affect the accuracy and relevance of the agent’s response because the context needed for the response is masked. For example, if a user asks an agent to build a list of similar accounts, the details of the reference account are important context information. If the reference account is masked from the prompt before sending it to the LLM, it doesn’t have the contextual information needed to identify accounts with similar characteristics.

Einstein Trust Layer includes several policies and features to help protect sensitive data from misuse or leaks beyond data masking.

All information sent to an LLM outside of the Salesforce trust boundary is subject to our zero data retention contract with the LLM provider. Information sent to the LLM is not retained, viewed, or used for training by the provider after the generated response has been sent back to Salesforce.

A custom action based on a prompt template, Apex, or the Models API can reference Salesforce-managed LLMs, including those hosted within the Salesforce trust boundary, such as the Anthropic Claude model. When using an LLM hosted within the Salesforce trust boundary, the data doesn’t leave the Salesforce trust boundary. Data masking remains disabled for agents in this case, but the data stays within the Salesforce trust boundary, and our zero data retention policy still applies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note A prompt template can be used directly in Salesforce apps and through agent actions. When a prompt template is called through an agent action, data masking is disabled. When a prompt template is used directly, for example, in service replies, data masking is applied based on the configuration in the Einstein Trust Layer.