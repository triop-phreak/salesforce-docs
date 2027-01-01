---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 246bd7a6513058969e25e3413f48672840d83fa16aac98b43448bd679646711a
title: Course Search Agent Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_course_search_agentforce_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_course_search_agentforce_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9618fc7881242cc0fd8aa9ade60a9beb118899ebb9ca37caf210848b976227ea
description: To use the Course Search Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Education
release: "264"
---
# Course Search Agent Considerations

To use the Course Search Agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and the Agentforce for Education Cloud add-on license</td></tr></tbody></table>

## Language and Locale Support

Course Search Agent supports English in these locales.

 
| Locale | Code |
| --- | --- |
| United Kingdom | en\_UK |
| United States | en\_US |

## Large Language Model Support

Course Search Agent supports these models.

| Model |
| --- |
| OpenAI and Azure OpenAI GPT-4o (GPT 4 Omni) |

The agent's answers to search questions can vary depending on your selected model. We support GPT models from OpenAI and Azure OpenAI for Course Search Agent. If you aren’t satisfied with the search outcomes of our supported models, in the prompt template settings, select a different model.

## Einstein Trust Layer Service Support

Course Search Agent supports the Trust Layer services provided on the Salesforce generative AI platform, as described in the Einstein Trust Layer Service Support section in [Considerations for Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&type=5&language=en_US). Ask your Salesforce admin which Einstein Trust Layer services are enabled in your org and available for Course Search Agent.

## Region Support

Course Search Agent supports the geo-aware models supported on the Salesforce generative AI platform, as described in [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5&language=en_US).

## Einstein Requests Usage

Einstein Requests is a usage metric for generative AI. The use of generative AI capabilities, in either a production or sandbox environment, consumes Einstein Requests and possibly Data 360 credits. To learn more, see [Generative AI Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&type=5&language=en_US).

   
| Card | Type | Description | Notes |
| --- | --- | --- | --- |
| Flex Credits | Standard Action | Usage is billed through one custom billable action Get Learning Courses. | See [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US). |
|   |   |   |   |

When you use Course Search Agent, credits can be consumed in usage types on other consumption cards by related features such as [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&amp%3Btype=5&language=en_US) or [Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp%3Btype=5&language=en_US).

## Data Cloud One Support

Course Search Agent is supported in Data Cloud One companion orgs.

## Limitations

Course Search Agent is based on Data 360’s Einstein Search capability.