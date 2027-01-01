---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d1ec8b0f9c3199606db67232a88b34f8f32f0dcb75c65891c07bbf600981023
title: Knowledge Article Summary Limitations and Important Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_summary_limitations_and_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_summary_limitations_and_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c5006cc749c1854ba2cced3bb49d704205c0dabe469081c24ae8717d0b7690c
description: This topic describes the known limitations and important considerations for the Knowledge Article Summary feature. Awareness of these limitations supports proper component behavior and improves the quality of AI-generated summaries.
products:
  - Service Cloud
release: "264"
---
# Knowledge Article Summary Limitations and Important Considerations

This topic describes the known limitations and important considerations for the Knowledge Article Summary feature. Awareness of these limitations supports proper component behavior and improves the quality of AI-generated summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR </a>Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Community, Community Plus, or Agentforce for Service add-on</td></tr></tbody></table>

## Grounding Data Quality

The quality of a generative AI summary depends on the quality and completeness of the grounding data. Summary generation can fail or produce low-quality results when the fields selected in Service AI Grounding do not contain sufficient content. Rich-text fields that contain the main body of a knowledge article, such as Article\_Body\_\_c or Details\_\_c, provide more reliable grounding data for summary generation. Fields that contain only short text, such as a title or abstract, can result in incomplete or unavailable summaries.

## LWR Connect API Performance Setting

The Knowledge Article Summary component might not function correctly on LWR Experience Cloud sites when the Improve Performance of Connect APIs in your LWR Sites setting is enabled. This setting can affect the component’s ability to retrieve or generate AI-generated summaries. Proper operation of the Knowledge Article Summary component requires the Improve Performance of Connect APIs in your LWR Sites setting to remain disabled in the Administration settings of the site’s Workspaces.

## Knowledge Article Summary Field Priority

The Summary field on the Knowledge Article Version determines whether the Knowledge Article Summary component displays a manually entered summary or an AI-generated summary. When the Summary field contains a value, the component shows the existing value instead of generating an AI summary. The system generates an AI summary using the Summarize Knowledge Article prompt template only when the Summary field is empty. When the Summary field is empty, the system determines the summary based on the following priority:

- A previously generated AI summary stored in the system
- A new AI-generated summary created using the Summarize Knowledge Article prompt template

Experience Cloud sites show AI-generated summaries only when the Summary field on the knowledge article remains empty.

## Workaround

A value in the Summary field prevents the Knowledge Article Summary component from generating an AI summary. Removal of the value in the Summary field enables the system to generate or retrieve an AI-generated summary based on the configured Summarize Knowledge Article prompt template. Republishing the article might be required after the value is removed.