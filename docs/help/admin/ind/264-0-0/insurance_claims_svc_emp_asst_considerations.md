---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 554dec5062248c08ddfd0402fbd51dff6306beafc0c24bb8b4d8838d65b064d6
title: Considerations for Claims Service Employee Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_emp_asst_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_emp_asst_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96bb99263a060884e05c57e86638ebf628e5dbaff816abdafd3fa705d0e3d90b
description: Before you set up an agent with the Claims Service Employee Assistance template, review these considerations.
products:
  - Financial Services
release: "264"
---
# Considerations for Claims Service Employee Assistance

Before you set up an agent with the Claims Service Employee Assistance template, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

## Language and Locale Support

The Claims Service Employee Assistance template supports these languages and locales.

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | en\_US |
|   | English (United Kingdom) | en\_GB |

## Large Language Model Support

The Agentforce platform supports OpenAI GPT-4o for reasoning engine calls. Agent actions can make calls to other predefined LLMs. Bringing your own model isn't supported, but custom actions that execute prompt templates can use any Salesforce-managed model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US&type=5).

| Model |
| --- |
| OpenAI GPT-4o |

## Einstein Trust Layer Service Support

Claims Service Employee Assistance is an Agentforce Employee agent template and supports the Trust Layer services that the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US) type supports.

## Usage Types Billed by Claims Service Employee Assistance

Claims Service Employee Assistance is an Agentforce Employee agent template. Agentforce Employee agents use generative AI and Data Cloud to ingest, store, and process data. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

For more information on how usage is billed, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

## Other Considerations

- Closing the Claims Service Employee Assistance agent, it ends a session and the agent doesn't retain the conversation history or other context.
- You can file only one claim in a session with the agent. To file a second claim, start a new session.
- You can add participants and items only to the claim that was created in the same session. You can't update claims that you created in a previous session.
- The template includes first-notice-of-loss (FNOL) intake instructions and can assist you in filing a claim for these policy types: Auto, Cyber, Health, Life, Medical, Pet, and Transport. To support other policy types, [add new picklist values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US) for the Policy Type field on the Insurance Policy object. Then, customize the Get Insurance Business Line Instructions flow to add instructions for the new policy types.
- The agent can't cancel a filed claim for you.
- The Create Claim Participant flow includes elements that validate that the specified participant belongs to the claim’s insurance policy. If you customize the flow, make sure that you retain these elements to validate the participant.
- The Create Claim Item flow includes elements that validate that the specified claim participant, insurance policy asset, and insurance policy coverage belong to the claim and the claim’s insurance policy. If you customize the flow, make sure that you retain these elements to validate the claim participant, asset, and coverage.