---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac46dee67cbbe72d0a94619304b288bd00258340c0d85365dfa5866378b3d3f8
title: Metadata Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_prism_metadata_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_prism_metadata_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bc8645f04ef67929b03c1ef1b123fc80f2a48f0010abe5051d3780d8711453f
description: Use the Metadata Studio to enhance your generative AI results across Salesforce apps that are integrated with Data Prism, such as Einstein Segment Creation. With the Metadata Studio, review and validate all your objects and fields, add missing descriptions, and enhance AI-generated descriptions to gain an accurate semantic representation when querying natural language prompts. If needed, you can also exclude irrelevant objects in the data source so that they aren’t sent to the Large Language Models (LLMs) or returned when grounding.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Metadata Studio

Use the Metadata Studio to enhance your generative AI results across Salesforce apps that are integrated with Data Prism, such as Einstein Segment Creation. With the Metadata Studio, review and validate all your objects and fields, add missing descriptions, and enhance AI-generated descriptions to gain an accurate semantic representation when querying natural language prompts. If needed, you can also exclude irrelevant objects in the data source so that they aren’t sent to the Large Language Models (LLMs) or returned when grounding.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Prism and Metadata Studio aren’t supported in Government Cloud Plus. Don’t turn on the feature in Government Cloud Plus orgs. Contact your Salesforce account executive for more details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

Data Prism pinpoints the exact data entities relevant to the natural language question, increasing the accuracy of results and providing greater coverage of data. For more information, see [Einstein Data Prism](https://help.salesforce.com/s/articleView?id=ai.generative_ai_prism.htm&release=264.0.0&type=5 "Einstein Data Prism is a grounding solution for generative AI applications within Salesforce, improving the accuracy of AI solutions that use its grounding capabilities. With Einstein Data Prism, automatically ground your large language models (LLMs) so you can gain more accurate and relevant responses to utterances. Einstein Data Prism is automatically enabled in integrated apps, such as Einstein Segment Creation and Agentforce.").

The Metadata Studio is accessible from the App Launcher.

## Metadata Studio Use Case

The Metadata Studio is used to review the accuracy of the metadata labels and descriptions, add missing descriptions, and exclude unnecessary entities.

![Solar Panel Company ](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Solar Panel Company A company that sells solar panels has created a custom object to track their attributes: SP\_info\_att. The object contains no description. When scanning the object, Data Prism auto-generates the description to "The table holds attributes of stored procedures," thinking that SP stands for Stored Procedures. With Metadata Studio, the user can update the labels and descriptions of the SP\_info\_att object and fields to something relating to Solar Panels. Now that the data has a more accurate semantic representation, Data Prism can return the custom object when a user asks a natural language question about solar panels.