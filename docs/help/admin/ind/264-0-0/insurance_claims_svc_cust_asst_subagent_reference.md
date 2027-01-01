---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b565ea770f97311bbc4b704ff816331522d39db1419c1d94de5cce88c9153679
title: Claims Service Customer Assistance Subagent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_subagent_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd969fee0c6a11701adcfeef7fe6b243c100a76ca02251aa5b0617f2a84ff9d2
description: A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help the agent identify the policyholder's request and run the actions for that request.
products:
  - Financial Services
release: "264"
---
# Claims Service Customer Assistance Subagent Reference

A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help the agent identify the policyholder's request and run the actions for that request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

Claims Service Customer Assistance contains these subagents.

- **[Subagent: Customer Agent Router](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_router.htm&release=264.0.0&type=5)**  
    Routes the conversation to the appropriate subagent based on the conversation state and the policyholder's most recent message. This is the only router in the template, and no subagent transitions directly to another subagent. The router never routes to claim-filing subagents while the policyholder is unverified. The Customer Verification By OTP subagent enforces that check.
- **[Subagent: Off Topic](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_off_topic.htm&release=264.0.0&type=5)**  
    Steps in when the policyholder's message isn't about filing or checking a claim, such as greetings, small talk, or unrelated requests.
- **[Subagent: Customer Verification by OTP](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_customer_verification.htm&release=264.0.0&type=5)**  
    Uses a one-time email verification code to confirm the policyholder's identity before the agent shares any policy or claim details.
- **[Subagent: General FAQ](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_general_faq.htm&release=264.0.0&type=5)**  
    Answers general questions about products, coverage, and procedures by using knowledge articles.
- **[Subagent: Policy Selection](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_policy_selection.htm&release=264.0.0&type=5)**  
    Looks up the verified policyholder's account and prompts them to select the policy to file a claim for.
- **[Subagent: FNOL Intake](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_fnol_intake.htm&release=264.0.0&type=5)**  
    Guides the policyholder through reporting a loss, providing business-line-specific instructions, and sending document-request emails.
- **[Subagent: Terminal Cancel](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_terminal_cancel.htm&release=264.0.0&type=5)**  
    Handles a policyholder who abandons a claim filing halfway through and creates a case to track the interaction.
- **[Subagent: FNOL Review and Claim Creation](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_fnol_review.htm&release=264.0.0&type=5)**  
    Shows the policyholder a summary of reported details and creates the claim record after the policyholder confirms the details.
- **[Subagent: Claim Participants, Items, and Summary](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_claim_participants_items_summary.htm&release=264.0.0&type=5)**  
    Adds the claim participants and items that the policyholder provides, sends a claim summary email, and offers a callback before ending the call.