---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f00822167a737be7dbcc80a93a8fca7257d79530e692d913c37d188b9fe296ec
title: Considerations for Claims Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7183336db12d52b1ae6178772b6b4e4a15fdef5dd404742f3cf3b3b55662b568
description: Before you create an agent from the Claims Service Customer Assistance template, review these considerations.
products:
  - Financial Services
release: "264"
---
# Considerations for Claims Service Customer Assistance

Before you create an agent from the Claims Service Customer Assistance template, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

## Language and Locale Support

The Claims Service Customer Assistance agent template supports English in these locales.

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | en\_US |

## Large Language Model Support

The Claims Service Customer Assistance agent template supports this model.

| Model |
| --- |
| OpenAI and Azure OpenAI GPT-4o (GPT 4 Omni) |

## Einstein Trust Layer Service Support

The Claims Service Customer Assistance agent template supports the Trust Layer services that the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5) type supports. For example, you can [configure PII masking](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5&language=en_US) in Einstein Trust Layer.

## Other Considerations

- The template includes first-notice-of-loss (FNOL) intake instructions for these policy types: Auto, Medical, Commercial, Life, Homeowners, and Pet. To support other policy types, [add new picklist values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US) for the Policy Type field on the Insurance Policy object. Then, customize the Get Insurance Business Line Instructions flow to add instructions for the new policy types.
- For a medical claim, the agent asks for the insured person.
- The agent checks that an account and a policy exist for the policyholder.
- The agent uses an active policy when the policyholder asks and the date of loss falls within the policy term.
- The agent checks that the date of loss isn't in the future and that it's on or between the policy start date and the policy end date.
- If a claim already exists for that policy on the date of loss, the agent notifies the user.
- To escalate conversations, configure the agent to hand off the conversation to a service rep. See [Transfer Conversations from an Agent with an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&type=5&language=en_US).