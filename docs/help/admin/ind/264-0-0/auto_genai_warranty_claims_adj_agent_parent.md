---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1beed8a7cbfe2972480bacecf10a96aba6fd77f70103f8fa2bfd42540038385
title: Agentforce for Warranty Claims Adjudication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_warranty_claims_adj_agent_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_adj_agent_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ee3a26dcde9c6615f44eac1c380909178cc43e46799332d8a482fc7597c5da3
description: Help claim adjudicators process warranty claims faster and with more consistent decisions. The Warranty Claims Adjudication agent summarizes queue volume, ranks open claims, flags fraud risks, and drafts requests for information while adjudicators stay in control of every decision. This Agentforce Employee agent is built for claim adjudicators and warranty underwriters.
products:
  - Automotive
release: "264"
---
# Agentforce for Warranty Claims Adjudication

Help claim adjudicators process warranty claims faster and with more consistent decisions. The Warranty Claims Adjudication agent summarizes queue volume, ranks open claims, flags fraud risks, and drafts requests for information while adjudicators stay in control of every decision. This Agentforce Employee agent is built for claim adjudicators and warranty underwriters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US&type=5) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US&type=5) before you implement Agentforce for your company as per your requirements.

## How Adjudicators Use the Agent

Adjudicators use the agent from the Agentforce panel or Slack to review a warranty claim queue and investigate individual claims. The agent helps adjudicators:

- Summarize queue volume, aging, and pending liability.
- Rank open claims by value, age, and complexity.
- Identify possible fraud indicators, such as duplicate serial numbers or repeated asset failures.
- Find missing claim fields, coverages, and attachments.
- Draft requests for information when a claim is incomplete.

## How the Agent Uses Warranty Data

The agent uses account, asset, warranty term, asset warranty, claim, claim item, claim coverage, and claim coverage payment detail records. Warranty terms and asset warranties help the agent check warranty expiry. Claim assignments and claim history provide the context for queue summaries and claim review. A claim counts as open based on its claim status.

## Adjudicators Stay in Control

The agent surfaces information and drafts responses, but it doesn't make claim decisions. Adjudicators review the supporting claim and warranty data before they approve, reject, or request more information for a claim.

Warranty Claims Adjudication is a different agent from Agentforce for Automotive Warranty Claims Assistance, which helps service reps summarize submitted claims and check warranty coverage.

- **[Considerations for Warranty Claims Adjudication](https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_adj_agent_considerations.htm&release=264.0.0&type=5)**  
    To use the Warranty Claims Adjudication agent, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Set Up Agentforce for Warranty Claims Adjudication](https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_adj_setup.htm&release=264.0.0&type=5)**  
    Get your agent up and running. Prepare your Salesforce org, configure user permissions, and create the agent for claim adjudicators.