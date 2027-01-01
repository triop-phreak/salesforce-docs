---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a386672f9ceea93c1c679039231a923b1c1c0a6c79f0685c50373cba9bfc2851
title: Claims Service Customer Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f1b005543e8bb35e8018aabac208340a3b2fbe5fcfbdce5e86e5d4103a716b7
description: Help policyholders report a loss and file a claim by phone or through your Customer Portal. The agent collects the claim details, creates the claim and case records, and emails the details to the policyholder.
products:
  - Financial Services
release: "264"
---
# Claims Service Customer Assistance

Help policyholders report a loss and file a claim by phone or through your Customer Portal. The agent collects the claim details, creates the claim and case records, and emails the details to the policyholder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

Use the Claims Service Customer Assistance template to create an autonomous agent that uses Agent Script. When a policyholder contacts your customer service line, the agent verifies their identity, finds their policy, and guides them through filing a claim.

When you create an agent from the Claims Service Customer Assistance template, the agent includes these actions.

 
| Agent Action | Associated Subagent |
| --- | --- |
| [Send Email with Verification Code](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_send_email_verification_code.htm&type=5&language=en_US) | Customer Verification By OTP |
| [Verify Customer](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_verify_customer.htm&type=5&language=en_US) | Customer Verification By OTP |
| [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&type=5&language=en_US) | General FAQ |
| [Get Account for Verified Contact](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_account_for_verified_contact.htm&type=5&language=en_US) | Policy Selection |
| [Get Record Details](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&type=5&language=en_US) | Policy Selection, FNOL Review and Claim Creation, Claim Participants, Items, and Summary |
| [Get Insurance Policies](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_insurance_policies.htm&type=5&language=en_US) | Policy Selection |
| [Get Insurance Claims](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_insurance_claims.htm&type=5&language=en_US) | Policy Selection |
| [Get Policy Participants](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_policy_participants.htm&type=5&language=en_US) | Policy Selection |
| [Get Policy Assets](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_policy_assets.htm&type=5&language=en_US) | Policy Selection |
| [Get Policy Coverages](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_policy_coverages.htm&type=5&language=en_US) | Policy Selection |
| [Get Business Line Instructions](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_business_line_instructions.htm&type=5&language=en_US) | FNOL Intake |
| [Validate Claim Dates](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_validate_claim_dates.htm&type=5&language=en_US) | FNOL Intake, FNOL Review, and Claim Creation |
| [Draft Documents Intake Email](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_draft_documents_intake_email.htm&type=5&language=en_US) | FNOL Intake |
| [Send Claim Email](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_send_claim_email.htm&type=5&language=en_US) | FNOL Intake, Claim Participants, Items, and Summary |
| [Create Insurance Claim](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_insurance_claim.htm&type=5&language=en_US) | FNOL Review and Claim Creation |
| [Create Claim Participant](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_claim_participant.htm&type=5&language=en_US) | Claim Participants, Items, and Summary |
| [Create Claim Item](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_claim_item.htm&type=5&language=en_US) | Claim Participants, Items, and Summary |
| [Claim Creation Summary Email](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_draft_claim_summary_email.htm&type=5&language=en_US) | Claim Participants, Items, and Summary |
| [Create Case](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_case.htm&type=5&language=en_US) | FNOL Intake, Terminal Cancel, FNOL Review and Claim Creation, Claim Participants, Items, and Summary |

- **[Considerations for Claims Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_considerations.htm&release=264.0.0&type=5)**  
    Before you create an agent from the Claims Service Customer Assistance template, review these considerations.
- **[Set Up Claims Service Customer Assistance Agent](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&release=264.0.0&type=5)**  
    Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.
- **[Deploy Claims Service Customer Assistance to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_deploy_experience_site.htm&release=264.0.0&type=5)**  
    Make your Claims Service Customer Assistance agent available to customers on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience.
- **[Set Up Voice for Claims Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup_voice.htm&release=264.0.0&type=5)**  
    Route a policyholder's claim call to the Claims Service Customer Assistance agent. Set up Omni-Channel, a Service Cloud Voice queue, an Omni-Channel flow, and an Agentforce Voice channel.
- **[Claims Service Customer Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_reference.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help the agent identify the policyholder's request and run the actions for that request.
- **[File a Claim by Using the Claims Service Customer Assistance Agent](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_file_claim.htm&release=264.0.0&type=5)**  
    File a claim with Claims Service Customer Assistance over the phone or in your insurer’s customer portal.