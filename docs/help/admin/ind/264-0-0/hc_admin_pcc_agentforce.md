---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3290046f70268f64179163bf6ac081c0d300f901b025139908c6461394e502b
title: Agentforce for Payer Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eafd1e8418c4397c55e0b570a58447699d05605f6fde0317ab24bb06f48e4c82
description: Improve the member experience and speed up claim and member benefit queries by using Agentforce. Give payer contact center reps immediate access to adjudicated claims data for both member and provider inquiries, prior authorization and payment status, and real-time member coverage and benefit details, all in a single interface.
products:
  - Health
release: "264"
---
# Agentforce for Payer Contact Center

Improve the member experience and speed up claim and member benefit queries by using Agentforce. Give payer contact center reps immediate access to adjudicated claims data for both member and provider inquiries, prior authorization and payment status, and real-time member coverage and benefit details, all in a single interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

Agentforce for Payer Contact Center helps contact center reps get quick summaries and synthesis of claims, prior authorizations, and member coverage. Reps spend less time searching external systems and more time explaining benefits, claim payments, and coverage to members and providers.

Agentforce for Payer Contact Center includes a voice and messaging enabled AI agent for call deflection and a set of specialized subagents that assist human reps. The Health Contact Center Assistant AI agent answers member queries on voice and messaging channels to deflect calls. The Agentforce Employee Agent surfaces summaries and answers that help reps respond to member and provider inquiries in real time.

## Health Contact Center Assistant AI Agent

Serving as the primary agent for Agentforce Voice for Payer Contact Center, the Health Contact Center Assistant helps members get 24/7, faster resolution to their queries over voice calls and messaging channels instead of waiting for a representative. It searches for and verifies the caller, then routes each inquiry to the right subagent.

Supporting Agentforce Voice capabilities, the Health Contact Center Assistant handles call deflection by directly resolving queries around claims, prior authorization denials, member plan coverage, eligibility, and in-network providers. It can also search existing cases, create a new case for each distinct inquiry, and email case details to the member for follow-up on open items. For complex queries or issues outside its supported areas, the Health Contact Center Assistant escalates the caller to a representative.

To resolve caller inquiries, the Health Contact Center Assistant routes each intent to one of these subagents:

 
| Subagent | What It Does |
| --- | --- |
| Contact Center Identity Verification | Verifies each caller before the assistant answers. |
| Claims Service Assistance | Answers member and provider claim inquiries by reading claim data in real time from external zero copy systems and generating claim summaries. |
| Prior Authorization Assistance | Answers prior authorization questions by retrieving care request records and summarizing them. |
| Provider Network Search | Identifies a provider's network affiliation by using the National Provider Identifier (NPI). |
| General FAQ | Answers plan and coverage questions from PDF plan documents. Requires a connected data library. |

## Agentforce Employee Agent for Payer Contact Center

To help payer contact center reps resolve inquiries faster, the Agentforce Employee Agent works alongside the human rep during member and provider interactions. By using the Agentforce Employee Agent, reps get real-time access to adjudicated claims data, prior authorization and payment status, member coverage and benefit details, and provider network affiliations, all in a single interface. This agent doesn't talk to callers directly; instead, it surfaces summaries and answers that reps use to respond.

To help reps resolve member and provider inquiries, the Agentforce Employee Agent calls subagents based on the rep's request:

 
| Subagent | What It Does |
| --- | --- |
| Claims Service Assistance | Answers member and provider claim inquiries by reading claim data in real time from external zero copy systems and generating claim summaries. |
| Member Coverage Assistance | Answers member coverage and benefit questions by retrieving the individual record ID and summarizing the member's plans and coverages. |
| Prior Authorization Assistance | Answers prior authorization questions by retrieving care request records and summarizing them. |
| Provider Network Search | Identifies a provider's network affiliation by using the National Provider Identifier (NPI). |

## Get Started

Agentforce for payer contact center is an extension of [Contact Center for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_in_health_cloud.htm&language=en_US). To get started, make sure that you [Set Up Agentforce for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&release=264.0.0&type=5 "To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center."), [Create an Agent for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_create_agent.htm&release=264.0.0&type=5 "To help payer contact center reps manage member interactions with real-time access to claims details, member coverage, prior authorization statuses, and provider network searches, create an agent from the Agentforce Employee Agent template. This agent works alongside a human rep, unlike the voice and messaging enabled call deflection agent."), and [Create a Permission Set for Payer Contact Center Agent Access](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_access_create_permission_set.htm&release=264.0.0&type=5 "Create a permission set and add access for using the agent that you created for Payer Contact Center. Assign this permission set to the contact center reps to help them use the agent effectively.").

- **[Agentforce Voice for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice.htm&release=264.0.0&type=5)**  
    By using Agentforce Voice for Payer Contact Center, members can get faster resolution to their queries from the Health Contact Center Assistant anytime during the day, instead of waiting for a human representative to answer. The Health Contact Center Assistant is the Agentforce Voice agent for payer contact center. It searches for and verifies the caller, and answers questions on claim and prior authorization denials, member plan coverage, and in-network providers. The Health Contact Center Assistant can search an existing case and creates a new case for every inquiry. It escalates complex queries to a representative or, for cases that stay open, sends the member an email with the case details so they can follow up. Agentforce Voice for Payer Contact Center works for both voice calls and messaging channels.
- **[Set Up Agentforce for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&release=264.0.0&type=5)**  
    To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.
- **[Use Agentforce for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_user_pcc_agentforce.htm&release=264.0.0&type=5)**  
    Enhance the payer contact center patient and provider experiences with Agentforce. Quickly and efficiently resolve queries about claims and member coverage details.