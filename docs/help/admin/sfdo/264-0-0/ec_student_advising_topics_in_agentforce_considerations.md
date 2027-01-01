---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4c1d508661581c0ed3a764666866cf75557c0db804d25841632cb32dca96e73
title: Student Advising Topics in Agentforce Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_student_advising_topics_in_agentforce_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_student_advising_topics_in_agentforce_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7042cd2d7b8b865aeb1c2ccf63507c4ce5a017bee6d4516c0f288cf78abc2f35
description: To use Student Advising Topics in Agentforce, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Education
release: "264"
---
# Student Advising Topics in Agentforce Considerations

To use Student Advising Topics in Agentforce, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and the applicable Agentforce add-on license.</td></tr></tbody></table>

## Language and Locale Support

Student Advising Topics in Agentforce supports English in these locales.

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | en\_US |
| English | English (United Kingdom) | en\_GB |

## Large Language Model Support

Student Advising Topics in Agentforce supports these geo-aware models.

| Model |
| --- |
| OpenAI and Azure OpenAI GPT-4o (GPT 4 Omni) |
| OpenAI and Azure OpenAI GPT-4o Mini |

Agent actions can make calls to other predefined LLMs. Bring-Your-Own-Model isn’t supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

## Einstein Trust Layer Service Support

Student Advising Topics in Agentforce supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5) type.

## Data Cloud One Support

Student Advising Topics in Agentforce is supported in Data Cloud One companion orgs.

## Other Limitations

- Review objects that represent student information and update the records that are used to generate advising summaries.
- Ensure compliance to institutional policies and data privacy requirements with appropriate access controls.
- Configure the prompt for the Find Campus Resources agent action with the default search retriever that's based on a data model object.