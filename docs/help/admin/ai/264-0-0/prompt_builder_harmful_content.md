---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f56b6c19cabf900abd1efd587f1b058dc37abba7c4c8cacbb04b9586cfc14a6
title: Harmful Content Notification in a Prompt Response
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_harmful_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_harmful_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02e3dd123479b8f9ff8459d6a52924fc01507a205c64d8c7eba37c698ad4d358
description: Learn how Prompt Builder alerts you to potentially harmful content in a prompt template response.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Harmful Content Notification in a Prompt Response

Learn how Prompt Builder alerts you to potentially harmful content in a prompt template response.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

The Einstein Trust Layer scans the large language model (LLM) prompt responses for toxic language, including violent, abusive, hateful, or sexual language, imagery, or themes that can cause harm.

When toxic language is detected, the harmful content badge appears in the Response section. The badge displays a warning count and highlights the specific verbiage that triggered the alert.

If the Harmful Content badge appears, update and retest the prompt template to remove the toxic content. If the reassessed template no longer contains toxic content, the badge warning count returns to 0.