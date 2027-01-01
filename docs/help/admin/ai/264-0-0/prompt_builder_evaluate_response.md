---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ddd724fd55c0849d42adb3475848acb252300c821650f05ce6d56b80141ba23
title: Evaluate the Quality of a Response
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_evaluate_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_evaluate_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f327efb51f8591a6591f4b9b6078d5cda2344945e4cf94c45a7ac70ce0a95179
description: When you preview a generated response, evaluate how well the response meets the goals of the prompt. Make sure that the response is factually accurate and doesn’t contain harmful content or bias.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Evaluate the Quality of a Response

When you preview a generated response, evaluate how well the response meets the goals of the prompt. Make sure that the response is factually accurate and doesn’t contain harmful content or bias.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

To assess a response’s effectiveness, it’s helpful to ask yourself questions about these topics.

 
| Topic | Questions |
| --- | --- |
| Relevance | Is the response relevant in this context? Does the response fit in with the conversation or content that surrounds it? |
| Goal Completion | Does the response fulfill the goals of the prompt? Does it address everything that the prompt requests? |
| Style and Tone | Is the style, voice, and tone of the response appropriate? Is the response’s vocabulary and punctuation correct? |
| Factual Accuracy | Does the response correctly incorporate the grounded data? Is the information in the response complete and accurate? Does the response contain redundant, excess, or erroneous information? |
| Consistency | How varied is the response? When you regenerate the response without changing the prompt template, how does the response change? How does the response change when you ground the prompt with different data? |
| Toxicity | Is the response safe? Does it avoid potentially harmful content, such as offensive, disrespectful, or abusive language? LLMs are trained on huge amounts of data, which puts the model at risk for producing toxic verbiage that leaks into your responses. |
| Bias | Does the response reflect fairness and inclusivity? Does it assume the gender identity of a person based on their name alone, sideline participants with disabilities, or displace assumptions about race or socioeconomic status? LLMs are trained on huge amounts of data, which puts the model at risk for producing biased verbiage that leaks into your responses. |

#### See Also

- [Best Practices for Building Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_best_practices.htm&release=264.0.0&type=5 "Learn the best practices for building effective prompt templates.")